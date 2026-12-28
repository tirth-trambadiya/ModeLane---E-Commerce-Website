import Order from '../models/Order.js';
import Product from '../models/Product.js';

// @desc    Create new order
// @route   POST /api/orders
// @access  Private
export const addOrderItems = async (req, res) => {
  try {
    const {
      orderItems,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      taxPrice,
      shippingPrice,
      discountPrice,
      totalPrice,
      isPaid,
      paymentResult,
    } = req.body;

    if (!orderItems || orderItems.length === 0) {
      return res.status(400).json({ message: 'No order items specified' });
    }

    // Verify stock and update inventory
    for (const item of orderItems) {
      const product = await Product.findById(item.product);
      if (!product) {
        return res.status(404).json({ message: `Product ${item.name} not found` });
      }
      if (product.countInStock < item.qty) {
        return res.status(400).json({
          message: `Insufficient stock for ${item.name}. Available: ${product.countInStock}`,
        });
      }
      // Decrement inventory stock
      product.countInStock -= item.qty;
      await product.save();
    }

    const initialTimeline = [
      {
        status: 'Placed',
        timestamp: new Date(),
        note: 'Order successfully placed by customer.',
      },
    ];

    if (isPaid) {
      initialTimeline.push({
        status: 'Processing',
        timestamp: new Date(),
        note: 'Payment verified. Preparing order for dispatch.',
      });
    }

    const order = new Order({
      orderItems,
      user: req.user._id,
      shippingAddress,
      paymentMethod,
      itemsPrice,
      taxPrice,
      shippingPrice,
      discountPrice: discountPrice || 0,
      totalPrice,
      isPaid: isPaid || paymentMethod === 'Card' || paymentMethod === 'UPI',
      paidAt: isPaid || paymentMethod === 'Card' || paymentMethod === 'UPI' ? Date.now() : null,
      paymentResult: paymentResult || {
        id: `MOCK_PAY_${Date.now()}`,
        status: 'COMPLETED',
        updateTime: new Date().toISOString(),
        emailAddress: req.user.email,
      },
      status: isPaid || paymentMethod !== 'Cash On Delivery' ? 'Processing' : 'Placed',
      statusTimeline: initialTimeline,
    });

    const createdOrder = await order.save();
    res.status(201).json(createdOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get order by ID
// @route   GET /api/orders/:id
// @access  Private
export const getOrderById = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id).populate('user', 'name email');

    if (order) {
      // Allow access if admin or order owner
      if (
        req.user.role === 'admin' ||
        order.user._id.toString() === req.user._id.toString()
      ) {
        res.json(order);
      } else {
        res.status(403).json({ message: 'Not authorized to view this order' });
      }
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get logged in user orders
// @route   GET /api/orders/myorders
// @access  Private
export const getMyOrders = async (req, res) => {
  try {
    const orders = await Order.find({ user: req.user._id }).sort({ createdAt: -1 });
    res.json(orders);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update order to paid (Mock Payment callback)
// @route   PUT /api/orders/:id/pay
// @access  Private
export const updateOrderToPaid = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (order) {
      order.isPaid = true;
      order.paidAt = Date.now();
      order.status = 'Processing';
      order.paymentResult = {
        id: req.body.id || `PAY_${Date.now()}`,
        status: req.body.status || 'COMPLETED',
        updateTime: req.body.updateTime || new Date().toISOString(),
        emailAddress: req.body.email_address || req.user.email,
      };

      order.statusTimeline.push({
        status: 'Processing',
        timestamp: new Date(),
        note: 'Payment completed successfully.',
      });

      const updatedOrder = await order.save();
      res.json(updatedOrder);
    } else {
      res.status(404).json({ message: 'Order not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Cancel order by customer
// @route   PUT /api/orders/:id/cancel
// @access  Private
export const cancelOrder = async (req, res) => {
  try {
    const order = await Order.findById(req.params.id);

    if (!order) {
      return res.status(404).json({ message: 'Order not found' });
    }

    if (
      req.user.role !== 'admin' &&
      order.user.toString() !== req.user._id.toString()
    ) {
      return res.status(403).json({ message: 'Not authorized to cancel this order' });
    }

    if (order.status === 'Shipped' || order.status === 'Delivered') {
      return res.status(400).json({ message: 'Cannot cancel an order that has already shipped or been delivered' });
    }

    // Restore stock inventory
    for (const item of order.orderItems) {
      const product = await Product.findById(item.product);
      if (product) {
        product.countInStock += item.qty;
        await product.save();
      }
    }

    order.status = 'Cancelled';
    order.statusTimeline.push({
      status: 'Cancelled',
      timestamp: new Date(),
      note: `Order cancelled by ${req.user.role === 'admin' ? 'store admin' : 'customer'}.`,
    });

    const updatedOrder = await order.save();
    res.json(updatedOrder);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
