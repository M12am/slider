const express = require('express');
const Inventory = require('../models/Inventory');
const Product = require('../models/Product');
const { protect } = require('../middleware/auth');

const router = express.Router();

router.get('/', protect, async (req, res) => {
  try {
    const inventory = await Inventory.find()
      .populate('product')
      .populate('createdBy', 'name');
    res.json(inventory);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

router.post('/', protect, async (req, res) => {
  try {
    const { productId, type, quantity, reason, notes } = req.body;

    const product = await Product.findById(productId);
    if (!product) {
      return res.status(404).json({ message: 'Product not found' });
    }

    if (type === 'out' && product.quantity < quantity) {
      return res.status(400).json({ message: 'Insufficient quantity' });
    }

    const inventory = new Inventory({
      product: productId,
      type,
      quantity,
      reason,
      notes,
      createdBy: req.user.id,
    });

    await inventory.save();

    if (type === 'in') {
      product.quantity += quantity;
    } else if (type === 'out') {
      product.quantity -= quantity;
    } else if (type === 'adjustment') {
      product.quantity = quantity;
    }

    await product.save();
    res.status(201).json(inventory);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

module.exports = router;
