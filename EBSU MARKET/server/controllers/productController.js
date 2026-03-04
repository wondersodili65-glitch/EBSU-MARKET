const Product = require('../models/Product');

exports.createProduct = async (req, res) => {
  try {
    const { title, description, price, images, category } = req.body;
    const product = new Product({
      seller: req.user.userId,
      title,
      description,
      price,
      images,
      category
    });
    await product.save();
    res.json(product);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.getProducts = async (req, res) => {
  try {
    const filters = {};
    if (req.query.category) filters.category = req.query.category;
    if (req.query.search) filters.title = { $regex: req.query.search, $options: 'i' };

    const products = await Product.find(filters).populate('seller', 'name');
    res.json(products);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.getProductById = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id).populate('seller', 'name');
    if (!product) return res.status(404).json({ message: 'Product not found' });
    res.json(product);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.updateProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    if (product.seller.toString() !== req.user.userId && req.user.role !== 'admin') {
      return res.status(401).json({ message: 'Not authorized' });
    }
    Object.assign(product, req.body);
    await product.save();
    res.json(product);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.deleteProduct = async (req, res) => {
  try {
    const product = await Product.findById(req.params.id);
    if (!product) return res.status(404).json({ message: 'Product not found' });
    if (product.seller.toString() !== req.user.userId && req.user.role !== 'admin') {
      return res.status(401).json({ message: 'Not authorized' });
    }
    await product.remove();
    res.json({ message: 'Product removed' });
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};
