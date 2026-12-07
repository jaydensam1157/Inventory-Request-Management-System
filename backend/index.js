import express from 'express';
import dotenv from 'dotenv';
import connectDB from './db.js';
 

dotenv.config();

// Make sure you actually call the function!
connectDB();

const app = express();
const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});