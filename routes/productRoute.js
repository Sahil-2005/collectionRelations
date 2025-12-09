const express = require('express');
const router = express.Router();
const productController = require('../controller/productController');

router.post('/create', productController.createProduct);
router.get('/getAll', productController.getAllProducts);

router.get('/count', productController.getTotalProductsPerCategory);
router.get('/relations', productController.getProductsByCategory);


module.exports = router;
