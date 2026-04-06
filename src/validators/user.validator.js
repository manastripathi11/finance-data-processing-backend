const { body, param } = require('express-validator');
const ROLES = require('../constants/roles');

const userIdParamValidator = [param('userId').isMongoId().withMessage('Valid userId is required')];

const updateRoleValidator = [
  ...userIdParamValidator,
  body('role')
    .notEmpty()
    .withMessage('Role is required')
    .isIn(Object.values(ROLES))
    .withMessage(`Role must be one of: ${Object.values(ROLES).join(', ')}`),
];

const updateStatusValidator = [
  ...userIdParamValidator,
  body('isActive').isBoolean().withMessage('isActive must be a boolean'),
];

module.exports = {
  userIdParamValidator,
  updateRoleValidator,
  updateStatusValidator,
};
