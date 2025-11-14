const { Router } = require('express');
const neighborhoodsController = require('../controllers/neighborhoods.controller');

const router = Router();

router.get('/:name', neighborhoodsController.getByName);
router.get('/:name/analytics', neighborhoodsController.getAnalytics);

module.exports = router;

