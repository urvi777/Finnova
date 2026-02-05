import dotenv from 'dotenv';
dotenv.config();
import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import authRoutes from './routes/auth.js';
import protectedRoutes from './routes/protected.js';
import expenseRoutes from './routes/expenses.js';
import budgetRoutes from './routes/budget.js';

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: ['http://localhost:5173', 'http://localhost:3000'],
  credentials: true
}));
app.use(express.json());

// MongoDB Connection
mongoose.connect(process.env.MONGODB_URI)
.then(() => console.log('MongoDB connected...'))
.catch(err => console.error(err));

// Auth Routes
app.use('/api/auth', authRoutes);

// Protected Routes
app.use('/api/protected', protectedRoutes);

// Expense Routes
app.use('/api/expenses', expenseRoutes);

// Budget settings Routes
app.use('/api/budget', budgetRoutes);

// Basic Route
app.get('/', (req, res) => {
  res.send('API is running...');
});

app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
