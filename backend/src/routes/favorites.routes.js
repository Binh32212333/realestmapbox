const { Router } = require('express');
const favoritesController = require('../controllers/favorites.controller');

const router = Router();

router.get('/', favoritesController.list);
router.post('/', favoritesController.add);
router.delete('/:propertyId', favoritesController.remove);

module.exports = router;

