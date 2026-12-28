import dotenv from 'dotenv';
import mongoose from 'mongoose';
import User from './models/User.js';
import Product from './models/Product.js';
import Order from './models/Order.js';
import { sampleUsers, sampleProducts } from './utils/sampleData.js';

dotenv.config();

export const seedDataIfEmpty = async () => {
  try {
    const productCount = await Product.countDocuments();
    if (productCount > 0) {
      return; // Already populated
    }

    console.log('[Seeder] Database is empty. Seeding initial data...');

    // Clear existing
    await User.deleteMany();
    await Product.deleteMany();
    await Order.deleteMany();

    // Create users
    const createdUsers = [];
    for (const u of sampleUsers) {
      const user = await User.create(u);
      createdUsers.push(user);
    }

    const adminUser = createdUsers[0];
    const customerUser = createdUsers[1];

    // Seed products with default reviews
    const seededProducts = [];
    for (const p of sampleProducts) {
      const product = new Product({
        ...p,
        reviews: [
          {
            user: customerUser._id,
            name: customerUser.name,
            rating: 5,
            comment: 'Exceptional tailoring and material feel. ModeLane never disappoints!',
          },
        ],
      });
      const saved = await product.save();
      seededProducts.push(saved);
    }

    // Create a demo initial order for the customer
    const demoOrder = new Order({
      user: customerUser._id,
      orderItems: [
        {
          name: seededProducts[0].name,
          qty: 1,
          image: seededProducts[0].images[0],
          price: seededProducts[0].discountPrice || seededProducts[0].price,
          size: 'L',
          color: 'Camel',
          product: seededProducts[0]._id,
        },
        {
          name: seededProducts[1].name,
          qty: 1,
          image: seededProducts[1].images[0],
          price: seededProducts[1].discountPrice || seededProducts[1].price,
          size: 'One Size',
          color: 'Cognac Brown',
          product: seededProducts[1]._id,
        },
      ],
      shippingAddress: customerUser.addresses[0],
      paymentMethod: 'Card',
      paymentResult: {
        id: 'MOCK_INIT_PAY_98231',
        status: 'COMPLETED',
        updateTime: new Date().toISOString(),
        emailAddress: customerUser.email,
      },
      itemsPrice: 348.99,
      taxPrice: 34.9,
      shippingPrice: 0.0,
      discountPrice: 20.0,
      totalPrice: 363.89,
      isPaid: true,
      paidAt: new Date(Date.now() - 24 * 60 * 60 * 1000),
      status: 'Shipped',
      statusTimeline: [
        {
          status: 'Placed',
          timestamp: new Date(Date.now() - 26 * 60 * 60 * 1000),
          note: 'Order placed by customer.',
        },
        {
          status: 'Processing',
          timestamp: new Date(Date.now() - 24 * 60 * 60 * 1000),
          note: 'Payment confirmed. Packaging items.',
        },
        {
          status: 'Shipped',
          timestamp: new Date(Date.now() - 10 * 60 * 60 * 1000),
          note: 'Package handed over to BlueDart express courier.',
        },
      ],
    });

    await demoOrder.save();

    console.log('[Seeder] ModeLane database successfully seeded!');
  } catch (error) {
    console.error(`[Seeder] Seeding error: ${error.message}`);
  }
};

// Standalone CLI execution
const importData = async () => {
  try {
    const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/modelane';
    await mongoose.connect(uri);
    await seedDataIfEmpty();
    process.exit();
  } catch (error) {
    console.error(`Error with data import: ${error.message}`);
    process.exit(1);
  }
};

const destroyData = async () => {
  try {
    const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/modelane';
    await mongoose.connect(uri);
    await User.deleteMany();
    await Product.deleteMany();
    await Order.deleteMany();
    console.log('[Seeder] Data Destroyed successfully!');
    process.exit();
  } catch (error) {
    console.error(`Error with data destroy: ${error.message}`);
    process.exit(1);
  }
};

if (process.argv[2] === '-d') {
  destroyData();
} else if (process.argv[1]?.includes('seeder.js') && !process.env.TEST_ENV) {
  importData();
}
