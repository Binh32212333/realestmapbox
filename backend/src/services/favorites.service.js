const pool = require('../db/pool');
const { createHttpError } = require('../utils/httpErrors');

async function list(userId) {
  const result = await pool.query(
    `
      SELECT
        f.id,
        f.created_at,
        p.id AS property_id,
        p.title,
        p.address,
        p.price,
        p.bedrooms,
        p.bathrooms,
        p.area_sqm,
        p.type,
        p.image_url
      FROM favorites f
      INNER JOIN properties p ON p.id = f.property_id
      WHERE f.user_id = $1
      ORDER BY f.created_at DESC
    `,
    [userId],
  );

  return result.rows;
}

async function add(userId, propertyId) {
  const property = await pool.query('SELECT id FROM properties WHERE id = $1', [propertyId]);
  if (!property.rows.length) {
    throw createHttpError(404, 'Property not found');
  }

  await pool.query(
    `
      INSERT INTO favorites (user_id, property_id, created_at)
      VALUES ($1, $2, NOW())
      ON CONFLICT (user_id, property_id) DO NOTHING
    `,
    [userId, propertyId],
  );

  return { success: true };
}

async function remove(userId, propertyId) {
  await pool.query(
    'DELETE FROM favorites WHERE user_id = $1 AND property_id = $2',
    [userId, propertyId],
  );

  return { success: true };
}

module.exports = {
  list,
  add,
  remove,
};

