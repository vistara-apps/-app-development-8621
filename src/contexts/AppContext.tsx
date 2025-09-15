import React, { createContext, useContext, useState, ReactNode } from 'react';
import { User, Transaction, Merchant, Reward, DeFiTutorial } from '../types';

interface AppContextType {
  user: User | null;
  setUser: (user: User | null) => void;
  transactions: Transaction[];
  addTransaction: (transaction: Transaction) => void;
  merchants: Merchant[];
  rewards: Reward[];
  addReward: (reward: Reward) => void;
  tutorials: DeFiTutorial[];
  updateTutorialProgress: (tutorialId: string, stepId: string) => void;
  currentView: string;
  setCurrentView: (view: string) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export const useAppContext = () => {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useAppContext must be used within an AppProvider');
  }
  return context;
};

const mockMerchants: Merchant[] = [
  {
    merchantId: '1',
    name: 'Coffee Paradise',
    description: 'Premium coffee and pastries',
    acceptedAssets: ['GHO', 'USDC'],
    integrationStatus: 'active',
    category: 'Food & Beverage',
    rating: 4.8
  },
  {
    merchantId: '2',
    name: 'Tech Store',
    description: 'Latest gadgets and electronics',
    acceptedAssets: ['GHO', 'ETH'],
    integrationStatus: 'active',
    category: 'Electronics',
    rating: 4.6
  },
  {
    merchantId: '3',
    name: 'Fashion Hub',
    description: 'Trendy clothing and accessories',
    acceptedAssets: ['GHO'],
    integrationStatus: 'active',
    category: 'Fashion',
    rating: 4.7
  }
];

const mockTutorials: DeFiTutorial[] = [
  {
    id: '1',
    title: 'Lending with GHO',
    description: 'Learn how to lend your GHO tokens and earn yield',
    difficulty: 'beginner',
    estimatedTime: '5 minutes',
    category: 'lending',
    steps: [
      { id: '1-1', title: 'Connect Wallet', description: 'Connect your wallet to start lending', completed: false },
      { id: '1-2', title: 'Choose Amount', description: 'Select how much GHO to lend', completed: false },
      { id: '1-3', title: 'Confirm Transaction', description: 'Review and confirm your lending transaction', completed: false }
    ]
  },
  {
    id: '2',
    title: 'Borrowing Basics',
    description: 'Understand how to borrow against your collateral',
    difficulty: 'intermediate',
    estimatedTime: '8 minutes',
    category: 'borrowing',
    steps: [
      { id: '2-1', title: 'Deposit Collateral', description: 'Deposit assets as collateral', completed: false },
      { id: '2-2', title: 'Calculate Borrow Limit', description: 'Understand your borrowing capacity', completed: false },
      { id: '2-3', title: 'Borrow GHO', description: 'Borrow GHO against your collateral', completed: false }
    ]
  },
  {
    id: '3',
    title: 'Staking Rewards',
    description: 'Stake your tokens to earn rewards',
    difficulty: 'beginner',
    estimatedTime: '6 minutes',
    category: 'staking',
    steps: [
      { id: '3-1', title: 'Choose Staking Pool', description: 'Select a staking pool', completed: false },
      { id: '3-2', title: 'Stake Tokens', description: 'Stake your tokens in the pool', completed: false },
      { id: '3-3', title: 'Monitor Rewards', description: 'Track your staking rewards', completed: false }
    ]
  }
];

export const AppProvider: React.FC<{ children: ReactNode }> = ({ children }) => {
  const [user, setUser] = useState<User | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [merchants] = useState<Merchant[]>(mockMerchants);
  const [rewards, setRewards] = useState<Reward[]>([]);
  const [tutorials, setTutorials] = useState<DeFiTutorial[]>(mockTutorials);
  const [currentView, setCurrentView] = useState('home');

  const addTransaction = (transaction: Transaction) => {
    setTransactions(prev => [...prev, transaction]);
  };

  const addReward = (reward: Reward) => {
    setRewards(prev => [...prev, reward]);
  };

  const updateTutorialProgress = (tutorialId: string, stepId: string) => {
    setTutorials(prev => prev.map(tutorial => {
      if (tutorial.id === tutorialId) {
        return {
          ...tutorial,
          steps: tutorial.steps.map(step => 
            step.id === stepId ? { ...step, completed: true } : step
          )
        };
      }
      return tutorial;
    }));
  };

  return (
    <AppContext.Provider value={{
      user,
      setUser,
      transactions,
      addTransaction,
      merchants,
      rewards,
      addReward,
      tutorials,
      updateTutorialProgress,
      currentView,
      setCurrentView
    }}>
      {children}
    </AppContext.Provider>
  );
};