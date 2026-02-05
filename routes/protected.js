import express from 'express';
import { protect } from '../middleware/authMiddleware.js';

const router = express.Router();

router.get('/', protect, (req, res) => {
  res.json({ message: `Welcome ${req.user.username}, you have access to protected data!` });
});

export default router;