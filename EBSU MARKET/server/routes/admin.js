const express = require('express');
const router = express.Router();
const auth = require('../middleware/auth');
const {
  getUsers,
  getProducts,
  deleteUser,
  deleteProduct
} = require('../controllers/adminController');

router.get('/users', auth, getUsers);
router.get('/products', auth, getProducts);
router.delete('/users/:id', auth, deleteUser);
router.delete('/products/:id', auth, deleteProduct);

module.exports = router;
