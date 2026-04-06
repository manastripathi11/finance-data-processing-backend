const express = require('express');
const authRoutes = require('./auth.routes');
const userRoutes = require('./user.routes');
const financialRecordRoutes = require('./financialRecord.routes');
const dashboardRoutes = require('./dashboard.routes');

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/records', financialRecordRoutes);
router.use('/dashboard', dashboardRoutes);

module.exports = router;
