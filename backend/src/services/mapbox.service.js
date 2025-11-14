const axios = require('axios');
const NodeCache = require('node-cache');
const { createHttpError } = require('../utils/httpErrors');

const cache = new NodeCache({
  stdTTL: Number(process.env.MAPBOX_CACHE_TTL_SECONDS) || 60 * 60 * 24,
  checkperiod: 120,
});

const MAPBOX_BASE_URL = 'https://api.mapbox.com';

function buildCacheKey(origin, destinations, profile) {
  return [
    origin.longitude,
    origin.latitude,
    destinations.map((d) => `${d.longitude},${d.latitude}`).join(';'),
    profile,
  ].join('|');
}

async function getMatrix({ origin, destinations, profile = 'driving' }) {
  if (!process.env.MAPBOX_TOKEN) {
    throw createHttpError(500, 'MAPBOX_TOKEN is not configured');
  }

  if (!destinations?.length) {
    throw createHttpError(400, 'At least one destination is required');
  }

  const cacheKey = buildCacheKey(origin, destinations, profile);
  const cached = cache.get(cacheKey);
  if (cached) {
    return cached;
  }

  const coordinates = [
    `${origin.longitude},${origin.latitude}`,
    ...destinations.map((d) => `${d.longitude},${d.latitude}`),
  ].join(';');

  const url = `${MAPBOX_BASE_URL}/directions-matrix/v1/mapbox/${profile}/${coordinates}`;

  try {
    const response = await axios.get(url, {
      params: {
        annotations: 'duration,distance',
        sources: '0',
        access_token: process.env.MAPBOX_TOKEN,
      },
    });

    const result = {
      durations: response.data.durations?.[0] || [],
      distances: response.data.distances?.[0] || [],
    };

    cache.set(cacheKey, result);
    return result;
  } catch (error) {
    if (error.response) {
      const message = error.response.data?.message || 'Mapbox API error';
      throw createHttpError(error.response.status, message);
    }
    throw error;
  }
}

async function queryAmenities({ latitude, longitude, radius = 500, limit = 25 }) {
  if (!process.env.MAPBOX_TOKEN) {
    throw createHttpError(500, 'MAPBOX_TOKEN is not configured');
  }

  const url = `${MAPBOX_BASE_URL}/v4/mapbox.mapbox-streets-v8/tilequery/${longitude},${latitude}.json`;

  try {
    const response = await axios.get(url, {
      params: {
        radius,
        limit,
        dedupe: true,
        access_token: process.env.MAPBOX_TOKEN,
      },
    });

    const features = response.data.features || [];
    const buckets = {
      schools: 0,
      hospitals: 0,
      parks: 0,
      transport: 0,
      shops: 0,
      food: 0,
    };

    features.forEach((feature) => {
      const category = feature.properties?.class || feature.properties?.type;
      if (!category) return;

      if (['school', 'college', 'university'].includes(category)) buckets.schools += 1;
      else if (['hospital', 'clinic'].includes(category)) buckets.hospitals += 1;
      else if (['park', 'garden'].includes(category)) buckets.parks += 1;
      else if (['bus', 'rail', 'station', 'airport'].includes(category)) buckets.transport += 1;
      else if (['shop', 'mall', 'market'].includes(category)) buckets.shops += 1;
      else if (['restaurant', 'cafe', 'bar'].includes(category)) buckets.food += 1;
    });

    return {
      buckets,
      features,
    };
  } catch (error) {
    if (error.response) {
      const message = error.response.data?.message || 'Mapbox Tilequery error';
      throw createHttpError(error.response.status, message);
    }
    throw error;
  }
}

async function geocodeAddress(query, limit = 5) {
  if (!process.env.MAPBOX_TOKEN) {
    throw createHttpError(500, 'MAPBOX_TOKEN is not configured');
  }

  const cacheKey = `geocode:${query}:${limit}`;
  const cached = cache.get(cacheKey);
  if (cached) {
    return cached;
  }

  const url = `${MAPBOX_BASE_URL}/geocoding/v5/mapbox.places/${encodeURIComponent(query)}.json`;

  try {
    const response = await axios.get(url, {
      params: {
        access_token: process.env.MAPBOX_TOKEN,
        limit,
        country: 'VN', // Vietnam
        language: 'vi',
      },
    });

    const results = (response.data.features || []).map((feature) => ({
      id: feature.id,
      place_name: feature.place_name,
      center: feature.center, // [longitude, latitude]
      context: feature.context,
      geometry: feature.geometry,
    }));

    cache.set(cacheKey, results, 60 * 60); // Cache for 1 hour
    return results;
  } catch (error) {
    if (error.response) {
      const message = error.response.data?.message || 'Mapbox Geocoding error';
      throw createHttpError(error.response.status, message);
    }
    throw error;
  }
}

async function reverseGeocode({ longitude, latitude }) {
  if (!process.env.MAPBOX_TOKEN) {
    throw createHttpError(500, 'MAPBOX_TOKEN is not configured');
  }

  const cacheKey = `reverse:${longitude}:${latitude}`;
  const cached = cache.get(cacheKey);
  if (cached) {
    return cached;
  }

  const url = `${MAPBOX_BASE_URL}/geocoding/v5/mapbox.places/${longitude},${latitude}.json`;

  try {
    const response = await axios.get(url, {
      params: {
        access_token: process.env.MAPBOX_TOKEN,
        language: 'vi',
      },
    });

    const feature = response.data.features?.[0];
    if (!feature) {
      return null;
    }

    const result = {
      place_name: feature.place_name,
      center: feature.center,
      context: feature.context,
    };

    cache.set(cacheKey, result, 60 * 60 * 24); // Cache for 24 hours
    return result;
  } catch (error) {
    if (error.response) {
      const message = error.response.data?.message || 'Mapbox Reverse Geocoding error';
      throw createHttpError(error.response.status, message);
    }
    throw error;
  }
}

module.exports = {
  getMatrix,
  queryAmenities,
  geocodeAddress,
  reverseGeocode,
};

