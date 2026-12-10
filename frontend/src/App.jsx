
import { useState, useEffect } from "react";
import "./App.css";

import Navbar from "./components/Navbar";
import Sidebar from "./components/Sidebar";
import Summary from "./components/Summary";
import ExpenseForm from "./components/ExpenseForm";
import ExpenseList from "./components/ExpenseList";

import API from "./services/api";

function App() {
  const [expenses, setExpenses] = useState([]);
  const [editingExpense, setEditingExpense] = useState(null);

  // Fetch transactions
  useEffect(() => {
    fetchExpenses();
  }, []);

  async function fetchExpenses() {
    try {
      const response = await API.get("/expenses");
      setExpenses(response.data);
    } catch (error) {
      console.log("Error fetching transactions:", error);
    }
  }

  // Add transaction
  async function addExpense(newExpense) {
    try {
      const response = await API.post("/expenses", newExpense);

      setExpenses((previousExpenses) => [
        ...previousExpenses,
        response.data
      ]);

      return true;
    } catch (error) {
      console.log("Error adding transaction:", error);
      alert("Could not save transaction.");
      return false;
    }
  }

  // Delete transaction
  async function deleteExpense(id) {
    try {
      await API.delete(`/expenses/${id}`);

      setExpenses((previousExpenses) =>
        previousExpenses.filter((expense) => expense._id !== id)
      );

      alert("Transaction deleted successfully!");
    } catch (error) {
      console.log("Error deleting transaction:", error);
      alert("Could not delete transaction.");
    }
  }

  // Select transaction for editing
  function editExpense(expense) {
    setEditingExpense(expense);
  }

  // Update transaction in MongoDB
  async function updateExpense(updatedExpense) {
    try {
      const response = await API.put(
        `/expenses/${editingExpense._id}`,
        updatedExpense
      );

      setExpenses((previousExpenses) =>
        previousExpenses.map((expense) =>
          expense._id === editingExpense._id
            ? response.data
            : expense
        )
      );

      setEditingExpense(null);
      alert("Transaction updated successfully!");
    } catch (error) {
      console.log("Error updating transaction:", error);
      alert("Could not update transaction.");
    }
  }

  return (
    <div className="dashboard-layout">

      <Sidebar />

      <main className="main-area">

        <Navbar />

        <div className="dashboard-content" id="dashboard">

          <div className="welcome-section">
            <div>
              <p className="welcome-label">
                YOUR FINANCIAL OVERVIEW
              </p>

              <h1>Dashboard</h1>

              <p className="welcome-text">
                Welcome back! Here's your money overview.
              </p>
            </div>

            <div className="date-chip">
              📅 Personal Finance
            </div>
          </div>

          <Summary expenses={expenses} />

          <section id="add-transaction">

            {editingExpense ? (
              <div className="expense-form">
                <h2>Edit Transaction</h2>

                <form
                  onSubmit={(e) => {
                    e.preventDefault();

                    const updatedExpense = {
                      type: e.target.type.value,
                      amount: Number(e.target.amount.value),
                      category: e.target.category.value,
                      date: e.target.date.value,
                      description: e.target.description.value
                    };

                    updateExpense(updatedExpense);
                  }}
                >
                  <label>Transaction Type</label>
                  <select name="type" defaultValue={editingExpense.type}>
                    <option value="Expense">Expense</option>
                    <option value="Income">Income</option>
                  </select>

                  <label>Amount</label>
                  <input
                    name="amount"
                    type="number"
                    defaultValue={editingExpense.amount}
                    required
                  />

                  <label>Category</label>
                  <select
                    name="category"
                    defaultValue={editingExpense.category}
                    required
                  >
                    <option value="Food">Food</option>
                    <option value="Travel">Travel</option>
                    <option value="Shopping">Shopping</option>
                    <option value="Salary">Salary</option>
                    <option value="Other">Other</option>
                  </select>

                  <label>Date</label>
                  <input
                    name="date"
                    type="date"
                    defaultValue={editingExpense.date}
                    required
                  />

                  <label>Description</label>
                  <input
                    name="description"
                    type="text"
                    defaultValue={editingExpense.description}
                    required
                  />

                  <button type="submit">
                    Update Transaction
                  </button>

                  <button
                    type="button"
                    onClick={() => setEditingExpense(null)}
                  >
                    Cancel
                  </button>
                </form>
              </div>
            ) : (
              <ExpenseForm onAddExpense={addExpense} />
            )}

          </section>

          <section id="transactions">
            <ExpenseList
              expenses={expenses}
              onDeleteExpense={deleteExpense}
              onEditExpense={editExpense}
            />
          </section>

        </div>

      </main>

    </div>
  );
}

export default App;
