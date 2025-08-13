const express = require('express');
const router = express.Router();
const productController = require('../controllers/productController');

router.post('/', async (req, res) => {
  try {
    await productController.createProduct(req, res);
  } catch (err) {
    console.error('Error creating product:', err);
    res.status(500).json({ message: 'Error creating product' });
  }
});

router.put('/:id', async (req, res) => {
  try {
    await productController.updateProduct(req, res);
  } catch (err) {
    console.error('Error updating product:', err);
    res.status(500).json({ message: 'Error updating product' });
  }
});

router.delete('/:id', async (req, res) => {
  try {
    await productController.deleteProduct(req, res);
  } catch (err) {
    console.error('Error deleting product:', err);
    res.status(500).json({ message: 'Error deleting product' });
  }
});

router.get('/', productController.getAllProducts);
router.get('/:id', productController.getProductById);

module.exports = router;
