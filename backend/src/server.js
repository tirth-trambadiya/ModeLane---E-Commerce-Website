import express from 'express';
import dotenv from 'dotenv';
import cors from 'cors';
import morgan from 'morgan';
import connectDB from './config/db.js';
import authRoutes from './routes/authRoutes.js';
import productRoutes from './routes/productRoutes.js';
import orderRoutes from './routes/orderRoutes.js';
import adminRoutes from './routes/adminRoutes.js';
import { notFound, errorHandler } from './middleware/errorMiddleware.js';

// Load environment variables
dotenv.config();

// Connect to Database
connectDB();

const app = express();

// Middleware
app.use(express.json());
app.use(
  cors({
    origin: '*',
    credentials: true,
  })
);

if (process.env.NODE_ENV !== 'production') {
  app.use(morgan('dev'));
}

// Base & Health Route
app.get('/api/health', (req, res) => {
  res.json({
    status: 'OK',
    app: 'ModeLane API',
    time: new Date().toISOString(),
  });
});

// Coupon verification simulation endpoint
app.post('/api/coupons/validate', (req, res) => {
  const { code, subtotal } = req.body;
  if (!code) {
    return res.status(400).json({ message: 'Promo code is required' });
  }

  const validCoupons = {
    SUMMER20: { percentage: 20, description: '20% Summer Discount' },
    MODE10: { percentage: 10, description: '10% ModeLane Club Discount' },
    WELCOME15: { percentage: 15, description: '15% First Order Special' },
  };

  const coupon = validCoupons[code.toUpperCase().trim()];
  if (coupon) {
    const discountAmount = Math.round(((subtotal * coupon.percentage) / 100) * 100) / 100;
    return res.json({
      valid: true,
      code: code.toUpperCase().trim(),
      percentage: coupon.percentage,
      discountAmount,
      description: coupon.description,
    });
  } else {
    return res.status(400).json({ valid: false, message: 'Invalid or expired promo code' });
  }
});

// API Routes
app.use('/api/auth', authRoutes);
app.use('/api/products', productRoutes);
app.use('/api/orders', orderRoutes);
app.use('/api/admin', adminRoutes);

// Error Handling Middleware
app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 5050;

const server = app.listen(PORT, () => {
  console.log(`[Server] ModeLane Server running on http://localhost:${PORT}`);
});

export default app;
