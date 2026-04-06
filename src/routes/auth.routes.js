const express = require('express');
const authController = require('../controllers/auth.controller');
const validate = require('../middlewares/validate.middleware');
const { registerValidator, loginValidator } = require('../validators/auth.validator');
const { protect } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');
const ROLES = require('../constants/roles');

const router = express.Router();

router.post('/register', protect, authorize(ROLES.ADMIN), registerValidator, validate, authController.register);
router.post('/login', loginValidator, validate, authController.login);

module.exports = router;
