const InventoryItem = require('../models/InventoryItem');
const InventoryRequest = require('../models/InventoryRequest');
const { REQUEST_STATUS } = require('../models/constants');
const httpError = require('../utils/httpError');
const { isValidId, toInteger } = require('../utils/validators');

const withDetails = (query) =>
  query
    .populate('item', 'name description availableQuantity')
    .populate('requester', 'username email');

// STAFF submits a request. The stock rule is enforced here, in the backend.
const createRequest = async (userId, body) => {
  const itemId = body.itemId ?? body.item;
  if (!isValidId(itemId)) throw httpError(400, 'A valid itemId is required');

  const quantity = toInteger(body.quantity);
  if (Number.isNaN(quantity) || quantity < 1) {
    throw httpError(400, 'quantity must be a whole number of at least 1');
  }

  const item = await InventoryItem.findById(itemId);
  if (!item) throw httpError(404, 'Item not found');

  if (quantity > item.availableQuantity) {
    throw httpError(400, `Requested quantity exceeds available stock (${item.availableQuantity} available)`);
  }

  const request = await InventoryRequest.create({ itemId, requestedBy: userId, quantity });
  return withDetails(InventoryRequest.findById(request._id));
};

const getMyRequests = (userId) =>
  withDetails(InventoryRequest.find({ requestedBy: userId }).sort({ createdAt: -1 }));

const getAllRequests = (status) => {
  const filter = {};
  if (status) {
    const normalized = String(status).toUpperCase();
    if (!Object.values(REQUEST_STATUS).includes(normalized)) {
      throw httpError(400, 'Invalid status filter');
    }
    filter.status = normalized;
  }
  return withDetails(InventoryRequest.find(filter).sort({ createdAt: -1 }));
};

const getRequestById = async (id, user) => {
  if (!isValidId(id)) throw httpError(400, 'Invalid request id');
  const request = await withDetails(InventoryRequest.findById(id));
  if (!request) throw httpError(404, 'Request not found');

  // STAFF can only see their own requests
  if (user.role !== 'ADMIN' && String(request.requestedBy) !== String(user._id)) {
    throw httpError(403, 'Forbidden: this is not your request');
  }
  return request;
};

// ADMIN approves or rejects a PENDING request.
// Approval reduces the stock in one atomic update that only succeeds if enough stock is left.
const decideRequest = async (id, adminId, outcome, remarks) => {
  if (!isValidId(id)) throw httpError(400, 'Invalid request id');

  const request = await InventoryRequest.findById(id);
  if (!request) throw httpError(404, 'Request not found');

  if (request.status !== REQUEST_STATUS.PENDING) {
    throw httpError(400, `Request is already ${request.status.toLowerCase()}`);
  }

  if (outcome === REQUEST_STATUS.APPROVED) {
    const itemExists = await InventoryItem.exists({ _id: request.itemId });
    if (!itemExists) throw httpError(404, 'The requested item no longer exists');

    const item = await InventoryItem.findOneAndUpdate(
      { _id: request.itemId, availableQuantity: { $gte: request.quantity } },
      { $inc: { availableQuantity: -request.quantity } },
      { new: true }
    );
    if (!item) throw httpError(400, 'Insufficient stock to approve this request');
  }

  // Only update if it is still PENDING (protects against two admins deciding at once)
  const updated = await InventoryRequest.findOneAndUpdate(
    { _id: id, status: REQUEST_STATUS.PENDING },
    {
      status: outcome,
      decidedBy: adminId,
      decidedAt: new Date(),
      remarks: typeof remarks === 'string' ? remarks.trim() : '',
    },
    { new: true }
  );

  if (!updated) {
    // Someone else decided first, so put the stock back
    if (outcome === REQUEST_STATUS.APPROVED) {
      await InventoryItem.updateOne({ _id: request.itemId }, { $inc: { availableQuantity: request.quantity } });
    }
    throw httpError(400, 'Request has already been processed');
  }

  return withDetails(InventoryRequest.findById(updated._id));
};

module.exports = { createRequest, getMyRequests, getAllRequests, getRequestById, decideRequest };
