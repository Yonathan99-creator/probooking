const Product = require('../models/product.model');

const productController = {
  async getAll(req, res, next) {
    try {
      const products = await Product.getAll();
      res.json(products);
    } catch (err) {
      next(err);
    }
  },

  async getById(req, res, next) {
    try {
      const product = await Product.getById(req.params.id);
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }
      res.json(product);
    } catch (err) {
      next(err);
    }
  },

  async create(req, res, next) {
    try {
      const newProduct = await Product.create(req.body);
      res.status(201).json(newProduct);
    } catch (err) {
      next(err);
    }
  },

  async update(req, res, next) {
    try {
      const updatedProduct = await Product.update(req.params.id, req.body);
      if (!updatedProduct) {
        return res.status(404).json({ message: 'Product not found' });
      }
      res.json(updatedProduct);
    } catch (err) {
      next(err);
    }
  },

  async delete(req, res, next) {
    try {
      const product = await Product.delete(req.params.id);
      if (!product) {
        return res.status(404).json({ message: 'Product not found' });
      }
      res.json({ message: 'Product deleted successfully' });
    } catch (err) {
      next(err);
    }
  }
};

module.exports = productController;