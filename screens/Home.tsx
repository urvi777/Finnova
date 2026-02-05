import React, { useContext } from 'react';
import { ArrowUpRight, ArrowDownRight, TrendingUp, Wallet, Target, Bell } from 'lucide-react';
import { Card, Badge } from '../components/ui';
import { MOCK_USER, MOCK_TRANSACTIONS } from '../constants';
import { AppContext } from '../context/AppContext';

const getGreeting = () => {
  const hour = new Date().getHours();
  if (hour < 12) return 'Good morning';
  if (hour < 17) return 'Good afternoon';
  return 'Good evening';
};
import { LineChart, Line, XAxis, YAxis, Tooltip, ResponsiveContainer, AreaChart, Area } from 'recharts';

const chartData = [
  { name: 'Jan', value: 40000 },
  { name: 'Feb', value: 42000 },
  { name: 'Mar', value: 41000 },
  { name: 'Apr', value: 46000 },
  { name: 'May', value: 48000 },
  { name: 'Jun', value: 52340 },
];

export const Home: React.FC = () => {
  const { user } = useContext(AppContext);
  const displayName = user?.fullName || user?.username || MOCK_USER.name;

  return (
    <div className="pb-24 pt-4 px-4 space-y-6 animate-[fade-in_0.5s_ease-out]">
      {/* Header */}
      <div className="flex justify-between items-center mb-2">
        <div>
            <p className="text-gray-500 dark:text-gray-400 text-sm">{getGreeting()},</p>
            <h1 className="text-2xl font-bold text-gray-900 dark:text-white">{displayName}</h1>
        </div>
        <button className="p-2 bg-white dark:bg-gray-800 rounded-full shadow-sm border border-gray-100 dark:border-gray-700">
            <Bell size={20} className="text-gray-600 dark:text-gray-300" />
        </button>
      </div>

      {/* Main Portfolio Card */}
      <div className="bg-gradient-to-br from-primary-600 to-indigo-800 rounded-3xl p-6 text-white shadow-xl shadow-primary-500/20 relative overflow-hidden">
        <div className="relative z-10">
            <p className="text-primary-100 text-sm font-medium mb-1">Total Portfolio Value</p>
            <h2 className="text-3xl font-bold mb-4">${MOCK_USER.currentValue.toLocaleString()}</h2>
            
            <div className="flex gap-4">
                <div className="bg-white/10 backdrop-blur-md rounded-xl px-3 py-2 flex items-center gap-2">
                    <div className="bg-green-400/20 p-1 rounded-full">
                        <ArrowUpRight size={14} className="text-green-300" />
                    </div>
                    <div>
                        <p className="text-xs text-primary-100">Returns</p>
                        <p className="font-semibold text-sm">+12.4%</p>
                    </div>
                </div>
                <div className="bg-white/10 backdrop-blur-md rounded-xl px-3 py-2 flex items-center gap-2">
                    <div className="bg-blue-400/20 p-1 rounded-full">
                        <Target size={14} className="text-blue-300" />
                    </div>
                    <div>
                        <p className="text-xs text-primary-100">Goal</p>
                        <p className="font-semibold text-sm">82%</p>
                    </div>
                </div>
            </div>
        </div>
        {/* Decorative Circles */}
        <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/5 rounded-full blur-2xl"></div>
        <div className="absolute bottom-0 right-0 w-32 h-32 bg-indigo-500/30 rounded-full blur-xl"></div>
      </div>

      {/* Quick Stats Grid */}
      <div className="grid grid-cols-2 gap-4">
        <Card className="flex flex-col gap-2">
            <div className="w-8 h-8 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center">
                <Wallet size={16} className="text-green-600 dark:text-green-400" />
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Monthly Saved</p>
            <p className="text-lg font-bold text-gray-900 dark:text-white">$1,240</p>
        </Card>
        <Card className="flex flex-col gap-2">
            <div className="w-8 h-8 rounded-full bg-red-100 dark:bg-red-900/30 flex items-center justify-center">
                <TrendingUp size={16} className="text-red-600 dark:text-red-400" />
            </div>
            <p className="text-sm text-gray-500 dark:text-gray-400">Monthly Spent</p>
            <p className="text-lg font-bold text-gray-900 dark:text-white">$2,150</p>
        </Card>
      </div>

      {/* Chart */}
      <Card>
        <div className="flex justify-between items-center mb-4">
            <h3 className="font-semibold text-gray-900 dark:text-white">Growth Trend</h3>
            <Badge color="green">+4.2%</Badge>
        </div>
        <div className="h-48 w-full">
            <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={chartData}>
                    <defs>
                        <linearGradient id="colorValue" x1="0" y1="0" x2="0" y2="1">
                        <stop offset="5%" stopColor="#6366f1" stopOpacity={0.3}/>
                        <stop offset="95%" stopColor="#6366f1" stopOpacity={0}/>
                        </linearGradient>
                    </defs>
                    <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fontSize: 12, fill: '#94a3b8'}} />
                    <YAxis hide domain={['dataMin - 1000', 'dataMax + 1000']} />
                    <Tooltip 
                        contentStyle={{ backgroundColor: '#1e293b', border: 'none', borderRadius: '8px', color: '#fff' }}
                        itemStyle={{ color: '#fff' }}
                    />
                    <Area type="monotone" dataKey="value" stroke="#6366f1" strokeWidth={3} fillOpacity={1} fill="url(#colorValue)" />
                </AreaChart>
            </ResponsiveContainer>
        </div>
      </Card>

      {/* Recent Activity */}
      <div>
        <div className="flex justify-between items-center mb-3">
            <h3 className="font-semibold text-lg text-gray-900 dark:text-white">Recent Activity</h3>
            <button className="text-primary-600 text-sm font-medium">See All</button>
        </div>
        <div className="flex flex-col gap-3">
            {MOCK_TRANSACTIONS.map(tx => (
                <Card key={tx.id} className="flex justify-between items-center py-3">
                    <div className="flex items-center gap-3">
                        <div className={`w-10 h-10 rounded-full flex items-center justify-center ${
                            tx.type === 'expense' ? 'bg-red-50 dark:bg-red-900/20 text-red-500' :
                            tx.type === 'income' ? 'bg-green-50 dark:bg-green-900/20 text-green-500' :
                            'bg-blue-50 dark:bg-blue-900/20 text-blue-500'
                        }`}>
                            {tx.type === 'expense' ? <ArrowDownRight size={18} /> : 
                             tx.type === 'income' ? <ArrowUpRight size={18} /> : 
                             <TrendingUp size={18} />}
                        </div>
                        <div>
                            <p className="font-medium text-gray-900 dark:text-white">{tx.title}</p>
                            <p className="text-xs text-gray-500">{tx.date}</p>
                        </div>
                    </div>
                    <span className={`font-semibold ${
                        tx.type === 'expense' ? 'text-gray-900 dark:text-white' : 'text-green-600'
                    }`}>
                        {tx.type === 'expense' ? '-' : '+'}${tx.amount}
                    </span>
                </Card>
            ))}
        </div>
      </div>
    </div>
  );
};
