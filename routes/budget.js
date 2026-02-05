import express from 'express';
import {
  getBudgetSettings,
  upsertBudgetSettings,
  clearBudgetGoal,
} from '../controllers/budgetController.js';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

// All budget settings routes are per-user and protected
router.get('/', protect, getBudgetSettings);
router.put('/', protect, upsertBudgetSettings);
router.delete('/goal', protect, clearBudgetGoal);

export default router;

