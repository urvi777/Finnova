import React, { createContext, useState, useEffect } from 'react';
import { ScreenName, TabName } from '../types';

interface User {
  _id: string;
  username: string;
  fullName: string;
  email: string;
}

interface AppContextType {
  screen: ScreenName;
  setScreen: (screen: ScreenName) => void;
  activeTab: TabName;
  setActiveTab: (tab: TabName) => void;
  isAuthenticated: boolean;
  user: User | null;
  token: string | null;
  login: (userData: User, token: string) => void;
  logout: () => void;
}

export const AppContext = createContext<AppContextType>({} as AppContextType);

export const AppProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [screen, setScreen] = useState<ScreenName>('SPLASH');
  const [activeTab, setActiveTab] = useState<TabName>('HOME');
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [user, setUser] = useState<User | null>(null);
  const [token, setToken] = useState<string | null>(null);

  // Check for existing token on app initialization
  useEffect(() => {
    const token = localStorage.getItem('authToken');
    const userData = localStorage.getItem('userData');
    
    if (token && userData) {
      try {
        const parsedUser = JSON.parse(userData);
        setUser(parsedUser);
        setToken(token);
        setIsAuthenticated(true);
        // Skip splash/onboarding if user is already authenticated
        if (screen === 'SPLASH' || screen === 'ONBOARDING') {
          setScreen('MAIN');
        }
      } catch (error) {
        console.error('Error parsing user data:', error);
        localStorage.removeItem('authToken');
        localStorage.removeItem('userData');
      }
    }
  }, []);

  useEffect(() => {
    document.documentElement.classList.remove('dark');
  }, []);

  const login = (userData: User, token: string) => {
    localStorage.setItem('authToken', token);
    localStorage.setItem('userData', JSON.stringify(userData));
    setUser(userData);
    setToken(token);
    setIsAuthenticated(true);
    setScreen('MAIN');
  };

  const logout = () => {
    localStorage.removeItem('authToken');
    localStorage.removeItem('userData');
    setUser(null);
    setToken(null);
    setIsAuthenticated(false);
    setScreen('AUTH');
    setActiveTab('HOME');
  };

  return (
    <AppContext.Provider
      value={{
        screen,
        setScreen,
        activeTab,
        setActiveTab,
        isAuthenticated,
        user,
        token,
        login,
        logout,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};
