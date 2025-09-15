import React from 'react';
import { useAccount } from 'wagmi';
import { AppProvider, useAppContext } from './contexts/AppContext';
import { AppShell } from './components/AppShell';
import { WalletSetup } from './components/WalletSetup';
import { HomePage } from './components/HomePage';
import { DeFiTutorials } from './components/DeFiTutorials';
import { MerchantNetwork } from './components/MerchantNetwork';
import { RewardsCenter } from './components/RewardsCenter';

const AppContent: React.FC = () => {
  const { isConnected } = useAccount();
  const { currentView, user } = useAppContext();

  // Show wallet setup if not connected or user hasn't completed onboarding
  if (!isConnected || (user && user.onboardingStatus !== 'completed')) {
    return (
      <div className="min-h-screen gradient-bg flex items-center justify-center">
        <WalletSetup />
      </div>
    );
  }

  const renderCurrentView = () => {
    switch (currentView) {
      case 'tutorials':
        return <DeFiTutorials />;
      case 'merchants':
        return <MerchantNetwork />;
      case 'rewards':
        return <RewardsCenter />;
      default:
        return <HomePage />;
    }
  };

  return (
    <AppShell>
      {renderCurrentView()}
    </AppShell>
  );
};

const App: React.FC = () => {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
};

export default App;