const express = require('express');
const router = express.Router();
const { v4: uuidv4 } = require('uuid');

let expenses = [];

// GET all expenses
router.get('/', (req, res) => {
    res.json(expenses);
});

// POST create expense
router.post('/', (req, res) => {
    const { title, amount, category, date } = req.body;

    if (!title || !amount) {
        return res.status(400).json({ message: 'Title and amount are required' });
    }

    const newExpense = {
        id: uuidv4(),
        title,
        amount,
        category: category || 'General',
        date: date || new Date().toISOString()
    };

    expenses.push(newExpense);
    res.status(201).json(newExpense);
});

// PUT update expense
router.put('/:id', (req, res) => {
    const expense = expenses.find(e => e.id === req.params.id);

    if (!expense) {
        return res.status(404).json({ message: 'Expense not found' });
    }

    expense.title = req.body.title || expense.title;
    expense.amount = req.body.amount || expense.amount;
    expense.category = req.body.category || expense.category;
    expense.date = req.body.date || expense.date;

    res.json(expense);
});

// DELETE expense
router.delete('/:id', (req, res) => {
    expenses = expenses.filter(e => e.id !== req.params.id);
    res.json({ message: 'Expense deleted' });
});

module.exports = router;
