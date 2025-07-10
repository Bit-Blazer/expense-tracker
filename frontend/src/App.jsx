import { useState, useEffect } from "react";

function App() {
  const [form, setForm] = useState({
    description: "",
    amount: "",
    category: "",
    date: "",
  });

  const [expenses, setExpenses] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/expenses")
      .then((res) => res.json())
      .then((data) => setExpenses(data))
      .catch((err) => console.error("Failed to fetch expenses:", err));
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      const res = await fetch("http://localhost:/ap5000i/expenses", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...form,
          amount: parseFloat(form.amount), 
        }),
      });
      const newExpense = await res.json();
      setExpenses([newExpense, ...expenses]);
      setForm({ description: "", amount: "", category: "", date: "" });
    } catch (error) {
      console.error("Error adding expense:", error);
    }
  };

  const handleDelete = async (id) => {
    try {
      await fetch(`http://localhost:5000/api/expenses/${id}`, {
        method: "DELETE",
      });
      setExpenses(expenses.filter((e) => e.id !== id));
    } catch (error) {
      console.error("Error deleting expense:", error);
    }
  };

  return (
    <div className="min-h-screen bg-gray-100 py-10 px-4">
      <div className="max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-6 text-blue-700">
          💸 Expense Tracker ertyuiojhgb
        </h1>

        <form
          onSubmit={handleSubmit}
          className="bg-white p-6 rounded-2xl shadow-md space-y-4"
        >
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <input
              name="description"
              value={form.description}
              onChange={handleChange}
              placeholder="Description"
              required
              className="p-3 border rounded-lg focus:outline-blue-400"
            />
            <input
              type="number"
              name="amount"
              value={form.amount}
              onChange={handleChange}
              placeholder="Amount"
              required
              className="p-3 border rounded-lg focus:outline-blue-400"
            />
            <input
              name="category"
              value={form.category}
              onChange={handleChange}
              placeholder="Category"
              required
              className="p-3 border rounded-lg focus:outline-blue-400"
            />
            <input
              type="date"
              name="date"
              value={form.date}
              onChange={handleChange}
              required
              className="p-3 border rounded-lg focus:outline-blue-400"
            />
          </div>
          <button className="w-full bg-blue-600 text-white py-3 rounded-lg hover:bg-blue-700 transition">
            ➕ Add Expense
          </button>
        </form>

        <div className="mt-10 space-y-4">
          {expenses.length === 0 && (
            <p className="text-center text-gray-500">No expenses yet.</p>
          )}
          {expenses.map((e) => (
            <div
              key={e.id}
              className="bg-white rounded-xl shadow-md p-4 flex justify-between items-center"
            >
              <div>
                <p className="text-lg font-semibold text-gray-800">
                  {e.description}
                </p>
                <p className="text-sm text-gray-500">
                  {e.category} | ${e.amount.toFixed(2)} | {e.date}
                </p>
              </div>
              <button
                onClick={() => handleDelete(e.id)}
                className="text-sm text-red-500 hover:underline"
              >
                Delete
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default App;
