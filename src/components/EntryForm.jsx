export default function EntryForm({ onAdd }) {
  const handleSubmit = (e) => {
    e.preventDefault();
    const form = e.target;
    const entry = {
      type: form.type.value,
      name: form.name.value.trim(),
      amount: parseFloat(form.amount.value),
      date: new Date().toISOString(),
    };
    if (!entry.name || isNaN(entry.amount) || entry.amount <= 0) {
      alert("Please enter valid name and amount");
      return;
    }
    onAdd(entry);
    form.reset();
  };

  return (
    <form onSubmit={handleSubmit} className="card">
      <select name="type" required>
        <option value="cash">Cash</option>
        <option value="ewallet">E-Wallet</option>
        <option value="stock">Stock</option>
        <option value="investment">Investment</option>
      </select>
      <input name="name" placeholder="Name (e.g. BCA, GoPay, AAPL)" required />
      <input
        name="amount"
        type="number"
        step="0.01"
        placeholder="Amount (Rp)"
        required
      />
      <button type="submit">Add Entry</button>
    </form>
  );
}
