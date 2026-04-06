const FinancialRecord = require('../models/FinancialRecord.model');
const { buildRecordQuery } = require('./financialRecord.service');
const { RECORD_TYPES } = require('../constants/record');

const getDashboardSummary = async (filters = {}) => {
  const matchStage = buildRecordQuery(filters);

  const [totals, categoryBreakdown, recentTransactions, monthlyTrends] = await Promise.all([
    FinancialRecord.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: null,
          totalIncome: {
            $sum: {
              $cond: [{ $eq: ['$type', RECORD_TYPES.INCOME] }, '$amount', 0],
            },
          },
          totalExpenses: {
            $sum: {
              $cond: [{ $eq: ['$type', RECORD_TYPES.EXPENSE] }, '$amount', 0],
            },
          },
        },
      },
      {
        $project: {
          _id: 0,
          totalIncome: 1,
          totalExpenses: 1,
          netBalance: { $subtract: ['$totalIncome', '$totalExpenses'] },
        },
      },
    ]),
    FinancialRecord.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: '$category',
          totalAmount: { $sum: '$amount' },
          count: { $sum: 1 },
        },
      },
      { $sort: { totalAmount: -1 } },
      {
        $project: {
          _id: 0,
          category: '$_id',
          totalAmount: 1,
          count: 1,
        },
      },
    ]),
    FinancialRecord.find(matchStage).populate('createdBy', 'name email role').sort({ date: -1, createdAt: -1 }).limit(5),
    FinancialRecord.aggregate([
      { $match: matchStage },
      {
        $group: {
          _id: {
            year: { $year: '$date' },
            month: { $month: '$date' },
            type: '$type',
          },
          totalAmount: { $sum: '$amount' },
        },
      },
      {
        $group: {
          _id: {
            year: '$_id.year',
            month: '$_id.month',
          },
          totals: {
            $push: {
              type: '$_id.type',
              totalAmount: '$totalAmount',
            },
          },
        },
      },
      { $sort: { '_id.year': 1, '_id.month': 1 } },
      {
        $project: {
          _id: 0,
          year: '$_id.year',
          month: '$_id.month',
          totals: 1,
        },
      },
    ]),
  ]);

  return {
    totals: totals[0] || {
      totalIncome: 0,
      totalExpenses: 0,
      netBalance: 0,
    },
    categoryBreakdown,
    recentTransactions,
    monthlyTrends,
  };
};

module.exports = {
  getDashboardSummary,
};
