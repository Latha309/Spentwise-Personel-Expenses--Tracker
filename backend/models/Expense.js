

const mongoose = require("mongoose");

const expenseSchema = new mongoose.Schema(
  {
    type: {
      type: String,
      required: [true, "Transaction type is required"],
      enum: {
        values: ["Income", "Expense"],
        message: "Type must be Income or Expense"
      }
    },

    amount: {
      type: Number,
      required: [true, "Amount is required"],
      min: [1, "Amount must be greater than zero"]
    },

    category: {
      type: String,
      required: [true, "Category is required"],
      trim: true
    },

    date: {
      type: String,
      required: [true, "Date is required"]
    },

    description: {
      type: String,
      required: [true, "Description is required"],
      trim: true
    }
  },
  {
    timestamps: true
  }
);

const Expense = mongoose.model("Expense", expenseSchema);

module.exports = Expense;
