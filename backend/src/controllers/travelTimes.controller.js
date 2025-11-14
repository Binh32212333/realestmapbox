const travelTimesService = require('../services/travelTimes.service');
const { createHttpError } = require('../utils/httpErrors');

async function getForProperty(req, res, next) {
  try {
    const { propertyId } = req.params;
    if (!propertyId) {
      throw createHttpError(400, 'propertyId is required');
    }
    const travelTimes = await travelTimesService.getForProperty(propertyId);
    res.json({ data: travelTimes });
  } catch (error) {
    next(error);
  }
}

async function calculate(req, res, next) {
  try {
    const propertyId = req.body.property_id || req.body.propertyId;
    const destinations = req.body.destinations || [];
    const profile = req.body.profile || 'driving';

    if (!propertyId) {
      throw createHttpError(400, 'propertyId is required');
    }

    const result = await travelTimesService.calculate(propertyId, destinations, profile);
    res.status(201).json({ data: result });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getForProperty,
  calculate,
};

