import React from 'react';
import { Home, BookOpen, Store, Gift, Wallet } from 'lucide-react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import { Button } from './ui/Button';
import { Avatar } from './ui/Avatar';
import { useAppContext } from '../contexts/AppContext';

interface AppShellProps {
  children: React.ReactNode;
}

export const AppShell: React.FC<AppShellProps> = ({ children }) => {
  const { currentView, setCurrentView, user } = useAppContext();
  const { isConnected, address } = useAccount();

  const navigation = [
    { id: 'home', label: 'Home', icon: Home },
    { id: 'tutorials', label: 'Learn', icon: BookOpen },
    { id: 'merchants', label: 'Shop', icon: Store },
    { id: 'rewards', label: 'Rewards', icon: Gift },
  ];

  const formatAddress = (addr: string) => {
    return `${addr.slice(0, 6)}...${addr.slice(-4)}`;
  };

  return (
    <div className="min-h-screen gradient-bg">
      {/* Header */}
      <header className="sticky top-0 z-40 border-b border-white/20 glass-card">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2">
                <div className="w-8 h-8 bg-primary-500 rounded-lg flex items-center justify-center">
                  <Wallet className="w-5 h-5 text-white" />
                </div>
                <span className="text-xl font-bold text-text-primary">GHO Ease</span>
              </div>
            </div>

            <div className="flex items-center space-x-4">
              {isConnected && address && (
                <div className="hidden sm:flex items-center space-x-2 px-3 py-1 bg-white/50 rounded-lg">
                  <Avatar size="sm" fallback={address[2]} />
                  <span className="text-sm font-medium text-text-primary">
                    {formatAddress(address)}
                  </span>
                </div>
              )}
              <ConnectButton />
            </div>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1">
        {children}
      </main>

      {/* Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 border-t border-white/20 glass-card">
        <div className="max-w-7xl mx-auto px-4">
          <div className="flex items-center justify-around h-16">
            {navigation.map((item) => {
              const Icon = item.icon;
              const isActive = currentView === item.id;
              
              return (
                <button
                  key={item.id}
                  onClick={() => setCurrentView(item.id)}
                  className={`flex flex-col items-center space-y-1 px-3 py-2 rounded-lg transition-all duration-150 ${
                    isActive 
                      ? 'text-primary-500 bg-primary-50' 
                      : 'text-text-secondary hover:text-text-primary hover:bg-white/50'
                  }`}
                >
                  <Icon className="w-5 h-5" />
                  <span className="text-xs font-medium">{item.label}</span>
                </button>
              );
            })}
          </div>
        </div>
      </nav>

      {/* Bottom padding for navigation */}
      <div className="h-16" />
    </div>
  );
};