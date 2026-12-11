const mongoose = require('mongoose');

const inventoryItemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: [true, 'name is required'],
      unique: true,
      trim: true,
    },
    description: { type: String, default: '', trim: true },
    availableQuantity: {
      type: Number,
      required: [true, 'quantity is required'],
      min: [0, 'quantity cannot be negative'],
      validate: { validator: Number.isInteger, message: 'quantity must be a whole number' },
    },
  },
  { timestamps: true }
);

// The API returns the stock under both availableQuantity and quantity
inventoryItemSchema.set('toJSON', {
  transform: (doc, ret) => {
    ret.id = ret._id;
    ret.quantity = ret.availableQuantity;
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.model('InventoryItem', inventoryItemSchema);
