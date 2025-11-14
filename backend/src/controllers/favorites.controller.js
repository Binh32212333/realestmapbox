const favoritesService = require('../services/favorites.service');
const { createHttpError } = require('../utils/httpErrors');

function getUserId(req) {
  return req.user?.id || req.query.user_id || req.body.user_id;
}

async function list(req, res, next) {
  try {
    const userId = getUserId(req);
    if (!userId) {
      throw createHttpError(401, 'user_id is required');
    }
    const favorites = await favoritesService.list(userId);
    res.json({ data: favorites });
  } catch (error) {
    next(error);
  }
}

async function add(req, res, next) {
  try {
    const userId = getUserId(req);
    const { property_id: propertyIdBody, propertyId } = req.body;
    const propertyIdValue = propertyIdBody ?? propertyId;

    if (!userId || !propertyIdValue) {
      throw createHttpError(400, 'user_id and property_id are required');
    }

    await favoritesService.add(userId, propertyIdValue);
    res.status(201).json({ success: true });
  } catch (error) {
    next(error);
  }
}

async function remove(req, res, next) {
  try {
    const userId = getUserId(req);
    const { propertyId } = req.params;

    if (!userId) {
      throw createHttpError(401, 'user_id is required');
    }

    await favoritesService.remove(userId, propertyId);
    res.json({ success: true });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  list,
  add,
  remove,
};

