const asyncHandler = require('../utils/asyncHandler');
const inventoryServices = require('../services/inventoryServices');

const getItems = asyncHandler(async (req, res) => {
  res.status(200).json(await inventoryServices.listItems());
});

const getItem = asyncHandler(async (req, res) => {
  res.status(200).json(await inventoryServices.getItem(req.params.id));
});

const createItem = asyncHandler(async (req, res) => {
  res.status(201).json(await inventoryServices.createItem(req.body));
});

const updateItem = asyncHandler(async (req, res) => {
  res.status(200).json(await inventoryServices.updateItem(req.params.id, req.body));
});

const deleteItem = asyncHandler(async (req, res) => {
  await inventoryServices.deleteItem(req.params.id);
  res.status(200).json({ message: 'Item deleted successfully' });
});

module.exports = { getItems, getItem, createItem, updateItem, deleteItem };
