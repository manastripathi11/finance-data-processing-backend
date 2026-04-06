const { StatusCodes } = require('http-status-codes');
const logger = require('../utils/logger');

const handleMongooseValidation = (error) => ({
  statusCode: StatusCodes.BAD_REQUEST,
  message: 'Validation failed',
  details: Object.values(error.errors).map((item) => item.message),
});

const errorHandler = (error, req, res, next) => {
  let statusCode = error.statusCode || StatusCodes.INTERNAL_SERVER_ERROR;
  let message = error.message || 'Internal server error';
  let details = error.details || null;

  if (error.name === 'ValidationError') {
    ({ statusCode, message, details } = handleMongooseValidation(error));
  }

  if (error.name === 'CastError') {
    statusCode = StatusCodes.BAD_REQUEST;
    message = `Invalid value for ${error.path}`;
  }

  if (error.name === 'JsonWebTokenError' || error.name === 'TokenExpiredError') {
    statusCode = StatusCodes.UNAUTHORIZED;
    message = 'Invalid or expired token';
  }

  if (error.code === 11000) {
    statusCode = StatusCodes.CONFLICT;
    message = 'Resource already exists';
  }

  logger.error(`${req.method} ${req.originalUrl} -> ${message}`);

  return res.status(statusCode).json({
    success: false,
    message,
    data: details ? { details } : {},
  });
};

module.exports = errorHandler;
