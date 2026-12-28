import mongoose from 'mongoose';
import { MongoMemoryServer } from 'mongodb-memory-server';

let mongod = null;

const connectDB = async () => {
  const uri = process.env.MONGO_URI || 'mongodb://127.0.0.1:27017/modelane';

  try {
    // Attempt local/cloud MongoDB connection with a 3-second timeout
    const conn = await mongoose.connect(uri, {
      serverSelectionTimeoutMS: 3000,
    });
    console.log(`[Database] MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    console.warn(`[Database] Local MongoDB connection failed (${error.message}).`);
    console.log('[Database] Initializing In-Memory MongoDB Server for seamless demo/testing...');

    try {
      mongod = await MongoMemoryServer.create();
      const memoryUri = mongod.getUri();
      const conn = await mongoose.connect(memoryUri);
      console.log(`[Database] In-Memory MongoDB running at: ${memoryUri}`);

      // Auto-seed in-memory database if empty
      const { seedDataIfEmpty } = await import('../seeder.js');
      await seedDataIfEmpty();

      return conn;
    } catch (memErr) {
      console.error(`[Database] Error initializing In-Memory MongoDB: ${memErr.message}`);
      process.exit(1);
    }
  }
};

export default connectDB;
