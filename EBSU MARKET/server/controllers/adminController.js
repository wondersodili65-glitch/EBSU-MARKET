const User = require('../models/User');
const Product = require('../models/Product');

exports.getUsers = async (req, res) => {
  if (req.user.role !== 'admin') return res.status(401).json({ message: 'Not authorized' });
  const users = await User.find().select('-password');
  res.json(users);
};

exports.getProducts = async (req, res) => {
  if (req.user.role !== 'admin') return res.status(401).json({ message: 'Not authorized' });
  const products = await Product.find();
  res.json(products);
};

exports.deleteUser = async (req, res) => {
  if (req.user.role !== 'admin') return res.status(401).json({ message: 'Not authorized' });
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: 'User deleted' });
};

exports.deleteProduct = async (req, res) => {
  if (req.user.role !== 'admin') return res.status(401).json({ message: 'Not authorized' });
  await Product.findByIdAndDelete(req.params.id);
  res.json({ message: 'Product deleted' });
};
