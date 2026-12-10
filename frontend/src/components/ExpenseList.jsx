
import { useState } from "react";

function ExpenseList({ expenses, onDeleteExpense, onEditExpense }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("All");

  const filteredExpenses = expenses.filter((expense) => {
    const matchesSearch =
      expense.description.toLowerCase().includes(search.toLowerCase()) ||
      expense.category.toLowerCase().includes(search.toLowerCase());

    const matchesFilter =
      filter === "All" || expense.type === filter;

    return matchesSearch && matchesFilter;
  });

  return (
    <div className="expense-list">

      <h2>Transaction History</h2>

      {/* Search and Filter */}
      <div className="transaction-controls">

        <input
          type="text"
          placeholder="Search category or description..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />

        <select
          value={filter}
          onChange={(e) => setFilter(e.target.value)}
        >
          <option value="All">All Transactions</option>
          <option value="Income">Income</option>
          <option value="Expense">Expense</option>
        </select>

      </div>

      <table>
        <thead>
          <tr>
            <th>Type</th>
            <th>Category</th>
            <th>Amount</th>
            <th>Date</th>
            <th>Description</th>
            <th>Action</th>
          </tr>
        </thead>

        <tbody>
          {filteredExpenses.map((expense) => (
            <tr key={expense._id}>
              <td>{expense.type}</td>
              <td>{expense.category}</td>
              <td>₹{expense.amount}</td>
              <td>{expense.date}</td>
              <td>{expense.description}</td>

              <td>
                <button
                  type="button"
                  onClick={() => onEditExpense(expense)}
                >
                  Edit
                </button>

                <button
                  type="button"
                  onClick={() => onDeleteExpense(expense._id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      {filteredExpenses.length === 0 && (
        <p>No matching transactions found.</p>
      )}

    </div>
  );
}

export default ExpenseList;
