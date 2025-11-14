const pool = require('../db/pool');
const { createHttpError } = require('../utils/httpErrors');

async function getByPropertyId(propertyId) {
  const result = await pool.query(
    `
      SELECT id, image_url, image_order, caption, created_at
      FROM property_images
      WHERE property_id = $1
      ORDER BY image_order ASC, id ASC
    `,
    [propertyId],
  );

  return result.rows;
}

async function create(propertyId, images) {
  if (!Array.isArray(images) || images.length === 0) {
    return [];
  }

  const client = await pool.getClient();

  try {
    await client.query('BEGIN');

    const results = [];
    for (let i = 0; i < images.length; i++) {
      const image = images[i];
      const result = await client.query(
        `
          INSERT INTO property_images (property_id, image_url, image_order, caption)
          VALUES ($1, $2, $3, $4)
          RETURNING id, image_url, image_order, caption, created_at
        `,
        [propertyId, image.image_url, image.image_order || i, image.caption || null],
      );
      results.push(result.rows[0]);
    }

    await client.query('COMMIT');
    return results;
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }
}

async function remove(propertyId, imageId) {
  const result = await pool.query(
    `
      DELETE FROM property_images
      WHERE id = $1 AND property_id = $2
      RETURNING id
    `,
    [imageId, propertyId],
  );

  if (!result.rows.length) {
    throw createHttpError(404, 'Image not found');
  }

  return { success: true };
}

async function updateOrder(propertyId, imageId, newOrder) {
  const result = await pool.query(
    `
      UPDATE property_images
      SET image_order = $1
      WHERE id = $2 AND property_id = $3
      RETURNING id, image_url, image_order, caption
    `,
    [newOrder, imageId, propertyId],
  );

  if (!result.rows.length) {
    throw createHttpError(404, 'Image not found');
  }

  return result.rows[0];
}

module.exports = {
  getByPropertyId,
  create,
  remove,
  updateOrder,
};

