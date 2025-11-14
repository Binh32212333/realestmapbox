const amenitiesService = require('../services/amenities.service');

async function getForProperty(req, res, next) {
  try {
    const { propertyId } = req.params;
    const refresh = req.query.refresh === 'true';
    const radius = req.query.radius ? Number(req.query.radius) : undefined;
    const result = await amenitiesService.getForProperty(propertyId, { refresh, radius });
    res.json({ data: result });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getForProperty,
};

