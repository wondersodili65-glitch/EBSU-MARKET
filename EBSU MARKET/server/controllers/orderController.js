const Order = require('../models/Order');

exports.createOrder = async (req, res) => {
  try {
    const { items, total } = req.body;
    const order = new Order({
      buyer: req.user.userId,
      items,
      total
    });
    await order.save();
    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.getOrders = async (req, res) => {
  try {
    const query = req.user.role === 'seller' ? { 'items.product.seller': req.user.userId } : { buyer: req.user.userId };
    const orders = await Order.find(query).populate('buyer', 'name').populate('items.product');
    res.json(orders);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};

exports.updateOrderStatus = async (req, res) => {
  try {
    if (req.user.role !== 'admin') return res.status(401).json({ message: 'Not authorized' });
    const order = await Order.findById(req.params.id);
    if (!order) return res.status(404).json({ message: 'Order not found' });
    order.status = req.body.status;
    await order.save();
    res.json(order);
  } catch (err) {
    console.error(err);
    res.status(500).send('Server error');
  }
};
