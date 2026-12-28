import express from 'express';
import {
  getAdminStats,
  getAllOrders,
  updateOrderStatus,
  createProduct,
  updateProduct,
  deleteProduct,
  getAllUsers,
  updateUserRole,
} from '../controllers/adminController.js';
import { protect, admin } from '../middleware/authMiddleware.js';

const router = express.Router();

// Apply auth and admin middleware to all routes in this router
router.use(protect, admin);

router.get('/stats', getAdminStats);
router.get('/orders', getAllOrders);
router.put('/orders/:id/status', updateOrderStatus);
router.post('/products', createProduct);
router.route('/products/:id').put(updateProduct).delete(deleteProduct);
router.get('/users', getAllUsers);
router.put('/users/:id/role', updateUserRole);

export default router;
