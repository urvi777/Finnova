import { BudgetCategory, Fund, Transaction, UserProfile } from "./types";

export const MOCK_USER: UserProfile = {
  name: "Samarth Dadhaniya",
  email: "samarth@gmail.com",
  avatar: "https://picsum.photos/200",
  totalInvested: 45000,
  currentValue: 52340,
  monthlySavingsGoal: 2000,
};

export const MOCK_FUNDS: Fund[] = [
  {
    id: "1",
    name: "Bluechip Growth Direct Plan",
    category: "Equity",
    risk: "High",
    returns: { year1: 15.4, year3: 18.2, year5: 14.5 },
    expenseRatio: 0.85,
    nav: 142.50,
    minInvestment: 500,
    description: "Invests primarily in large-cap companies with a track record of growth."
  },
  {
    id: "2",
    name: "Secure Debt Fund",
    category: "Debt",
    risk: "Low",
    returns: { year1: 6.8, year3: 7.2, year5: 7.5 },
    expenseRatio: 0.45,
    nav: 45.20,
    minInvestment: 1000,
    description: "Focuses on high-quality debt instruments for stable returns."
  },
  {
    id: "3",
    name: "Balanced Hybrid Advantage",
    category: "Hybrid",
    risk: "Moderate",
    returns: { year1: 12.1, year3: 13.5, year5: 11.8 },
    expenseRatio: 0.90,
    nav: 88.90,
    minInvestment: 500,
    description: "A mix of equity and debt to balance risk and growth."
  },
  {
    id: "4",
    name: "Midcap Emerging Stars",
    category: "Equity",
    risk: "High",
    returns: { year1: 22.5, year3: 20.1, year5: 18.2 },
    expenseRatio: 1.10,
    nav: 210.45,
    minInvestment: 500,
    description: "High growth potential through investments in mid-sized companies."
  },
  {
    id: "5",
    name: "Liquid Cash Saver",
    category: "Debt",
    risk: "Low",
    returns: { year1: 5.2, year3: 5.5, year5: 5.8 },
    expenseRatio: 0.20,
    nav: 1021.00,
    minInvestment: 5000,
    description: "Park your idle cash with better returns than a savings account."
  }
];

export const MOCK_BUDGETS: BudgetCategory[] = [
  { id: "1", name: "Food & Dining", budgeted: 600, spent: 450, color: "#ef4444", icon: "Utensils" },
  { id: "2", name: "Rent & Utilities", budgeted: 1200, spent: 1200, color: "#3b82f6", icon: "Home" },
  { id: "3", name: "Transportation", budgeted: 300, spent: 120, color: "#f59e0b", icon: "Car" },
  { id: "4", name: "Shopping", budgeted: 400, spent: 480, color: "#8b5cf6", icon: "ShoppingBag" },
  { id: "5", name: "Entertainment", budgeted: 200, spent: 50, color: "#10b981", icon: "Film" },
];

export const MOCK_TRANSACTIONS: Transaction[] = [
  { id: "1", title: "Grocery Store", amount: 125, date: "Today", type: "expense", category: "Food & Dining" },
  { id: "2", title: "Uber Ride", amount: 24, date: "Yesterday", type: "expense", category: "Transportation" },
  { id: "3", title: "SIP Installment", amount: 500, date: "2 days ago", type: "investment" },
  { id: "4", title: "Freelance Payment", amount: 1500, date: "3 days ago", type: "income" },
];

export const ONBOARDING_DATA = [
  {
    title: "Discover Mutual Funds",
    description: "Explore top-rated funds tailored to your financial goals.",
    image: "https://picsum.photos/id/1/600/600"
  },
  {
    title: "Smart Budgeting",
    description: "Track every penny and stay on top of your monthly expenses.",
    image: "https://picsum.photos/id/20/600/600"
  },
  {
    title: "Grow Your Wealth",
    description: "Visual insights to help you make better investment decisions.",
    image: "https://picsum.photos/id/119/600/600"
  }
];
