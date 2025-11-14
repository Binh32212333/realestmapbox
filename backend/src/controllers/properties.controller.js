const propertiesService = require('../services/properties.service');
const mapboxService = require('../services/mapbox.service');
const { createHttpError } = require('../utils/httpErrors');

function parseNumber(value) {
  if (value === undefined || value === null || value === '') {
    return undefined;
  }
  const parsed = Number(value);
  return Number.isNaN(parsed) ? undefined : parsed;
}

function parseCsv(value) {
  if (!value) return [];
  if (Array.isArray(value)) return value;
  return String(value)
    .split(',')
    .map((item) => item.trim())
    .filter(Boolean);
}

function buildUserLocation(query) {
  const lat = parseNumber(query.user_lat);
  const lon = parseNumber(query.user_lon);

  if (lat !== undefined && lon !== undefined) {
    return { latitude: lat, longitude: lon };
  }
  return undefined;
}

async function list(req, res, next) {
  try {
    const filters = {
      priceMin: parseNumber(req.query.price_min),
      priceMax: parseNumber(req.query.price_max),
      bedrooms: parseNumber(req.query.bedrooms),
      bathrooms: parseNumber(req.query.bathrooms),
      types: parseCsv(req.query.types),
      districts: parseCsv(req.query.districts),
      sort: req.query.sort,
      limit: parseNumber(req.query.limit) || 50,
      offset: parseNumber(req.query.offset) || 0,
      userLocation: buildUserLocation(req.query),
      search: req.query.search ? String(req.query.search).trim() : undefined,
    };

    const result = await propertiesService.list(filters);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

async function listNearby(req, res, next) {
  try {
    const latitude = parseNumber(req.query.lat);
    const longitude = parseNumber(req.query.lon);
    const radius = parseNumber(req.query.radius) || 1000;

    if (latitude === undefined || longitude === undefined) {
      throw createHttpError(400, 'lat and lon query parameters are required');
    }

    const properties = await propertiesService.listNearby({ latitude, longitude, radius });
    res.json({ data: properties });
  } catch (error) {
    next(error);
  }
}

async function findNearPlace(req, res, next) {
  try {
    const { place, radius = 5000 } = req.query; // Default 5km for better results

    if (!place || place.trim().length === 0) {
      throw createHttpError(400, 'place query parameter is required');
    }

    // Geocode the place/address
    const geocodeResults = await mapboxService.geocodeAddress(place.trim(), 1);
    
    if (!geocodeResults || geocodeResults.length === 0) {
      return res.json({
        data: [],
        message: 'No location found for the given place',
      });
    }

    // Get coordinates from first result
    const [longitude, latitude] = geocodeResults[0].center;

    // Find properties nearby (already sorted by distance)
    const properties = await propertiesService.listNearby({
      latitude,
      longitude,
      radius: parseNumber(radius) || 5000,
    });

    // Format distance in meters/km for each property
    const formattedProperties = properties.map((property) => ({
      ...property,
      distance_meters: Math.round(Number(property.distance || 0)),
      distance_km: Number((Number(property.distance || 0) / 1000).toFixed(2)),
      distance_display: Number(property.distance || 0) < 1000
        ? `${Math.round(Number(property.distance || 0))}m`
        : `${(Number(property.distance || 0) / 1000).toFixed(2)}km`,
    }));

    res.json({
      data: formattedProperties,
      location: {
        place_name: geocodeResults[0].place_name,
        latitude,
        longitude,
      },
      total: formattedProperties.length,
    });
  } catch (error) {
    next(error);
  }
}

async function getById(req, res, next) {
  try {
    const property = await propertiesService.findById(req.params.id);
    res.json(property);
  } catch (error) {
    next(error);
  }
}

function normalizePropertyPayload(body) {
  const latitude = body.latitude ?? body.lat ?? body.location?.lat;
  const longitude = body.longitude ?? body.lon ?? body.location?.lon;

  if (latitude === undefined || longitude === undefined) {
    throw createHttpError(400, 'latitude and longitude are required');
  }

  return {
    title: body.title,
    address: body.address,
    price: parseNumber(body.price),
    bedrooms: parseNumber(body.bedrooms),
    bathrooms: parseNumber(body.bathrooms),
    area_sqm: parseNumber(body.area_sqm ?? body.areaSqm),
    type: body.type,
    description: body.description,
    agent_id: body.agent_id ?? body.agentId ?? null,
    latitude,
    longitude,
    image_url: body.image_url ?? body.imageUrl ?? null,
    amenities: body.amenities || {},
    district: body.district ?? null,
  };
}

async function create(req, res, next) {
  try {
    const payload = normalizePropertyPayload(req.body);

    if (!payload.title || !payload.address || !payload.price || !payload.type) {
      throw createHttpError(400, 'title, address, price and type are required');
    }

    const property = await propertiesService.create(payload);
    res.status(201).json(property);
  } catch (error) {
    next(error);
  }
}

async function update(req, res, next) {
  try {
    const payload = { ...req.body };

    if ('price' in payload) payload.price = parseNumber(payload.price);
    if ('bedrooms' in payload) payload.bedrooms = parseNumber(payload.bedrooms);
    if ('bathrooms' in payload) payload.bathrooms = parseNumber(payload.bathrooms);
    if ('area_sqm' in payload) payload.area_sqm = parseNumber(payload.area_sqm);
    if ('areaSqm' in payload) payload.areaSqm = parseNumber(payload.areaSqm);
    if ('latitude' in payload) payload.latitude = parseNumber(payload.latitude);
    if ('longitude' in payload) payload.longitude = parseNumber(payload.longitude);

    const property = await propertiesService.update(req.params.id, payload);
    res.json(property);
  } catch (error) {
    next(error);
  }
}

async function remove(req, res, next) {
  try {
    const result = await propertiesService.remove(req.params.id);
    res.json(result);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  list,
  listNearby,
  findNearPlace,
  getById,
  create,
  update,
  remove,
};

