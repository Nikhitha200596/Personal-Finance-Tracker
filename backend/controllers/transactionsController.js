const Transaction = require("../models/Transaction");
const mongoose = require("mongoose");

// ✅ Get all transactions
const getTransactions = async (req, res) => {
  try {
    const transactions = await Transaction.find({ userId: req.user.id }).sort({ date: -1 });
    res.json(transactions);
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};

// ✅ Add new transaction
const addTransaction = async (req, res) => {
  try {
    const { type, amount, currency, category, tags, note, date } = req.body;

    const transaction = new Transaction({
      userId: req.user.id,
      type,
      amount,
      currency,
      category: category || "Other",
      tags: tags || [],
      note,
      date: date || Date.now(),
    });

    const savedTransaction = await transaction.save();
    res.status(201).json(savedTransaction);
  } catch (err) {
    res.status(400).json({ message: "Invalid data", error: err.message });
  }
};

// ✅ Get monthly report
const getMonthlyReport = async (req, res) => {
  try {
    const month = parseInt(req.query.month) || new Date().getMonth() + 1;
    const year = parseInt(req.query.year) || new Date().getFullYear();

    const startDate = new Date(year, month - 1, 1);
    const endDate = new Date(year, month, 1);

    const categories = await Transaction.aggregate([
      {
        $match: {
          userId: new mongoose.Types.ObjectId(req.user.id),
          date: { $gte: startDate, $lt: endDate },
        },
      },
      { $group: { _id: "$category", total: { $sum: "$amount" } } },
    ]);

    res.json({ month, year, categories });
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};

// ✅ Get budget suggestions
const getBudgetSuggestions = async (req, res) => {
  try {
    const threeMonthsAgo = new Date();
    threeMonthsAgo.setMonth(threeMonthsAgo.getMonth() - 3);

    const totals = await Transaction.aggregate([
      {
        $match: {
          userId: new mongoose.Types.ObjectId(req.user.id),
          date: { $gte: threeMonthsAgo },
        },
      },
      { $group: { _id: "$category", total: { $sum: "$amount" } } },
      { $sort: { total: -1 } },
    ]);

    const suggestions = totals.map((t) => ({
      category: t._id,
      target: Math.round((t.total / 3) * 0.9),
    }));

    res.json({ suggestions });
  } catch (err) {
    res.status(500).json({ message: "Server Error", error: err.message });
  }
};

module.exports = {
  getTransactions,
  addTransaction,
  getMonthlyReport,
  getBudgetSuggestions,
};
