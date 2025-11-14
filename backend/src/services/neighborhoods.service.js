const pool = require('../db/pool');
const { createHttpError } = require('../utils/httpErrors');

async function getByName(name) {
  const result = await pool.query(
    `
      SELECT
        COUNT(*) AS property_count,
        AVG(price) AS average_price,
        AVG(price / NULLIF(area_sqm, 0)) AS average_price_per_sqm,
        MIN(price) AS min_price,
        MAX(price) AS max_price
      FROM properties
      WHERE district ILIKE $1
    `,
    [name],
  );

  if (!result.rows.length || Number(result.rows[0].property_count) === 0) {
    throw createHttpError(404, 'Neighborhood not found');
  }

  const amenities = await pool.query(
    `
      SELECT
        SUM((amenities -> 'schools')::int) AS schools,
        SUM((amenities -> 'hospitals')::int) AS hospitals,
        SUM((amenities -> 'parks')::int) AS parks,
        SUM((amenities -> 'transport')::int) AS transport
      FROM properties
      WHERE district ILIKE $1
    `,
    [name],
  );

  return {
    name,
    metrics: result.rows[0],
    amenities: amenities.rows[0],
  };
}

async function getAnalytics(name) {
  const [priceTrend, propertySizes] = await Promise.all([
    pool.query(
      `
        SELECT
          to_char(date_trunc('month', created_at), 'YYYY-MM') AS month,
          AVG(price) AS average_price,
          AVG(price / NULLIF(area_sqm, 0)) AS average_price_per_sqm
        FROM properties
        WHERE district ILIKE $1
        GROUP BY 1
        ORDER BY 1
      `,
      [name],
    ),
    pool.query(
      `
        SELECT
          CASE
            WHEN area_sqm < 50 THEN 'small'
            WHEN area_sqm BETWEEN 50 AND 100 THEN 'medium'
            ELSE 'large'
          END AS segment,
          COUNT(*) AS total
        FROM properties
        WHERE district ILIKE $1
        GROUP BY 1
      `,
      [name],
    ),
  ]);

  return {
    priceTrend: priceTrend.rows,
    propertySegments: propertySizes.rows,
  };
}

module.exports = {
  getByName,
  getAnalytics,
};

