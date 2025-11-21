


const Budget = require('../models/Budget');

exports.setBudget = async (req, res) => {
  const { categoryId, month, limit } = req.body;

  try {
    if (!categoryId || !month || limit === undefined) {
      return res.status(400).json({ message: 'Missing required fields' });
    }

    const budget = await Budget.findOneAndUpdate(
      { user: req.user._id, category: categoryId, month },
      { limit },
      { upsert: true, new: true, runValidators: true }
    ).populate('category');

    res.json({ success: true, data: budget });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.getBudgetsForMonth = async (req, res) => {
  const { month } = req.query;

  try {
    if (!month) {
      return res.status(400).json({ message: 'Month parameter required (YYYY-MM)' });
    }

    const budgets = await Budget.find({ user: req.user._id, month }).populate('category');

    res.json({ success: true, data: budgets });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};

exports.deleteBudget = async (req, res) => {
  try {
    const budget = await Budget.findOneAndDelete({
      _id: req.params.id,
      user: req.user._id
    });

    if (!budget) {
      return res.status(404).json({ message: 'Budget not found' });
    }

    res.json({ success: true, message: 'Budget deleted' });
  } catch (err) {
    res.status(500).json({ success: false, message: err.message });
  }
};