
function Summary({ expenses }) {

  const totalIncome = expenses
    .filter((expense) => expense.type === "Income")
    .reduce((total, expense) => total + Number(expense.amount), 0);

  const totalExpenses = expenses
    .filter((expense) => expense.type === "Expense")
    .reduce((total, expense) => total + Number(expense.amount), 0);

  const balance = totalIncome - totalExpenses;

  return (
    <div className="summary-container">

      <div className="summary-card">
        <h3>Total Income</h3>
        <h2>₹{totalIncome.toLocaleString("en-IN")}</h2>
      </div>

      <div className="summary-card">
        <h3>Total Expenses</h3>
        <h2>₹{totalExpenses.toLocaleString("en-IN")}</h2>
      </div>

      <div className="summary-card">
        <h3>Balance</h3>
        <h2>₹{balance.toLocaleString("en-IN")}</h2>
      </div>

    </div>
  );
}

export default Summary;
