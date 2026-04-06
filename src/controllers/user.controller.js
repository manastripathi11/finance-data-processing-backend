const { StatusCodes } = require('http-status-codes');
const userService = require('../services/user.service');
const messages = require('../constants/messages');
const sendResponse = require('../utils/apiResponse');
const catchAsync = require('../utils/catchAsync');

const getUsers = catchAsync(async (req, res) => {
  const users = await userService.listUsers();
  return sendResponse(res, StatusCodes.OK, messages.USER.FETCHED, { users });
});

const assignRole = catchAsync(async (req, res) => {
  const user = await userService.updateUserRole(req.params.userId, req.body.role);
  return sendResponse(res, StatusCodes.OK, messages.USER.ROLE_UPDATED, { user });
});

const updateStatus = catchAsync(async (req, res) => {
  const user = await userService.updateUserStatus(req.params.userId, req.body.isActive);
  return sendResponse(res, StatusCodes.OK, messages.USER.STATUS_UPDATED, { user });
});

module.exports = {
  getUsers,
  assignRole,
  updateStatus,
};
