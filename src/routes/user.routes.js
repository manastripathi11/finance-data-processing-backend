const express = require('express');
const userController = require('../controllers/user.controller');
const validate = require('../middlewares/validate.middleware');
const { protect } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');
const ROLES = require('../constants/roles');
const { updateRoleValidator, updateStatusValidator } = require('../validators/user.validator');

const router = express.Router();

router.use(protect, authorize(ROLES.ADMIN));

router.get('/', userController.getUsers);
router.patch('/:userId/role', updateRoleValidator, validate, userController.assignRole);
router.patch('/:userId/status', updateStatusValidator, validate, userController.updateStatus);

module.exports = router;
