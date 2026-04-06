const { StatusCodes } = require('http-status-codes');
const dashboardService = require('../services/dashboard.service');
const messages = require('../constants/messages');
const sendResponse = require('../utils/apiResponse');
const catchAsync = require('../utils/catchAsync');

const getSummary = catchAsync(async (req, res) => {
  const summary = await dashboardService.getDashboardSummary(req.query);
  return sendResponse(res, StatusCodes.OK, messages.DASHBOARD.SUMMARY_FETCHED, summary);
});

module.exports = {
  getSummary,
};
