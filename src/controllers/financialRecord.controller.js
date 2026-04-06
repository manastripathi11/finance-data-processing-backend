const { StatusCodes } = require('http-status-codes');
const recordService = require('../services/financialRecord.service');
const messages = require('../constants/messages');
const sendResponse = require('../utils/apiResponse');
const catchAsync = require('../utils/catchAsync');

const createRecord = catchAsync(async (req, res) => {
  const record = await recordService.createRecord(req.body, req.user.id);
  return sendResponse(res, StatusCodes.CREATED, messages.RECORD.CREATED, { record });
});

const updateRecord = catchAsync(async (req, res) => {
  const record = await recordService.updateRecord(req.params.recordId, req.body, req.user.id);
  return sendResponse(res, StatusCodes.OK, messages.RECORD.UPDATED, { record });
});

const deleteRecord = catchAsync(async (req, res) => {
  await recordService.deleteRecord(req.params.recordId, req.user.id);
  return sendResponse(res, StatusCodes.OK, messages.RECORD.DELETED, {});
});

const getRecordById = catchAsync(async (req, res) => {
  const record = await recordService.getRecordById(req.params.recordId);
  return sendResponse(res, StatusCodes.OK, messages.RECORD.DETAIL_FETCHED, { record });
});

const getRecords = catchAsync(async (req, res) => {
  const records = await recordService.getRecords(req.query);
  return sendResponse(res, StatusCodes.OK, messages.RECORD.FETCHED, records);
});

module.exports = {
  createRecord,
  updateRecord,
  deleteRecord,
  getRecordById,
  getRecords,
};
