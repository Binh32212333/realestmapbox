const mapboxService = require('../services/mapbox.service');
const { createHttpError } = require('../utils/httpErrors');

async function searchAddress(req, res, next) {
  try {
    const { query, limit = 5 } = req.query;

    if (!query || query.trim().length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Query parameter is required',
      });
    }

    const results = await mapboxService.geocodeAddress(query.trim(), Number(limit));

    res.json({
      success: true,
      data: results,
    });
  } catch (error) {
    next(error);
  }
}

async function reverseGeocode(req, res, next) {
  try {
    const { longitude, latitude } = req.query;

    if (!longitude || !latitude) {
      return res.status(400).json({
        success: false,
        error: 'Longitude and latitude are required',
      });
    }

    const result = await mapboxService.reverseGeocode({
      longitude: Number(longitude),
      latitude: Number(latitude),
    });

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  searchAddress,
  reverseGeocode,
};

