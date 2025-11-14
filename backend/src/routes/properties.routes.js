const { Router } = require('express');
const propertiesController = require('../controllers/properties.controller');

const router = Router();

router.get('/nearby', propertiesController.listNearby);
router.get('/near-place', propertiesController.findNearPlace);
router.get('/', propertiesController.list);
router.get('/:id', propertiesController.getById);
router.post('/', propertiesController.create);
router.put('/:id', propertiesController.update);
router.delete('/:id', propertiesController.remove);

module.exports = router;

