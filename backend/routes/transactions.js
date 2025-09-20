const express = require("express");
const router = express.Router();

const {
  getTransactions,
  addTransaction,
  getMonthlyReport,
  getBudgetSuggestions,
} = require("../controllers/transactionsController");

const authMiddleware = require("../middleware/authMiddleware");
const Transaction = require("../models/Transaction");

// Debug log (only temporarily)
console.log("DEBUG", {
  getTransactions: typeof getTransactions,
  addTransaction: typeof addTransaction,
  getMonthlyReport: typeof getMonthlyReport,
  getBudgetSuggestions: typeof getBudgetSuggestions,
});

// Get all transactions
router.get("/", authMiddleware, getTransactions);

// Add new transaction
router.post("/", authMiddleware, addTransaction);

// Delete transaction
router.delete("/:id", authMiddleware, async (req, res) => {
  try {
    const tx = await Transaction.findOneAndDelete({
      _id: req.params.id,
      userId: req.user.id,
    });

    if (!tx) return res.status(404).json({ message: "Transaction not found" });

    res.json({ message: "Deleted successfully" });
  } catch (err) {
    res.status(500).json({ message: "Server error", error: err.message });
  }
});

// Monthly report
router.get("/reports/monthly", authMiddleware, getMonthlyReport);

// Budget suggestions
router.get("/budget/suggestions", authMiddleware, getBudgetSuggestions);

module.exports = router;
