const format = require('pg-format');
const pool = require('../db/pool');
const { buildPropertyFilters } = require('../utils/queryBuilder');
const { createHttpError } = require('../utils/httpErrors');
const propertyImagesService = require('./propertyImages.service');

const PROPERTIES_SELECT_FIELDS = `
  SELECT
    p.id,
    p.title,
    p.address,
    p.price,
    p.bedrooms,
    p.bathrooms,
    p.area_sqm,
    p.type,
    p.description,
    p.agent_id,
    p.created_at,
    p.updated_at,
    ST_X(p.location::geometry) AS longitude,
    ST_Y(p.location::geometry) AS latitude,
    p.image_url,
    p.amenities,
    p.district,
    a.name AS agent_name,
    a.phone AS agent_phone,
    a.email AS agent_email,
    a.agency AS agent_agency
`;

async function list(filters) {
  const { whereClause, params, selectDistance, orderClause, pagination } = buildPropertyFilters(filters);

  const query = `
    ${PROPERTIES_SELECT_FIELDS}
    ${selectDistance}
    FROM properties p
    LEFT JOIN agents a ON a.id = p.agent_id
    ${whereClause}
    ORDER BY ${orderClause}
    LIMIT $${params.length + 1}
    OFFSET $${params.length + 2}
  `;

  const queryParams = [...params, pagination.limit, pagination.offset];

  const [dataResult, countResult] = await Promise.all([
    pool.query(query, queryParams),
    pool.query(
      `SELECT COUNT(*) AS total FROM properties p ${whereClause}`,
      params,
    ),
  ]);

  return {
    data: dataResult.rows,
    total: Number(countResult.rows[0]?.total || 0),
  };
}

async function findById(id) {
  const result = await pool.query(
    `
    ${PROPERTIES_SELECT_FIELDS}
    FROM properties p
    LEFT JOIN agents a ON a.id = p.agent_id
    WHERE p.id = $1
  `,
    [id],
  );

  if (!result.rows.length) {
    throw createHttpError(404, 'Property not found');
  }

  const property = result.rows[0];
  
  // Fetch images
  const images = await propertyImagesService.getByPropertyId(id);
  property.images = images;
  
  // Keep image_url for backward compatibility
  if (!property.image_url && images.length > 0) {
    property.image_url = images[0].image_url;
  }

  return property;
}

async function listNearby({ latitude, longitude, radius = 1000 }) {
  const result = await pool.query(
    `
      ${PROPERTIES_SELECT_FIELDS},
      ST_Distance(
        p.location,
        ST_MakePoint($2, $1)::geography
      ) AS distance
      FROM properties p
      LEFT JOIN agents a ON a.id = p.agent_id
      WHERE ST_DWithin(
        p.location,
        ST_MakePoint($2, $1)::geography,
        $3
      )
      ORDER BY distance ASC
      LIMIT 200
    `,
    [latitude, longitude, radius],
  );

  return result.rows;
}

async function create(payload) {
  const {
    title,
    address,
    price,
    bedrooms,
    bathrooms,
    area_sqm,
    type,
    description,
    agent_id,
    latitude,
    longitude,
    image_url,
    amenities,
    district,
  } = payload;

  const result = await pool.query(
    `
      INSERT INTO properties (
        title,
        address,
        price,
        bedrooms,
        bathrooms,
        area_sqm,
        type,
        description,
        agent_id,
        location,
        image_url,
        amenities,
        district
      )
      VALUES (
        $1, $2, $3, $4, $5, $6, $7, $8, $9,
        ST_SetSRID(ST_MakePoint($11, $10), 4326)::geography,
        $12, $13::jsonb, $14
      )
      RETURNING id
    `,
    [
      title,
      address,
      price,
      bedrooms,
      bathrooms,
      area_sqm,
      type,
      description,
      agent_id,
      latitude,
      longitude,
      image_url,
      JSON.stringify(amenities || {}),
      district || null,
    ],
  );

  return findById(result.rows[0].id);
}

async function update(id, payload) {
  const keys = Object.keys(payload).filter((key) => payload[key] !== undefined);

  if (!keys.length) {
    return findById(id);
  }

  const sets = [];
  const params = [];

  keys.forEach((key) => {
    if (key === 'latitude' || key === 'longitude') {
      return;
    }

    let value = payload[key];
    let column = key;

    if (key === 'amenities') {
      value = JSON.stringify(value || {});
      column = 'amenities';
      params.push(value);
      sets.push(`${column} = $${params.length}::jsonb`);
      return;
    }

    if (key === 'imageUrl') {
      column = 'image_url';
    }

    if (key === 'areaSqm') {
      column = 'area_sqm';
    }

    if (key === 'district') {
      column = 'district';
    }

    params.push(value);
    sets.push(`${column} = $${params.length}`);
  });

  let locationClause = '';
  const hasLat = 'latitude' in payload;
  const hasLon = 'longitude' in payload;
  if (hasLat && hasLon) {
    params.push(payload.longitude, payload.latitude);
    locationClause = `, location = ST_SetSRID(ST_MakePoint($${params.length - 1}, $${params.length}), 4326)::geography`;
  } else if (hasLat || hasLon) {
    throw createHttpError(400, 'Both latitude and longitude are required to update location');
  }

  const updateQuery = format(
    `
      UPDATE properties
      SET %s
      ${locationClause}
      WHERE id = %L
    `,
    sets.join(', '),
    id,
  );

  await pool.query(updateQuery, params);

  return findById(id);
}

async function remove(id) {
  await pool.query('DELETE FROM properties WHERE id = $1', [id]);
  return { success: true };
}

async function getAggregatesByDistrict() {
  const result = await pool.query(`
    SELECT
      district,
      COUNT(*) AS property_count,
      AVG(price) AS avg_price,
      AVG(price / NULLIF(area_sqm, 0)) AS avg_price_per_sqm
    FROM properties
    WHERE district IS NOT NULL
    GROUP BY district
  `);

  return result.rows;
}

module.exports = {
  list,
  findById,
  listNearby,
  create,
  update,
  remove,
  getAggregatesByDistrict,
};

