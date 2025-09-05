const express = require('express');
const router = express.Router();
const productController = require('../controllers/product.controller');

// Product routes
router.get('/products', productController.getAll);
router.get('/products/:id', productController.getById);
router.post('/products', productController.create);
router.put('/products/:id', productController.update);
router.delete('/products/:id', productController.delete);

module.exports = router;