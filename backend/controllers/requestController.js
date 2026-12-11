const asyncHandler = require('../utils/asyncHandler');
const httpError = require('../utils/httpError');
const requestServices = require('../services/requestServices');
const { REQUEST_STATUS } = require('../models/constants');

const createRequest = asyncHandler(async (req, res) => {
  const request = await requestServices.createRequest(req.user._id, req.body);
  res.status(201).json(request);
});

const getMyRequests = asyncHandler(async (req, res) => {
  res.status(200).json(await requestServices.getMyRequests(req.user._id));
});

const getAllRequests = asyncHandler(async (req, res) => {
  res.status(200).json(await requestServices.getAllRequests(req.query.status));
});

const getRequestById = asyncHandler(async (req, res) => {
  res.status(200).json(await requestServices.getRequestById(req.params.id, req.user));
});

const approveRequest = asyncHandler(async (req, res) => {
  const request = await requestServices.decideRequest(
    req.params.id, req.user._id, REQUEST_STATUS.APPROVED, req.body?.remarks
  );
  res.status(200).json(request);
});

const rejectRequest = asyncHandler(async (req, res) => {
  const request = await requestServices.decideRequest(
    req.params.id, req.user._id, REQUEST_STATUS.REJECTED, req.body?.remarks
  );
  res.status(200).json(request);
});

// PATCH /:id/status with { "status": "APPROVED" | "REJECTED" }
const updateStatus = asyncHandler(async (req, res) => {
  const outcome = String(req.body?.status ?? '').toUpperCase();
  if (outcome !== REQUEST_STATUS.APPROVED && outcome !== REQUEST_STATUS.REJECTED) {
    throw httpError(400, 'status must be APPROVED or REJECTED');
  }
  const request = await requestServices.decideRequest(
    req.params.id, req.user._id, outcome, req.body?.remarks
  );
  res.status(200).json(request);
});

module.exports = {
  createRequest, getMyRequests, getAllRequests, getRequestById,
  approveRequest, rejectRequest, updateStatus,
};
