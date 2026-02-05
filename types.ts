export type ScreenName = 'SPLASH' | 'ONBOARDING' | 'AUTH' | 'MAIN';
export type TabName = 'HOME' | 'FUNDS' | 'BUDGET' | 'INSIGHTS' | 'PROFILE';

export interface Fund {
  id: string;
  name: string;
  category: 'Equity' | 'Debt' | 'Hybrid';
  risk: 'High' | 'Moderate' | 'Low';
  returns: {
    year1: number;
    year3: number;
    year5: number;
  };
  expenseRatio: number;
  nav: number;
  minInvestment: number;
  description: string;
}

export interface BudgetCategory {
  id: string;
  name: string;
  budgeted: number;
  spent: number;
  color: string;
  icon: string;
}

export interface UserProfile {
  name: string;
  email: string;
  avatar: string;
  totalInvested: number;
  currentValue: number;
  monthlySavingsGoal: number;
}

export interface Transaction {
  id: string;
  title: string;
  amount: number;
  date: string;
  type: 'expense' | 'income' | 'investment';
  category?: string;
}
