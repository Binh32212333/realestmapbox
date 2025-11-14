const propertyImagesService = require('../services/propertyImages.service');
const { createHttpError } = require('../utils/httpErrors');

async function getByPropertyId(req, res, next) {
  try {
    const { propertyId } = req.params;
    const images = await propertyImagesService.getByPropertyId(Number(propertyId));

    res.json({
      success: true,
      data: images,
    });
  } catch (error) {
    next(error);
  }
}

async function create(req, res, next) {
  try {
    const { propertyId } = req.params;
    const { images } = req.body;

    if (!Array.isArray(images) || images.length === 0) {
      return res.status(400).json({
        success: false,
        error: 'Images array is required',
      });
    }

    const result = await propertyImagesService.create(Number(propertyId), images);

    res.status(201).json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
}

async function remove(req, res, next) {
  try {
    const { propertyId, imageId } = req.params;
    await propertyImagesService.remove(Number(propertyId), Number(imageId));

    res.json({
      success: true,
      message: 'Image deleted successfully',
    });
  } catch (error) {
    next(error);
  }
}

async function updateOrder(req, res, next) {
  try {
    const { propertyId, imageId } = req.params;
    const { image_order } = req.body;

    if (image_order === undefined) {
      return res.status(400).json({
        success: false,
        error: 'image_order is required',
      });
    }

    const result = await propertyImagesService.updateOrder(
      Number(propertyId),
      Number(imageId),
      Number(image_order),
    );

    res.json({
      success: true,
      data: result,
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getByPropertyId,
  create,
  remove,
  updateOrder,
};

