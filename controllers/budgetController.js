import BudgetSettings from '../models/BudgetSettings.js';

// Get budget settings for the authenticated user
export const getBudgetSettings = async (req, res) => {
  try {
    const settings = await BudgetSettings.findOne({ user: req.user._id });
    res.json(settings || { monthlySavingsGoal: null });
  } catch (error) {
    console.error('Error fetching budget settings:', error);
    res.status(500).json({ message: 'Failed to fetch budget settings' });
  }
};

// Upsert monthly savings goal for the authenticated user
export const upsertBudgetSettings = async (req, res) => {
  try {
    const { monthlySavingsGoal } = req.body;

    const parsedGoal =
      monthlySavingsGoal === null || monthlySavingsGoal === ''
        ? null
        : Number(monthlySavingsGoal);

    if (parsedGoal !== null && (Number.isNaN(parsedGoal) || parsedGoal < 0)) {
      return res
        .status(400)
        .json({ message: 'Monthly savings goal must be a positive number' });
    }

    const settings = await BudgetSettings.findOneAndUpdate(
      { user: req.user._id },
      { user: req.user._id, monthlySavingsGoal: parsedGoal },
      { new: true, upsert: true }
    );

    res.json(settings);
  } catch (error) {
    console.error('Error updating budget settings:', error);
    res.status(500).json({ message: 'Failed to update budget settings' });
  }
};

// Clear the monthly savings goal
export const clearBudgetGoal = async (req, res) => {
  try {
    const settings = await BudgetSettings.findOneAndUpdate(
      { user: req.user._id },
      { monthlySavingsGoal: null },
      { new: true }
    );

    res.json(settings || { monthlySavingsGoal: null });
  } catch (error) {
    console.error('Error clearing budget goal:', error);
    res.status(500).json({ message: 'Failed to clear budget goal' });
  }
};

