import React from 'react';
import { Card } from '../components/ui';
import { PieChart, Pie, Cell, ResponsiveContainer, BarChart, Bar, XAxis, Tooltip, YAxis } from 'recharts';
import { MOCK_BUDGETS } from '../constants';
import { Lightbulb } from 'lucide-react';

const COLORS = ['#ef4444', '#3b82f6', '#f59e0b', '#8b5cf6', '#10b981'];

const spendingData = MOCK_BUDGETS.map(b => ({ name: b.name, value: b.spent }));

const monthlyData = [
    { name: 'Jan', income: 4000, expense: 2400 },
    { name: 'Feb', income: 4200, expense: 2100 },
    { name: 'Mar', income: 4100, expense: 3200 },
    { name: 'Apr', income: 4500, expense: 2800 },
];

export const Insights: React.FC = () => {
  return (
    <div className="pb-24 pt-4 px-4 space-y-6 animate-[fade-in_0.5s_ease-out]">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Financial Insights</h1>

      {/* Spending Pie Chart */}
      <Card>
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Spending Breakdown</h3>
          <div className="h-64 w-full flex items-center justify-center">
             <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                    <Pie
                        data={spendingData}
                        cx="50%"
                        cy="50%"
                        innerRadius={60}
                        outerRadius={80}
                        paddingAngle={5}
                        dataKey="value"
                    >
                        {spendingData.map((entry, index) => (
                            <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                        ))}
                    </Pie>
                    <Tooltip 
                        contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                        itemStyle={{ color: '#fff' }}
                    />
                </PieChart>
             </ResponsiveContainer>
          </div>
          <div className="flex flex-wrap justify-center gap-3 mt-4">
              {spendingData.map((entry, index) => (
                  <div key={index} className="flex items-center gap-1.5">
                      <div className="w-3 h-3 rounded-full" style={{ backgroundColor: COLORS[index % COLORS.length] }}></div>
                      <span className="text-xs text-gray-600 dark:text-gray-400">{entry.name}</span>
                  </div>
              ))}
          </div>
      </Card>

      {/* Income vs Expense Bar */}
      <Card>
          <h3 className="font-semibold text-gray-900 dark:text-white mb-4">Income vs Expense</h3>
          <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <BarChart data={monthlyData}>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                    <Tooltip 
                        contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                        cursor={{fill: 'rgba(255,255,255,0.05)'}}
                    />
                    <Bar dataKey="income" fill="#10b981" radius={[4, 4, 0, 0]} />
                    <Bar dataKey="expense" fill="#ef4444" radius={[4, 4, 0, 0]} />
                </BarChart>
            </ResponsiveContainer>
          </div>
      </Card>

      {/* AI Tips */}
      <div className="bg-indigo-50 dark:bg-indigo-900/20 p-4 rounded-2xl border border-indigo-100 dark:border-indigo-800">
        <div className="flex items-center gap-2 mb-2">
            <Lightbulb className="text-indigo-600 dark:text-indigo-400" size={20} />
            <h3 className="font-bold text-indigo-900 dark:text-indigo-300">Smart Tip</h3>
        </div>
        <p className="text-sm text-indigo-800 dark:text-indigo-200">
            You've spent 20% less on entertainment this month compared to last. Consider moving that $50 surplus into your "Midcap Emerging Stars" fund for compounding growth!
        </p>
      </div>
    </div>
  );
};
