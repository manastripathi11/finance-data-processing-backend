const { StatusCodes } = require('http-status-codes');
const User = require('../models/User.model');
const ApiError = require('../utils/ApiError');
const { generateToken } = require('../utils/token');
const messages = require('../constants/messages');

const register = async (payload) => {
  const existingUser = await User.findOne({ email: payload.email.toLowerCase() });
  if (existingUser) {
    throw new ApiError(StatusCodes.CONFLICT, 'Email is already registered');
  }

  const user = await User.create({
    ...payload,
    email: payload.email.toLowerCase(),
  });

  const token = generateToken({
    sub: user._id,
    role: user.role,
  });

  return {
    user,
    token,
  };
};

const login = async ({ email, password }) => {
  const user = await User.findOne({ email: email.toLowerCase() }).select('+password');

  if (!user) {
    throw new ApiError(StatusCodes.UNAUTHORIZED, messages.AUTH.INVALID_CREDENTIALS);
  }

  if (!user.isActive) {
    throw new ApiError(StatusCodes.FORBIDDEN, messages.AUTH.ACCOUNT_INACTIVE);
  }

  const isPasswordValid = await user.comparePassword(password);
  if (!isPasswordValid) {
    throw new ApiError(StatusCodes.UNAUTHORIZED, messages.AUTH.INVALID_CREDENTIALS);
  }

  user.lastLoginAt = new Date();
  await user.save();

  const token = generateToken({
    sub: user._id,
    role: user.role,
  });

  return {
    user: user.toJSON(),
    token,
  };
};

module.exports = {
  register,
  login,
};
