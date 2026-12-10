
function ExpenseForm({ onAddExpense }) {

  async function handleSubmit(e) {
    e.preventDefault();

    const form = e.target;

    const newExpense = {
      type: form.type.value,
      amount: Number(form.amount.value),
      category: form.category.value,
      date: form.date.value,
      description: form.description.value.trim()
    };

    // Validate amount
    if (newExpense.amount <= 0) {
      alert("Amount must be greater than zero.");
      return;
    }

    // Validate description
    if (!newExpense.description) {
      alert("Please enter a description.");
      return;
    }

    // Save transaction
    const success = await onAddExpense(newExpense);

    if (success) {
      alert("Transaction added successfully!");
      form.reset();
    }
  }

  return (
    <div className="expense-form">

      <h2>Add Transaction</h2>

      <form onSubmit={handleSubmit}>

        <label>Transaction Type</label>
        <select name="type" required>
          <option value="Expense">Expense</option>
          <option value="Income">Income</option>
        </select>

        <label>Amount</label>
        <input
          name="amount"
          type="number"
          placeholder="Enter amount"
          min="1"
          required
        />

        <label>Category</label>
        <select name="category" required>
          <option value="">Select Category</option>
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
          required
        />

        <label>Description</label>
        <input
          name="description"
          type="text"
          placeholder="Enter description"
          required
        />

        <button type="submit">
          Add Transaction
        </button>

      </form>

    </div>
  );
}

export default ExpenseForm;
