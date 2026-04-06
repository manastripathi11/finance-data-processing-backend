const { StatusCodes } = require('http-status-codes');
const User = require('../models/User.model');
const ApiError = require('../utils/ApiError');
const ROLES = require('../constants/roles');

const listUsers = async () => User.find().sort({ createdAt: -1 });

const updateUserRole = async (userId, role) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(StatusCodes.NOT_FOUND, 'User not found');
  }

  user.role = role;
  await user.save();
  return user;
};

const updateUserStatus = async (userId, isActive) => {
  const user = await User.findById(userId);
  if (!user) {
    throw new ApiError(StatusCodes.NOT_FOUND, 'User not found');
  }

  user.isActive = isActive;
  await user.save();
  return user;
};

const seedDefaultAdmin = async () => {
  const adminEmail = process.env.DEFAULT_ADMIN_EMAIL;
  const adminPassword = process.env.DEFAULT_ADMIN_PASSWORD;

  if (!adminEmail || !adminPassword) {
    return;
  }

  const existingAdmin = await User.findOne({ email: adminEmail.toLowerCase() });
  if (existingAdmin) {
    return;
  }

  await User.create({
    name: process.env.DEFAULT_ADMIN_NAME || 'System Admin',
    email: adminEmail.toLowerCase(),
    password: adminPassword,
    role: ROLES.ADMIN,
    isActive: true,
  });
};

module.exports = {
  listUsers,
  updateUserRole,
  updateUserStatus,
  seedDefaultAdmin,
};
