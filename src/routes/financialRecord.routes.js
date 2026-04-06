const express = require('express');
const recordController = require('../controllers/financialRecord.controller');
const validate = require('../middlewares/validate.middleware');
const { protect } = require('../middlewares/auth.middleware');
const { authorize } = require('../middlewares/role.middleware');
const ROLES = require('../constants/roles');
const {
  createRecordValidator,
  updateRecordValidator,
  getRecordByIdValidator,
  listRecordsValidator,
} = require('../validators/financialRecord.validator');

const router = express.Router();

router.use(protect);

router.get('/', listRecordsValidator, validate, recordController.getRecords);
router.get('/:recordId', getRecordByIdValidator, validate, recordController.getRecordById);
router.post('/', authorize(ROLES.ADMIN, ROLES.ANALYST), createRecordValidator, validate, recordController.createRecord);
router.put('/:recordId', authorize(ROLES.ADMIN, ROLES.ANALYST), updateRecordValidator, validate, recordController.updateRecord);
router.delete('/:recordId', getRecordByIdValidator, validate, authorize(ROLES.ADMIN), recordController.deleteRecord);

module.exports = router;
