const pool = require('../db/pool');
const mapboxService = require('./mapbox.service');
const { createHttpError } = require('../utils/httpErrors');

const DEFAULT_DESTINATIONS = [
  {
    key: 'city_center',
    name: 'City Center',
    latitude: Number(process.env.CITY_CENTER_LAT) || 10.77653,
    longitude: Number(process.env.CITY_CENTER_LON) || 106.700981,
  },
  {
    key: 'airport',
    name: 'International Airport',
    latitude: Number(process.env.AIRPORT_LAT) || 10.813294,
    longitude: Number(process.env.AIRPORT_LON) || 106.662476,
  },
  {
    key: 'train_station',
    name: 'Central Train Station',
    latitude: Number(process.env.TRAIN_STATION_LAT) || 10.782889,
    longitude: Number(process.env.TRAIN_STATION_LON) || 106.698593,
  },
];

async function getPropertyCoordinates(propertyId) {
  const result = await pool.query(
    `
      SELECT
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

async function getForProperty(propertyId) {
  const result = await pool.query(
    `
      SELECT
        destination,
        travel_time_minutes,
        distance_km,
        updated_at
      FROM travel_times
      WHERE property_id = $1
      ORDER BY destination ASC
    `,
    [propertyId],
  );

  return result.rows;
}

function normalizeDestinations(inputDestinations) {
  if (!inputDestinations?.length) {
    return DEFAULT_DESTINATIONS;
  }

  return inputDestinations.map((d) => ({
    key: d.key || d.destination || d.name,
    name: d.name || d.destination || d.key,
    latitude: Number(d.latitude),
    longitude: Number(d.longitude),
  })).filter((d) => !Number.isNaN(d.latitude) && !Number.isNaN(d.longitude));
}

async function calculate(propertyId, destinationsInput, profile) {
  const [coordinates, existing] = await Promise.all([
    getPropertyCoordinates(propertyId),
    getForProperty(propertyId),
  ]);

  const destinations = normalizeDestinations(destinationsInput);
  if (!destinations.length) {
    throw createHttpError(400, 'Destinations are invalid');
  }

  const matrix = await mapboxService.getMatrix({
    origin: coordinates,
    destinations,
    profile,
  });

  const rows = destinations.map((destination, index) => ({
    property_id: propertyId,
    destination: destination.key,
    travel_time_minutes: Math.round((matrix.durations[index] || 0) / 60),
    distance_km: Number(((matrix.distances[index] || 0) / 1000).toFixed(2)),
  }));

  const client = await pool.getClient();

  try {
    await client.query('BEGIN');

    for (const row of rows) {
      await client.query(
        `
          INSERT INTO travel_times (
            property_id,
            destination,
            travel_time_minutes,
            distance_km,
            updated_at
          )
          VALUES ($1, $2, $3, $4, NOW())
          ON CONFLICT (property_id, destination)
          DO UPDATE SET
            travel_time_minutes = EXCLUDED.travel_time_minutes,
            distance_km = EXCLUDED.distance_km,
            updated_at = NOW()
        `,
        [row.property_id, row.destination, row.travel_time_minutes, row.distance_km],
      );
    }

    await client.query('COMMIT');
  } catch (error) {
    await client.query('ROLLBACK');
    throw error;
  } finally {
    client.release();
  }

  return rows.map((row) => ({
    destination: row.destination,
    travel_time_minutes: row.travel_time_minutes,
    distance_km: row.distance_km,
  }));
}

module.exports = {
  getForProperty,
  calculate,
};

