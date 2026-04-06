const { StatusCodes } = require('http-status-codes');
const FinancialRecord = require('../models/FinancialRecord.model');
const ApiError = require('../utils/ApiError');
const { getPagination } = require('../utils/pagination');

const buildRecordQuery = (filters = {}) => {
  const query = { isDeleted: false };

  if (filters.type) {
    query.type = filters.type;
  }

  if (filters.category) {
    query.category = filters.category;
  }

  if (filters.startDate || filters.endDate) {
    query.date = {};
    if (filters.startDate) {
      query.date.$gte = new Date(filters.startDate);
    }
    if (filters.endDate) {
      query.date.$lte = new Date(filters.endDate);
    }
  }

  if (filters.search) {
    query.$or = [
      { category: { $regex: filters.search, $options: 'i' } },
      { notes: { $regex: filters.search, $options: 'i' } },
    ];
  }

  return query;
};

const createRecord = async (payload, userId) =>
  FinancialRecord.create({
    ...payload,
    createdBy: userId,
  });

const updateRecord = async (recordId, payload, userId) => {
  const record = await FinancialRecord.findOne({ _id: recordId, isDeleted: false });
  if (!record) {
    throw new ApiError(StatusCodes.NOT_FOUND, 'Financial record not found');
  }

  Object.assign(record, payload, { updatedBy: userId });
  await record.save();
  return record;
};

const deleteRecord = async (recordId, userId) => {
  const record = await FinancialRecord.findOne({ _id: recordId, isDeleted: false });
  if (!record) {
    throw new ApiError(StatusCodes.NOT_FOUND, 'Financial record not found');
  }

  record.isDeleted = true;
  record.deletedAt = new Date();
  record.updatedBy = userId;
  await record.save();

  return record;
};

const getRecordById = async (recordId) => {
  const record = await FinancialRecord.findOne({ _id: recordId, isDeleted: false }).populate(
    'createdBy updatedBy',
    'name email role'
  );

  if (!record) {
    throw new ApiError(StatusCodes.NOT_FOUND, 'Financial record not found');
  }

  return record;
};

const getRecords = async (filters) => {
  const { page, limit, skip } = getPagination(filters.page, filters.limit);
  const query = buildRecordQuery(filters);

  const [items, total] = await Promise.all([
    FinancialRecord.find(query)
      .populate('createdBy updatedBy', 'name email role')
      .sort({ date: -1, createdAt: -1 })
      .skip(skip)
      .limit(limit),
    FinancialRecord.countDocuments(query),
  ]);

  return {
    items,
    pagination: {
      page,
      limit,
      total,
      totalPages: Math.ceil(total / limit) || 1,
    },
  };
};

module.exports = {
  createRecord,
  updateRecord,
  deleteRecord,
  getRecordById,
  getRecords,
  buildRecordQuery,
};
