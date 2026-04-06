const { StatusCodes } = require('http-status-codes');
const authService = require('../services/auth.service');
const messages = require('../constants/messages');
const sendResponse = require('../utils/apiResponse');
const catchAsync = require('../utils/catchAsync');

const register = catchAsync(async (req, res) => {
  const result = await authService.register(req.body);
  return sendResponse(res, StatusCodes.CREATED, messages.AUTH.REGISTER_SUCCESS, result);
});

const login = catchAsync(async (req, res) => {
  const result = await authService.login(req.body);
  return sendResponse(res, StatusCodes.OK, messages.AUTH.LOGIN_SUCCESS, result);
});

module.exports = {
  register,
  login,
};
