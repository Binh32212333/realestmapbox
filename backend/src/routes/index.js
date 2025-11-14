const { Router } = require('express');

const propertiesRouter = require('./properties.routes');
const favoritesRouter = require('./favorites.routes');
const travelTimesRouter = require('./travelTimes.routes');
const neighborhoodsRouter = require('./neighborhoods.routes');
const amenitiesRouter = require('./amenities.routes');
const geocodingRouter = require('./geocoding.routes');
const propertyImagesRouter = require('./propertyImages.routes');

const router = Router();

router.use('/properties', propertiesRouter);
router.use('/favorites', favoritesRouter);
router.use('/travel-times', travelTimesRouter);
router.use('/neighborhoods', neighborhoodsRouter);
router.use('/amenities', amenitiesRouter);
router.use('/geocoding', geocodingRouter);
router.use('/property-images', propertyImagesRouter);

module.exports = router;

