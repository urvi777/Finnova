import React, { useContext, useEffect, useMemo, useState } from 'react';
import {
  Plus,
  Utensils,
  Home,
  Car,
  ShoppingBag,
  Film,
  AlertCircle,
} from 'lucide-react';
import { Card, Button, Input, Badge } from '../components/ui';
import { MOCK_BUDGETS } from '../constants';
import { AppContext } from '../context/AppContext';

const icons: Record<string, React.ReactNode> = {
  Utensils: <Utensils size={18} />,
  Home: <Home size={18} />,
  Car: <Car size={18} />,
  ShoppingBag: <ShoppingBag size={18} />,
  Film: <Film size={18} />,
};

type Expense = {
  _id: string;
  category: string;
  amount: number;
  note?: string;
  date?: string;
  createdAt?: string;
};

export const Budget: React.FC = () => {
  const { token } = useContext(AppContext);
  const [isModalOpen, setIsModalOpen] = useState(false);
  const [category, setCategory] = useState('');
  const [customCategory, setCustomCategory] = useState('');
  const [amount, setAmount] = useState('');
  const [note, setNote] = useState('');
  const [date, setDate] = useState<string>('');
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [loading, setLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);

  const totalBudget = MOCK_BUDGETS.reduce(
    (acc, curr) => acc + curr.budgeted,
    0
  );
  const totalSpent = useMemo(
    () => expenses.reduce((acc, curr) => acc + curr.amount, 0),
    [expenses]
  );
  const percentSpent = (totalSpent / totalBudget) * 100;

  const formatINR = (value: number) =>
    new Intl.NumberFormat('en-IN', {
      style: 'currency',
      currency: 'INR',
      maximumFractionDigits: 0,
    }).format(value);

  const budgetCategories = useMemo(
    () => Array.from(new Set(MOCK_BUDGETS.map((b) => b.name))),
    []
  );

  const allCategories = useMemo(
    () =>
      Array.from(
        new Set([...budgetCategories, ...expenses.map((e) => e.category)])
      ),
    [budgetCategories, expenses]
  );

  const resetForm = () => {
    setCategory('');
    setCustomCategory('');
    setAmount('');
    setNote('');
    setDate('');
    setEditingId(null);
    setError(null);
  };

  const openCreateModal = () => {
    resetForm();
    setIsModalOpen(true);
  };

  const openEditModal = (expense: Expense) => {
    setEditingId(expense._id);
    setCategory(allCategories.includes(expense.category) ? expense.category : '');
    setCustomCategory(
      allCategories.includes(expense.category) ? '' : expense.category
    );
    setAmount(expense.amount.toString());
    setNote(expense.note || '');
    setDate(expense.date ? expense.date.slice(0, 10) : '');
    setIsModalOpen(true);
  };

  const [monthlyGoal, setMonthlyGoal] = useState<number | null>(null);
  const [goalInput, setGoalInput] = useState('');
  const [savingGoal, setSavingGoal] = useState(false);

  // Fetch expenses & budget settings on mount
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        const headers: HeadersInit = {
          'Content-Type': 'application/json',
        };
        if (token) {
          headers.Authorization = `Bearer ${token}`;
        }

        const [expensesRes, budgetRes] = await Promise.all([
          fetch('/api/expenses', { headers }),
          fetch('/api/budget', { headers }),
        ]);

        if (!expensesRes.ok) {
          throw new Error('Failed to load expenses');
        }
        const expensesData: Expense[] = await expensesRes.json();
        setExpenses(expensesData);

        if (budgetRes.ok) {
          const budgetData = await budgetRes.json();
          if (budgetData && typeof budgetData.monthlySavingsGoal === 'number') {
            setMonthlyGoal(budgetData.monthlySavingsGoal);
            setGoalInput(String(Math.round(budgetData.monthlySavingsGoal)));
          }
        }
      } catch (err) {
        console.error(err);
        setError('Unable to load expenses right now.');
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [token]);

  const handleSaveExpense = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);

    const numericAmount = Number(amount);
    if (!numericAmount || numericAmount <= 0) {
      setError('Please enter a valid amount.');
      return;
    }

    const finalCategory = customCategory.trim() || category.trim();
    if (!finalCategory) {
      setError('Please select or enter a category.');
      return;
    }

    const payload = {
      category: finalCategory,
      amount: numericAmount,
      note: note.trim() || undefined,
      date: date || undefined,
    };

    try {
      setSaving(true);
      const headers: HeadersInit = {
        'Content-Type': 'application/json',
      };
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }

      const res = await fetch(
        editingId ? `/api/expenses/${editingId}` : '/api/expenses',
        {
          method: editingId ? 'PUT' : 'POST',
          headers,
          body: JSON.stringify(payload),
        }
      );

      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || 'Failed to save expense');
      }

      const saved: Expense = await res.json();

      setExpenses((prev) =>
        editingId
          ? prev.map((e) => (e._id === saved._id ? saved : e))
          : [saved, ...prev]
      );

      setIsModalOpen(false);
      resetForm();
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Something went wrong while saving.');
    } finally {
      setSaving(false);
    }
  };

  const handleDeleteExpense = async (id: string) => {
    if (!confirm('Delete this expense?')) return;

    try {
      const headers: HeadersInit = {};
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
      const res = await fetch(`/api/expenses/${id}`, {
        method: 'DELETE',
        headers,
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || 'Failed to delete expense');
      }
      setExpenses((prev) => prev.filter((e) => e._id !== id));
    } catch (err) {
      console.error(err);
      alert('Could not delete expense. Please try again.');
    }
  };

  const handleSaveGoal = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    const numericGoal = goalInput.trim() === '' ? null : Number(goalInput);
    if (numericGoal !== null && (Number.isNaN(numericGoal) || numericGoal < 0)) {
      setError('Please enter a valid monthly goal.');
      return;
    }

    try {
      setSavingGoal(true);
      const headers: HeadersInit = {
        'Content-Type': 'application/json',
      };
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
      const res = await fetch('/api/budget', {
        method: 'PUT',
        headers,
        body: JSON.stringify({ monthlySavingsGoal: numericGoal }),
      });
      if (!res.ok) {
        const errData = await res.json().catch(() => ({}));
        throw new Error(errData.message || 'Failed to save goal');
      }
      const updated = await res.json();
      setMonthlyGoal(
        typeof updated.monthlySavingsGoal === 'number'
          ? updated.monthlySavingsGoal
          : null
      );
    } catch (err: any) {
      console.error(err);
      setError(err.message || 'Something went wrong while saving goal.');
    } finally {
      setSavingGoal(false);
    }
  };

  const handleClearGoal = async () => {
    try {
      const headers: HeadersInit = {};
      if (token) {
        headers.Authorization = `Bearer ${token}`;
      }
      const res = await fetch('/api/budget/goal', {
        method: 'DELETE',
        headers,
      });
      if (res.ok) {
        setMonthlyGoal(null);
        setGoalInput('');
      }
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div className="pb-24 pt-4 px-4 space-y-6 animate-[fade-in_0.5s_ease-out]">
      <div className="flex justify-between items-center">
        <h1 className="text-2xl font-bold text-gray-900 dark:text-white">
          Monthly Budget
        </h1>
        <Button
          variant="outline"
          className="py-2 px-3 text-sm flex items-center gap-1"
          onClick={openCreateModal}
        >
          <Plus size={16} /> Add Expense
        </Button>
      </div>

      {/* Overview Card */}
      <div className="bg-gray-900 dark:bg-gray-800 rounded-2xl p-6 text-white shadow-lg">
        <div className="flex justify-between items-end mb-4">
          <div>
            <p className="text-gray-400 text-sm mb-1">Total Spent</p>
            <h2 className="text-3xl font-bold">
              {formatINR(totalSpent)}{' '}
              <span className="text-lg text-gray-500 font-normal">
                / {formatINR(totalBudget)}
              </span>
            </h2>
          </div>
          <div className="text-right">
            <p className="text-sm font-medium text-gray-300">
              {formatINR(Math.round(totalBudget - totalSpent))} left
            </p>
            {monthlyGoal !== null && (
              <p className="text-xs text-emerald-300 mt-1">
                Monthly goal: {formatINR(monthlyGoal)}
              </p>
            )}
          </div>
        </div>

        <div className="w-full bg-gray-700 rounded-full h-3 mb-2">
          <div
            className={`h-3 rounded-full transition-all duration-1000 ${
              percentSpent > 90 ? 'bg-red-500' : 'bg-primary-500'
            }`}
            style={{ width: `${Math.min(percentSpent, 100)}%` }}
          ></div>
        </div>
        {percentSpent > 85 && (
          <div className="flex items-center gap-2 text-red-300 text-sm mt-2">
            <AlertCircle size={16} />
            <span>You're nearing your monthly limit!</span>
          </div>
        )}
      </div>

      {/* Categories */}
      <div className="space-y-4">
        <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
          Categories
        </h3>
        {allCategories.map((name) => {
          const base = MOCK_BUDGETS.find((b) => b.name === name);
          const spent = expenses
            .filter((e) => e.category === name)
            .reduce((acc, e) => acc + e.amount, 0);
          const budgeted = base?.budgeted ?? 0;
          const pct = budgeted ? (spent / budgeted) * 100 : 0;
          const isOver = budgeted > 0 && spent > budgeted;
          const color = base?.color ?? '#6b7280';

          return (
            <Card key={name} className="py-3">
              <div className="flex items-center gap-4 mb-3">
                <div
                  className="w-10 h-10 rounded-full flex items-center justify-center text-white"
                  style={{ backgroundColor: color }}
                >
                  {base ? icons[base.icon] : null}
                </div>
                <div className="flex-1">
                  <div className="flex justify-between mb-1">
                    <h4 className="font-semibold text-gray-900 dark:text-white">
                      {name}
                    </h4>
                    <span
                      className={`text-sm font-medium ${
                        isOver
                          ? 'text-red-500'
                          : 'text-gray-600 dark:text-gray-400'
                      }`}
                    >
                      {formatINR(spent)}
                      {budgeted > 0 && (
                        <>
                          {' '}
                          / {formatINR(budgeted)}
                        </>
                      )}
                    </span>
                  </div>
                  <div className="w-full bg-gray-100 dark:bg-gray-700 rounded-full h-2">
                    <div
                      className="h-2 rounded-full transition-all duration-1000"
                      style={{
                        width: `${Math.min(pct, 100)}%`,
                        backgroundColor: isOver ? '#ef4444' : color,
                      }}
                    ></div>
                  </div>
                </div>
              </div>
            </Card>
          );
        })}
      </div>

      {/* Expenses list */}
      <div className="space-y-3">
        <div className="flex items-center justify-between">
          <h3 className="font-semibold text-lg text-gray-900 dark:text-white">
            Expenses
          </h3>
          {loading && (
            <span className="text-xs text-gray-500 dark:text-gray-400">
              Loading…
            </span>
          )}
        </div>

        {error && (
          <div className="text-sm text-red-500 bg-red-50 dark:bg-red-900/20 border border-red-200 dark:border-red-800 rounded-xl px-3 py-2">
            {error}
          </div>
        )}

        {expenses.length === 0 && !loading && !error && (
          <p className="text-sm text-gray-500 dark:text-gray-400">
            No expenses added yet. Click <strong>Add Expense</strong> to get
            started.
          </p>
        )}

        <div className="space-y-3">
          {expenses.map((exp) => (
            <Card key={exp._id} className="flex items-center justify-between gap-3">
              <div className="flex flex-col gap-1">
                <div className="flex items-center gap-2">
                  <span className="font-semibold text-gray-900 dark:text-white">
                    {exp.category}
                  </span>
                  {exp.note && (
                    <Badge color="gray">
                      {exp.note.length > 24
                        ? `${exp.note.slice(0, 24)}…`
                        : exp.note}
                    </Badge>
                  )}
                </div>
                <span className="text-xs text-gray-500 dark:text-gray-400">
                  {exp.date
                    ? new Date(exp.date).toLocaleDateString('en-IN', {
                        day: '2-digit',
                        month: 'short',
                        year: 'numeric',
                      })
                    : 'No date'}
                </span>
              </div>
              <div className="flex items-center gap-3">
                <span className="font-semibold text-gray-900 dark:text-white">
                  {formatINR(exp.amount)}
                </span>
                <div className="flex gap-2">
                  <Button
                    variant="ghost"
                    className="py-1 px-2 text-xs"
                    onClick={() => openEditModal(exp)}
                  >
                    Edit
                  </Button>
                  <Button
                    variant="danger"
                    className="py-1 px-2 text-xs"
                    onClick={() => handleDeleteExpense(exp._id)}
                  >
                    Remove
                  </Button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Add/Edit Expense Modal */}
      {isModalOpen && (
        <div className="fixed inset-0 z-40 flex items-center justify-center bg-black/40 backdrop-blur-sm">
          <div className="bg-white dark:bg-dark-card rounded-2xl shadow-xl w-full max-w-md p-6 space-y-5">
            <div className="flex items-center justify-between mb-2">
              <h2 className="text-xl font-semibold text-gray-900 dark:text-white">
                {editingId ? 'Edit Expense' : 'Add Expense'}
              </h2>
              <button
                onClick={() => {
                  setIsModalOpen(false);
                  resetForm();
                }}
                className="text-gray-400 hover:text-gray-600 dark:hover:text-gray-200 text-sm"
              >
                Close
              </button>
            </div>

            <form className="space-y-4" onSubmit={handleSaveExpense}>
              <div className="space-y-2">
                <label className="text-sm font-medium text-gray-700 dark:text-gray-300 ml-1">
                  Category
                </label>
                <div className="flex flex-wrap gap-2 mb-2">
                  {budgetCategories.map((catName) => (
                    <button
                      key={catName}
                      type="button"
                      onClick={() => {
                        setCategory(catName);
                        setCustomCategory('');
                      }}
                      className={`px-3 py-1 rounded-full text-xs border transition-colors ${
                        (customCategory || category) === catName
                          ? 'bg-primary-600 text-white border-primary-600'
                          : 'bg-gray-50 dark:bg-gray-800/60 text-gray-700 dark:text-gray-200 border-gray-200 dark:border-gray-600'
                      }`}
                    >
                      {catName}
                    </button>
                  ))}
                </div>
                <Input
                  placeholder="Or type a new category"
                  value={customCategory}
                  onChange={(e) => {
                    setCustomCategory(e.target.value);
                    if (e.target.value) setCategory('');
                  }}
                />
              </div>

              <Input
                type="number"
                min="0"
                step="1"
                label="Amount (₹)"
                placeholder="Enter amount in INR"
                value={amount}
                onChange={(e) => setAmount(e.target.value)}
                required
              />

              <Input
                label="Date"
                type="date"
                value={date}
                onChange={(e) => setDate(e.target.value)}
              />

              <Input
                label="Note (optional)"
                placeholder="e.g., Dinner with friends"
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />

              {error && (
                <p className="text-sm text-red-500 mt-1">
                  {error}
                </p>
              )}

              <div className="flex justify-end gap-3 pt-2">
                <Button
                  type="button"
                  variant="ghost"
                  className="text-sm"
                  onClick={() => {
                    setIsModalOpen(false);
                    resetForm();
                  }}
                >
                  Cancel
                </Button>
                <Button
                  type="submit"
                  className="text-sm"
                  disabled={saving}
                >
                  {saving
                    ? editingId
                      ? 'Saving…'
                      : 'Adding…'
                    : editingId
                    ? 'Save Changes'
                    : 'Add Expense'}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
