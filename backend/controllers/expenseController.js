


const Expense = require('../models/Expense');
const Budget = require('../models/Budget');

const monthKey = (d) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, '0')}`;

exports.addExpense = async (req, res) => {
  const { categoryId, amount, date, description } = req.body;

  try {
    if (!categoryId || !amount || !date) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const expenseDate = new Date(date);
    const expense = await Expense.create({
      user: req.user._id,
      category: categoryId,
      amount,
      date: expenseDate,
      description
    });

    // Check budget
    const mk = monthKey(expenseDate);
    const start = new Date(mk + '-01');
    const end = new Date(start.getFullYear(), start.getMonth() + 1, 1);

    const spentAgg = await Expense.aggregate([
      { $match: { user: req.user._id, category: categoryId, date: { $gte: start, $lt: end } } },
      { $group: { _id: '$category', total: { $sum: '$amount' } } }
    ]);

    const spent = (spentAgg[0] && spentAgg[0].total) || 0;
    const budget = await Budget.findOne({ user: req.user._id, category: categoryId, month: mk });
    const withinBudget = budget ? spent <= budget.limit : true;

    res.status(201).json({
      success: true,
      data: {
        expense,
        withinBudget,
        spent,
        budgetLimit: budget ? budget.limit : null
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ user: req.user._id })
      .populate('category')
      .sort({ date: -1 });

   res.json(expenses);
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteExpense = async (req, res) => {
  try {
    const expense = await Expense.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!expense) {
      return res.status(404).json({ message: 'Expense not found' });
    }

    res.json({ success: true, message: 'Expense deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};