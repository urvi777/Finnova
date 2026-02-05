import mongoose from 'mongoose';

const BudgetSettingsSchema = new mongoose.Schema(
  {
    user: {
      type: mongoose.Schema.Types.ObjectId,
      ref: 'User',
      unique: true,
      required: true,
      index: true,
    },
    monthlySavingsGoal: {
      type: Number,
      default: null,
      min: 0,
    },
  },
  {
    timestamps: true,
  }
);

const BudgetSettings = mongoose.model('BudgetSettings', BudgetSettingsSchema);

export default BudgetSettings;

