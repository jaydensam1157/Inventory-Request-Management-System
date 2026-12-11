const mongoose = require('mongoose');
const { REQUEST_STATUS } = require('./constants');

const inventoryRequestSchema = new mongoose.Schema(
  {
    itemId: { type: mongoose.Schema.Types.ObjectId, ref: 'InventoryItem', required: true },
    requestedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    quantity: {
      type: Number,
      required: true,
      min: [1, 'quantity must be at least 1'],
      validate: { validator: Number.isInteger, message: 'quantity must be a whole number' },
    },
    status: {
      type: String,
      enum: Object.values(REQUEST_STATUS),
      default: REQUEST_STATUS.PENDING,
    },
    remarks: { type: String, default: '', trim: true },
    decidedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User', default: null },
    decidedAt: { type: Date, default: null },
  },
  { timestamps: true, toJSON: { virtuals: true }, toObject: { virtuals: true } }
);

// populate('item') and populate('requester') fill these in
inventoryRequestSchema.virtual('item', {
  ref: 'InventoryItem',
  localField: 'itemId',
  foreignField: '_id',
  justOne: true,
});

inventoryRequestSchema.virtual('requester', {
  ref: 'User',
  localField: 'requestedBy',
  foreignField: '_id',
  justOne: true,
});

inventoryRequestSchema.set('toJSON', {
  virtuals: true,
  transform: (doc, ret) => {
    delete ret.__v;
    return ret;
  },
});

module.exports = mongoose.model('InventoryRequest', inventoryRequestSchema);
