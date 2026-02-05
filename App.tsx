import React, { useContext } from 'react';
import { AppProvider, AppContext } from './context/AppContext';
import { Splash } from './screens/Splash';
import { Onboarding } from './screens/Onboarding';
import { Auth } from './screens/Auth';
import { Home } from './screens/Home';
import { MutualFunds } from './screens/MutualFunds';
import { Budget } from './screens/Budget';
import { Insights } from './screens/Insights';
import { Profile } from './screens/Profile';
import { Home as HomeIcon, PieChart, Wallet, BarChart2, User } from 'lucide-react';

const BottomNav: React.FC = () => {
  const { activeTab, setActiveTab } = useContext(AppContext);

  const navItems = [
    { id: 'HOME', icon: HomeIcon, label: 'Home' },
    { id: 'FUNDS', icon: BarChart2, label: 'Funds' },
    { id: 'BUDGET', icon: Wallet, label: 'Budget' },
    { id: 'INSIGHTS', icon: PieChart, label: 'Insights' },
    { id: 'PROFILE', icon: User, label: 'Profile' },
  ];

  return (
    <div className="fixed bottom-0 left-0 right-0 bg-white dark:bg-dark-card border-t border-gray-100 dark:border-gray-800 pb-safe pt-2 px-2 shadow-lg z-50">
      <div className="flex justify-around items-center h-16 max-w-md mx-auto">
        {navItems.map((item) => {
          const isActive = activeTab === item.id;
          return (
            <button 
              key={item.id}
              onClick={() => setActiveTab(item.id as any)}
              className={`flex flex-col items-center justify-center w-full h-full space-y-1 transition-all duration-300 ${isActive ? 'text-primary-600 -translate-y-2' : 'text-gray-400 dark:text-gray-500'}`}
            >
              <div className={`p-2 rounded-full transition-all ${isActive ? 'bg-primary-50 dark:bg-primary-900/30' : ''}`}>
                 <item.icon size={isActive ? 24 : 22} strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className={`text-[10px] font-medium ${isActive ? 'opacity-100' : 'opacity-0 h-0 overflow-hidden'}`}>{item.label}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

const MainContent: React.FC = () => {
    const { activeTab } = useContext(AppContext);
    
    return (
        <div className="min-h-screen bg-gray-50 dark:bg-dark-bg transition-colors duration-300 mx-auto max-w-md shadow-2xl overflow-hidden relative">
            <div className="h-full overflow-y-auto no-scrollbar scroll-smooth">
                {activeTab === 'HOME' && <Home />}
                {activeTab === 'FUNDS' && <MutualFunds />}
                {activeTab === 'BUDGET' && <Budget />}
                {activeTab === 'INSIGHTS' && <Insights />}
                {activeTab === 'PROFILE' && <Profile />}
            </div>
            <BottomNav />
        </div>
    );
};

const AppContent: React.FC = () => {
  const { screen, setScreen, isAuthenticated } = useContext(AppContext);

  // Router Logic
  if (screen === 'SPLASH') {
    return <Splash onFinish={() => setScreen('ONBOARDING')} />;
  }

  if (screen === 'ONBOARDING') {
    return <Onboarding onFinish={() => setScreen('AUTH')} />;
  }

  if (screen === 'AUTH') {
    return <Auth />;
  }

  // Protect main app - redirect to auth if not authenticated
  if (screen === 'MAIN' && !isAuthenticated) {
    setScreen('AUTH');
    return <Auth />;
  }

  return <MainContent />;
};

const App: React.FC = () => {
  return (
    <AppProvider>
        <div className="flex justify-center bg-gray-100 dark:bg-black min-h-screen">
            {/* Desktop wrapper to constrain width like a mobile app if viewed on desktop */}
            <div className="w-full max-w-md bg-white dark:bg-dark-bg min-h-screen shadow-2xl overflow-hidden">
                 <AppContent />
            </div>
        </div>
    </AppProvider>
  );
};

export default App;
