import React, { useContext } from 'react';
import { User, Settings, Shield, Moon, LogOut, ChevronRight, CreditCard } from 'lucide-react';
import { Card, Button } from '../components/ui';
import { AppContext } from '../context/AppContext';

export const Profile: React.FC = () => {
  const { user, logout } = useContext(AppContext);

  const menuItems = [
    { icon: User, label: 'Personal Information' },
    { icon: CreditCard, label: 'Payment Methods' },
    { icon: Shield, label: 'Privacy & Security' },
    { icon: Settings, label: 'App Settings' },
  ];

  return (
    <div className="pb-24 pt-4 px-4 space-y-6 animate-[fade-in_0.5s_ease-out]">
        <div className="flex flex-col items-center py-6">
            <div className="w-24 h-24 rounded-full bg-gray-200 mb-4 overflow-hidden border-4 border-white dark:border-gray-800 shadow-lg flex items-center justify-center text-xl font-semibold text-gray-700 dark:text-gray-200">
                {(user?.fullName || user?.username || 'U')
                  .split(' ')
                  .map(part => part[0])
                  .join('')
                  .toUpperCase()
                }
            </div>
            <h2 className="text-2xl font-bold text-gray-900 dark:text-white">
              {user?.fullName || user?.username || 'Guest'}
            </h2>
            <p className="text-gray-500 dark:text-gray-400">
              {user?.email || 'Not logged in'}
            </p>
        </div>

        <Card className="space-y-1 p-0 overflow-hidden">
            {menuItems.map((item, idx) => (
                <button key={idx} className="w-full flex items-center justify-between p-4 hover:bg-gray-50 dark:hover:bg-gray-800/50 transition-colors border-b border-gray-100 dark:border-gray-800 last:border-0">
                    <div className="flex items-center gap-3">
                        <div className="bg-gray-100 dark:bg-gray-800 p-2 rounded-lg">
                            <item.icon size={20} className="text-gray-600 dark:text-gray-300" />
                        </div>
                        <span className="font-medium text-gray-900 dark:text-white">{item.label}</span>
                    </div>
                    <ChevronRight size={18} className="text-gray-400" />
                </button>
            ))}
        </Card>

        <Button 
            variant="danger" 
            fullWidth 
            className="flex items-center justify-center gap-2 mt-4"
            onClick={logout}
        >
            <LogOut size={18} /> Logout
        </Button>
    </div>
  );
};
