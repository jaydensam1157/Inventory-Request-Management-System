// Creates the first ADMIN account.
// Usage (from the backend folder):  npm run seed:admin
// Needs ADMIN_EMAIL and ADMIN_PASSWORD in .env
require('dotenv').config();
const mongoose = require('mongoose');
const connectDB = require('../db');
const User = require('../models/User');

const run = async () => {
  const email = process.env.ADMIN_EMAIL;
  const password = process.env.ADMIN_PASSWORD;

  if (!email || !password) {
    throw new Error('Set ADMIN_EMAIL and ADMIN_PASSWORD in .env before seeding');
  }

  await connectDB();

  const existing = await User.findOne({ email: email.toLowerCase() });
  if (existing) {
    console.log(`Admin already exists: ${existing.email}`);
    return;
  }

  await User.create({
    username: process.env.ADMIN_USERNAME || 'admin',
    email,
    password,
    role: 'ADMIN',
  });
  console.log(`Admin created: ${email}`);
};

run()
  .catch((err) => {
    console.error(err.message);
    process.exitCode = 1;
  })
  .finally(() => mongoose.disconnect());
