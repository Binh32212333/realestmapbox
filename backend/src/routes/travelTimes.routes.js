const { Router } = require('express');
const travelTimesController = require('../controllers/travelTimes.controller');

const router = Router();

router.get('/:propertyId', travelTimesController.getForProperty);
router.post('/calculate', travelTimesController.calculate);

module.exports = router;

