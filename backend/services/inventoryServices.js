const InventoryItem = require('../models/InventoryItem');
const httpError = require('../utils/httpError');
const { isValidId, toInteger } = require('../utils/validators');

// Accepts the stock as availableQuantity or quantity
const readQuantity = (body, { required }) => {
  const raw = body.availableQuantity ?? body.quantity;
  if (raw === undefined) {
    if (required) throw httpError(400, 'quantity is required');
    return undefined;
  }
  const quantity = toInteger(raw);
  if (Number.isNaN(quantity) || quantity < 0) {
    throw httpError(400, 'quantity must be a non-negative whole number');
  }
  return quantity;
};

const checkId = (id) => {
  if (!isValidId(id)) throw httpError(400, 'Invalid item id');
};

const listItems = () => InventoryItem.find().sort({ createdAt: -1 });

const getItem = async (id) => {
  checkId(id);
  const item = await InventoryItem.findById(id);
  if (!item) throw httpError(404, 'Item not found');
  return item;
};

const createItem = async (body) => {
  const { name, description } = body;
  if (typeof name !== 'string' || !name.trim()) throw httpError(400, 'name is required');
  const availableQuantity = readQuantity(body, { required: true });

  return InventoryItem.create({
    name: name.trim(),
    description: typeof description === 'string' ? description : '',
    availableQuantity,
  });
};

const updateItem = async (id, body) => {
  checkId(id);
  const update = {};

  if (body.name !== undefined) {
    if (typeof body.name !== 'string' || !body.name.trim()) throw httpError(400, 'name cannot be empty');
    update.name = body.name.trim();
  }
  if (body.description !== undefined) update.description = String(body.description);

  const availableQuantity = readQuantity(body, { required: false });
  if (availableQuantity !== undefined) update.availableQuantity = availableQuantity;

  if (Object.keys(update).length === 0) throw httpError(400, 'Nothing to update');

  const item = await InventoryItem.findByIdAndUpdate(id, update, { new: true, runValidators: true });
  if (!item) throw httpError(404, 'Item not found');
  return item;
};

const deleteItem = async (id) => {
  checkId(id);
  const item = await InventoryItem.findByIdAndDelete(id);
  if (!item) throw httpError(404, 'Item not found');
  return item;
};

module.exports = { listItems, getItem, createItem, updateItem, deleteItem };
