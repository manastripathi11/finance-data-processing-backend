const { query } = require('express-validator');
const { RECORD_TYPES } = require('../constants/record');

const dashboardSummaryValidator = [
  query('type').optional().isIn(Object.values(RECORD_TYPES)),
  query('startDate').optional().isISO8601().withMessage('startDate must be a valid date'),
  query('endDate').optional().isISO8601().withMessage('endDate must be a valid date'),
  query('category').optional().trim().isLength({ max: 80 }),
  query('search').optional().trim().isLength({ max: 100 }),
];

module.exports = {
  dashboardSummaryValidator,
};
