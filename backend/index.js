require('dotenv').config();
const express = require('express');
const cors = require('cors');
const connectDB = require('./db');
const authRoutes = require('./routes/authRoutes');
const inventoryRoutes = require('./routes/inventoryRoutes');
const requestRoutes = require('./routes/requestRoutes');
const userRoutes = require('./routes/userRoutes');
const { notFound, errorHandler } = require('./middleware/errorMiddleware');

const app = express();

app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
  res.json({ message: 'Inventory Request Management API is running' });
});

app.use('/api/auth', authRoutes);
app.use('/api/inventory', inventoryRoutes);
app.use('/api/requests', requestRoutes);
app.use('/api/users', userRoutes);

app.use(notFound);
app.use(errorHandler);

const PORT = process.env.PORT || 8080;

const start = async () => {
  if (!process.env.JWT_SECRET) {
    throw new Error('JWT_SECRET is missing. Set it in .env');
  }
  await connectDB();
  app.listen(PORT, () => console.log(`Server is running on port ${PORT}`));
};

start().catch((err) => {
  console.error(err.message);
  process.exit(1);
});

module.exports = app;
