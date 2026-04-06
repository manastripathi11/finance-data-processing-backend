const express = require('express');
const dashboardController = require('../controllers/dashboard.controller');
const validate = require('../middlewares/validate.middleware');
const { protect } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');
const ROLES = require('../constants/roles');
const { dashboardSummaryValidator } = require('../validators/dashboard.validator');

const router = express.Router();

router.get(
  '/summary',
  protect,
  authorize(ROLES.ADMIN, ROLES.ANALYST, ROLES.VIEWER),
  dashboardSummaryValidator,
  validate,
  dashboardController.getSummary
);

module.exports = router;
