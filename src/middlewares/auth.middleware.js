const jwt = require('jsonwebtoken');
const { StatusCodes } = require('http-status-codes');
const User = require('../models/User.model');
const ApiError = require('../utils/ApiError');
const messages = require('../constants/messages');

const protect = async (req, res, next) => {
  try {
    const authorization = req.headers.authorization || '';
    const token = authorization.startsWith('Bearer ') ? authorization.split(' ')[1] : null;

    if (!token) {
      return next(new ApiError(StatusCodes.UNAUTHORIZED, messages.AUTH.UNAUTHORIZED));
    }

    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    const user = await User.findById(decoded.sub);

    if (!user) {
      return next(new ApiError(StatusCodes.UNAUTHORIZED, 'User associated with token no longer exists'));
    }

    if (!user.isActive) {
      return next(new ApiError(StatusCodes.FORBIDDEN, messages.AUTH.ACCOUNT_INACTIVE));
    }

    req.user = {
      id: user._id,
      role: user.role,
      email: user.email,
    };

    return next();
  } catch (error) {
    return next(new ApiError(StatusCodes.UNAUTHORIZED, messages.AUTH.UNAUTHORIZED));
  }
};

module.exports = {
  protect,
};
