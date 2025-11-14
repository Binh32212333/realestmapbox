const { Router } = require('express');
const amenitiesController = require('../controllers/amenities.controller');

const router = Router();

router.get('/:propertyId', amenitiesController.getForProperty);

module.exports = router;

