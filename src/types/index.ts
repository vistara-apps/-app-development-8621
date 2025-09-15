export interface User {
  userId: string;
  farcasterId?: string;
  walletAddress?: string;
  onboardingStatus: 'not_started' | 'wallet_created' | 'gho_acquired' | 'completed';
  rewardsBalance: number;
}

export interface Transaction {
  transactionId: string;
  userId: string;
  merchantId: string;
  amount: number;
  asset: string;
  timestamp: Date;
  status: 'pending' | 'completed' | 'failed';
}

export interface Merchant {
  merchantId: string;
  name: string;
  description: string;
  acceptedAssets: string[];
  integrationStatus: 'active' | 'pending' | 'inactive';
  category: string;
  logo?: string;
  rating?: number;
}

export interface Reward {
  rewardId: string;
  userId: string;
  transactionId?: string;
  type: 'cashback' | 'loyalty_points' | 'discount';
  amount: number;
  claimedAt?: Date;
}

export interface DeFiTutorial {
  id: string;
  title: string;
  description: string;
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: string;
  steps: TutorialStep[];
  category: 'lending' | 'borrowing' | 'staking' | 'trading';
}

export interface TutorialStep {
  id: string;
  title: string;
  description: string;
  action?: string;
  completed: boolean;
}