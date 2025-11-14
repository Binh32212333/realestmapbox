const { Router } = require('express');
const propertyImagesController = require('../controllers/propertyImages.controller');

const router = Router();

router.get('/:propertyId', propertyImagesController.getByPropertyId);
router.post('/:propertyId', propertyImagesController.create);
router.delete('/:propertyId/:imageId', propertyImagesController.remove);
router.put('/:propertyId/:imageId/order', propertyImagesController.updateOrder);

module.exports = router;

