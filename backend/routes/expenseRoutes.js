
const express = require("express");
const router = express.Router();

const Expense = require("../models/Expense");

// GET: Fetch all transactions
router.get("/", async (req, res) => {
  try {
    const expenses = await Expense.find().sort({ createdAt: -1 });

    res.status(200).json(expenses);

  } catch (error) {
    res.status(500).json({
      message: "Failed to fetch transactions",
      error: error.message
    });
  }
});

// POST: Add a transaction
router.post("/", async (req, res) => {
  try {
    const newExpense = new Expense(req.body);

    const savedExpense = await newExpense.save();

    res.status(201).json(savedExpense);

  } catch (error) {
    res.status(400).json({
      message: "Failed to add transaction",
      error: error.message
    });
  }
});

// PUT: Update a transaction
router.put("/:id", async (req, res) => {
  try {
    const updatedExpense = await Expense.findByIdAndUpdate(
      req.params.id,
      req.body,
      {
        new: true,
        runValidators: true
      }
    );

    if (!updatedExpense) {
      return res.status(404).json({
        message: "Transaction not found"
      });
    }

    res.status(200).json(updatedExpense);

  } catch (error) {
    res.status(400).json({
      message: "Failed to update transaction",
      error: error.message
    });
  }
});

// DELETE: Remove a transaction
router.delete("/:id", async (req, res) => {
  try {
    const deletedExpense = await Expense.findByIdAndDelete(
      req.params.id
    );

    if (!deletedExpense) {
      return res.status(404).json({
        message: "Transaction not found"
      });
    }

    res.status(200).json({
      message: "Transaction deleted successfully"
    });

  } catch (error) {
    res.status(400).json({
      message: "Failed to delete transaction",
      error: error.message
    });
  }
});

module.exports = router;
