// server/controllers/expenseController.js
const Expense = require("../models/Expense");

exports.getAllExpenses = async (req, res) => {
  const expenses = await Expense.findAll({ order: [["date", "DESC"]] });
  res.json(expenses);
};

exports.addExpense = async (req, res) => {
  const { description, amount, category, date } = req.body;
  const expense = await Expense.create({ description, amount, category, date });
  res.json(expense);
};

exports.deleteExpense = async (req, res) => {
  const { id } = req.params;
  await Expense.destroy({ where: { id } });
  res.json({ message: "Deleted" });
};
