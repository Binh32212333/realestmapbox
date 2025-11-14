const { Router } = require('express');
const geocodingController = require('../controllers/geocoding.controller');

const router = Router();

router.get('/search', geocodingController.searchAddress);
router.get('/reverse', geocodingController.reverseGeocode);

module.exports = router;

