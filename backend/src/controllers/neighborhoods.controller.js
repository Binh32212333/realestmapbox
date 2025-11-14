const neighborhoodsService = require('../services/neighborhoods.service');

async function getByName(req, res, next) {
  try {
    const { name } = req.params;
    const data = await neighborhoodsService.getByName(name);
    res.json(data);
  } catch (error) {
    next(error);
  }
}

async function getAnalytics(req, res, next) {
  try {
    const { name } = req.params;
    const analytics = await neighborhoodsService.getAnalytics(name);
    res.json(analytics);
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getByName,
  getAnalytics,
};

