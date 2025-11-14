const pool = require('../db/pool');
const mapboxService = require('./mapbox.service');
const { createHttpError } = require('../utils/httpErrors');

async function getProperty(propertyId) {
  const result = await pool.query(
    `
      SELECT
        amenities,
        ST_Y(location::geometry) AS latitude,
        ST_X(location::geometry) AS longitude
      FROM properties
      WHERE id = $1
    `,
    [propertyId],
  );

  if (!result.rows.length) {
    throw createHttpError(404, 'Property not found');
  }

  return result.rows[0];
}

async function getForProperty(propertyId, options = {}) {
  const property = await getProperty(propertyId);

  if (property.amenities && !options.refresh) {
    return property.amenities;
  }

  const amenities = await mapboxService.queryAmenities({
    latitude: property.latitude,
    longitude: property.longitude,
    radius: options.radius || 800,
    limit: options.limit || 40,
  });

  await pool.query(
    `
      UPDATE properties
      SET amenities = $2::jsonb
      WHERE id = $1
    `,
    [propertyId, JSON.stringify(amenities.buckets)],
  );

  return amenities.buckets;
}

module.exports = {
  getForProperty,
};

