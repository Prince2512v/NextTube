import dotenv from 'dotenv';
dotenv.config();
import mongoose from 'mongoose';
import { User } from '../src/models/user.model.js';

const MONGO_URI = process.env.MONGODB_URI;

async function main() {
  if (process.env.NODE_ENV === 'production') {
    console.error('Will not create test user in production');
    process.exit(1);
  }

  if (!MONGO_URI) {
    console.error('MONGODB_URI not set');
    process.exit(1);
  }

  await mongoose.connect(MONGO_URI);

  const existing = await User.findOne({ username: 'testuser' });
  if (existing) {
    console.log('Test user already exists');
    process.exit(0);
  }

  const user = await User.create({
    username: 'testuser',
    email: 'testuser@example.com',
    fullName: 'Test User',
    avatar: { public_id: 'local-test', url: 'https://placehold.co/100x100' },
    password: 'password123'
  });

  console.log('Created user:', user._id.toString());
  process.exit(0);
}

main().catch(err => { console.error(err); process.exit(1); });