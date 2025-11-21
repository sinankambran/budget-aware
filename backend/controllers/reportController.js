

const Budget = require('../models/Budget');
const Expense = require('../models/Expense');

exports.monthlyReport = async (req, res) => {
  const { month } = req.query;

  try {
    if (!month) {
      return res.status(400).json({ message: 'Month parameter required (YYYY-MM)' });
    }

    const budgets = await Budget.find({ user: req.user._id, month }).populate('category');

    const start = new Date(month + '-01');
    const end = new Date(start.getFullYear(), start.getMonth() + 1, 1);

    const spentData = await Expense.aggregate([
      { $match: { user: req.user._id, date: { $gte: start, $lt: end } } },
      { $group: { _id: '$category', total: { $sum: '$amount' } } }
    ]);

    const spentMap = spentData.reduce((acc, cur) => {
      acc[cur._id.toString()] = cur.total;
      return acc;
    }, {});

    const report = budgets.map(b => ({
      categoryId: b.category._id,
      categoryName: b.category.name,
      categoryColor: b.category.color,
      budget: b.limit,
      spent: spentMap[b.category._id.toString()] || 0,
      remaining: b.limit - (spentMap[b.category._id.toString()] || 0),
      percentage: Math.round(((spentMap[b.category._id.toString()] || 0) / b.limit) * 100)
    }));

    res.json({ success: true, data: report });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};