const { StatusCodes } = require('http-status-codes');

module.exports = (req, res) =>
  res.status(StatusCodes.NOT_FOUND).json({
    success: false,
    message: 'Route not found',
    data: {},
  });
