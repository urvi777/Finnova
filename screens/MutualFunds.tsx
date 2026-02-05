import React, { useState } from 'react';
import { Search, Filter, ChevronRight, TrendingUp, Info } from 'lucide-react';
import { Card, Badge, Button, Input } from '../components/ui';
import { MOCK_FUNDS } from '../constants';
import { Fund } from '../types';
import { LineChart, Line, XAxis, Tooltip, ResponsiveContainer } from 'recharts';

// Simple dummy chart data for fund detail
const fundPerformanceData = [
  { year: '2019', value: 100 },
  { year: '2020', value: 120 },
  { year: '2021', value: 110 },
  { year: '2022', value: 145 },
  { year: '2023', value: 160 },
  { year: '2024', value: 185 },
];

export const MutualFunds: React.FC = () => {
  const [selectedFund, setSelectedFund] = useState<Fund | null>(null);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredFunds = MOCK_FUNDS.filter(f => 
    f.name.toLowerCase().includes(searchTerm.toLowerCase()) || 
    f.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  if (selectedFund) {
    return (
      <div className="min-h-screen bg-gray-50 dark:bg-dark-bg pb-24 pt-4 px-4 animate-[slide-in-right_0.3s_ease-out]">
        <button 
          onClick={() => setSelectedFund(null)}
          className="mb-4 text-gray-500 flex items-center gap-1 hover:text-primary-600"
        >
          <ChevronRight className="rotate-180" size={20} /> Back
        </button>

        <Card className="mb-6">
           <div className="flex justify-between items-start mb-4">
              <div>
                 <Badge color={selectedFund.risk === 'High' ? 'red' : selectedFund.risk === 'Moderate' ? 'blue' : 'green'}>{selectedFund.risk} Risk</Badge>
                 <h2 className="text-xl font-bold mt-2 text-gray-900 dark:text-white">{selectedFund.name}</h2>
                 <p className="text-sm text-gray-500">{selectedFund.category} Fund</p>
              </div>
              <div className="text-right">
                  <p className="text-xs text-gray-500">NAV</p>
                  <p className="font-mono font-bold text-lg">${selectedFund.nav}</p>
              </div>
           </div>
           
           <div className="h-48 w-full mb-6 bg-gray-50 dark:bg-gray-800/50 rounded-xl p-2">
                <ResponsiveContainer width="100%" height="100%">
                    <LineChart data={fundPerformanceData}>
                        <XAxis dataKey="year" hide />
                        <Tooltip contentStyle={{ borderRadius: '8px' }} />
                        <Line type="monotone" dataKey="value" stroke="#4f46e5" strokeWidth={3} dot={false} />
                    </LineChart>
                </ResponsiveContainer>
           </div>

           <div className="grid grid-cols-3 gap-2 mb-6">
                <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-xl text-center">
                    <p className="text-xs text-gray-500">1Y Return</p>
                    <p className="text-green-600 font-bold">{selectedFund.returns.year1}%</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-xl text-center">
                    <p className="text-xs text-gray-500">3Y Return</p>
                    <p className="text-green-600 font-bold">{selectedFund.returns.year3}%</p>
                </div>
                <div className="bg-gray-50 dark:bg-gray-800 p-3 rounded-xl text-center">
                    <p className="text-xs text-gray-500">5Y Return</p>
                    <p className="text-green-600 font-bold">{selectedFund.returns.year5}%</p>
                </div>
           </div>

           <div className="space-y-4">
               <div>
                   <h3 className="font-semibold text-gray-900 dark:text-white mb-1">About Fund</h3>
                   <p className="text-sm text-gray-500 leading-relaxed">{selectedFund.description}</p>
               </div>
               <div className="flex justify-between border-t border-gray-100 dark:border-gray-800 pt-4">
                    <span className="text-gray-500 text-sm">Min. Investment</span>
                    <span className="font-medium text-gray-900 dark:text-white">${selectedFund.minInvestment}</span>
               </div>
               <div className="flex justify-between border-t border-gray-100 dark:border-gray-800 pt-4">
                    <span className="text-gray-500 text-sm">Expense Ratio</span>
                    <span className="font-medium text-gray-900 dark:text-white">{selectedFund.expenseRatio}%</span>
               </div>
           </div>
        </Card>

        <div className="fixed bottom-0 left-0 right-0 p-4 bg-white dark:bg-dark-card border-t dark:border-gray-800">
            <Button fullWidth onClick={() => alert('Investment flow would start here!')}>
                Invest Now
            </Button>
        </div>
      </div>
    );
  }

  return (
    <div className="pb-24 pt-4 px-4 space-y-4 animate-[fade-in_0.5s_ease-out]">
      <h1 className="text-2xl font-bold text-gray-900 dark:text-white">Explore Funds</h1>
      
      <div className="flex gap-2">
        <div className="relative flex-1">
            <Search className="absolute left-3 top-3 text-gray-400" size={20} />
            <Input 
                placeholder="Search funds..." 
                className="pl-10" 
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
            />
        </div>
        <button className="p-3 bg-white dark:bg-dark-card border border-gray-200 dark:border-gray-700 rounded-xl">
            <Filter size={20} className="text-gray-600 dark:text-gray-300" />
        </button>
      </div>

      <div className="flex gap-2 overflow-x-auto no-scrollbar pb-2">
         {['All', 'Equity', 'Debt', 'Hybrid', 'Gold'].map(cat => (
             <button key={cat} className="px-4 py-2 bg-white dark:bg-gray-800 border border-gray-200 dark:border-gray-700 rounded-full text-sm font-medium text-gray-600 dark:text-gray-300 whitespace-nowrap">
                 {cat}
             </button>
         ))}
      </div>

      <div className="space-y-4">
        {filteredFunds.map(fund => (
            <Card key={fund.id} onClick={() => setSelectedFund(fund)}>
                <div className="flex justify-between items-start">
                    <div>
                        <h3 className="font-bold text-gray-900 dark:text-white">{fund.name}</h3>
                        <div className="flex items-center gap-2 mt-1">
                            <span className="text-xs bg-gray-100 dark:bg-gray-800 px-2 py-0.5 rounded text-gray-600 dark:text-gray-400">{fund.category}</span>
                            <span className={`text-xs px-2 py-0.5 rounded ${fund.risk === 'High' ? 'bg-red-100 text-red-600' : 'bg-blue-100 text-blue-600'}`}>{fund.risk}</span>
                        </div>
                    </div>
                    <div className="text-right">
                        <p className="text-green-600 font-bold flex items-center justify-end gap-1">
                            <TrendingUp size={14} />
                            {fund.returns.year3}%
                        </p>
                        <p className="text-xs text-gray-400">3Y Return</p>
                    </div>
                </div>
            </Card>
        ))}
      </div>
    </div>
  );
};
