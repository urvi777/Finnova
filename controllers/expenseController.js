import Expense from '../models/Expense.js';

// Get all expenses for the authenticated user (latest first)
export const getExpenses = async (req, res) => {
  try {
    const expenses = await Expense.find({ user: req.user._id }).sort({
      date: -1,
      createdAt: -1,
    });
    res.json(expenses);
  } catch (error) {
    console.error('Error fetching expenses:', error);
    res.status(500).json({ message: 'Failed to fetch expenses' });
  }
};

// Create a new expense for the authenticated user
export const createExpense = async (req, res) => {
  try {
    const { category, amount, note, date } = req.body;

    if (!category || amount == null) {
      return res
        .status(400)
        .json({ message: 'Category and amount are required' });
    }

    const expense = await Expense.create({
      user: req.user._id,
      category,
      amount,
      note,
      date: date ? new Date(date) : undefined,
    });

    res.status(201).json(expense);
  } catch (error) {
    console.error('Error creating expense:', error);
    res.status(500).json({ message: 'Failed to create expense' });
  }
};

// Update an expense (only if it belongs to the authenticated user)
export const updateExpense = async (req, res) => {
  try {
    const { id } = req.params;
    const { category, amount, note, date } = req.body;

    const expense = await Expense.findOneAndUpdate(
      { _id: id, user: req.user._id },
      {
        ...(category !== undefined && { category }),
        ...(amount !== undefined && { amount }),
        ...(note !== undefined && { note }),
        ...(date !== undefined && { date: new Date(date) }),
      },
      { new: true }
    );

    if (!expense) {
      return res.status(404).json({ message: 'Expense not found' });
    }

    res.json(expense);
  } catch (error) {
    console.error('Error updating expense:', error);
    res.status(500).json({ message: 'Failed to update expense' });
  }
};

// Delete an expense (only if it belongs to the authenticated user)
export const deleteExpense = async (req, res) => {
  try {
    const { id } = req.params;
    const expense = await Expense.findOneAndDelete({
      _id: id,
      user: req.user._id,
    });

    if (!expense) {
      return res.status(404).json({ message: 'Expense not found' });
    }

    res.json({ message: 'Expense deleted successfully' });
  } catch (error) {
    console.error('Error deleting expense:', error);
    res.status(500).json({ message: 'Failed to delete expense' });
  }
};


