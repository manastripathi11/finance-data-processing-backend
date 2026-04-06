const { body, query, param } = require('express-validator');
const { RECORD_TYPES } = require('../constants/record');

const recordPayloadValidator = [
  body('amount').isFloat({ gt: 0 }).withMessage('amount must be a number greater than 0'),
  body('type')
    .isIn(Object.values(RECORD_TYPES))
    .withMessage(`type must be one of: ${Object.values(RECORD_TYPES).join(', ')}`),
  body('category').trim().notEmpty().withMessage('category is required').isLength({ max: 80 }),
  body('date').isISO8601().withMessage('date must be a valid ISO 8601 date'),
  body('notes').optional().trim().isLength({ max: 500 }).withMessage('notes must be at most 500 characters'),
];

const createRecordValidator = recordPayloadValidator;

const updateRecordValidator = [
  param('recordId').isMongoId().withMessage('Valid recordId is required'),
  body('amount').optional().isFloat({ gt: 0 }).withMessage('amount must be a number greater than 0'),
  body('type')
    .optional()
    .isIn(Object.values(RECORD_TYPES))
    .withMessage(`type must be one of: ${Object.values(RECORD_TYPES).join(', ')}`),
  body('category').optional().trim().notEmpty().isLength({ max: 80 }),
  body('date').optional().isISO8601().withMessage('date must be a valid ISO 8601 date'),
  body('notes').optional().trim().isLength({ max: 500 }).withMessage('notes must be at most 500 characters'),
];

const getRecordByIdValidator = [param('recordId').isMongoId().withMessage('Valid recordId is required')];

const listRecordsValidator = [
  query('page').optional().isInt({ min: 1 }).withMessage('page must be an integer greater than 0'),
  query('limit').optional().isInt({ min: 1, max: 100 }).withMessage('limit must be between 1 and 100'),
  query('type').optional().isIn(Object.values(RECORD_TYPES)),
  query('startDate').optional().isISO8601().withMessage('startDate must be a valid date'),
  query('endDate').optional().isISO8601().withMessage('endDate must be a valid date'),
  query('category').optional().trim().isLength({ max: 80 }),
  query('search').optional().trim().isLength({ max: 100 }),
];

module.exports = {
  createRecordValidator,
  updateRecordValidator,
  getRecordByIdValidator,
  listRecordsValidator,
};
