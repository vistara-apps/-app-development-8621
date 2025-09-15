import React from 'react';
import { Gift, TrendingUp, Star, Award } from 'lucide-react';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { useAppContext } from '../contexts/AppContext';

export const RewardsCenter: React.FC = () => {
  const { user, rewards, transactions } = useAppContext();

  const totalEarned = rewards.reduce((sum, reward) => sum + reward.amount, 0);
  const totalSpent = transactions.reduce((sum, tx) => sum + tx.amount, 0);
  const currentBalance = user?.rewardsBalance || 0;

  const rewardsByType = rewards.reduce((acc, reward) => {
    acc[reward.type] = (acc[reward.type] || 0) + reward.amount;
    return acc;
  }, {} as Record<string, number>);

  const getRewardIcon = (type: string) => {
    switch (type) {
      case 'cashback': return <TrendingUp className="w-5 h-5 text-green-500" />;
      case 'loyalty_points': return <Star className="w-5 h-5 text-yellow-500" />;
      case 'discount': return <Gift className="w-5 h-5 text-purple-500" />;
      default: return <Award className="w-5 h-5 text-blue-500" />;
    }
  };

  const formatDate = (date: Date) => {
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    }).format(date);
  };

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2">Rewards Center</h1>
        <p className="text-text-secondary">Track your GHO spending rewards and achievements</p>
      </div>

      {/* Stats Overview */}
      <div className="grid gap-4 md:grid-cols-3">
        <Card variant="elevated" className="p-6 text-center">
          <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <TrendingUp className="w-6 h-6 text-green-500" />
          </div>
          <h3 className="text-2xl font-bold text-text-primary">${totalEarned.toFixed(2)}</h3>
          <p className="text-text-secondary">Total Earned</p>
        </Card>

        <Card variant="elevated" className="p-6 text-center">
          <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Award className="w-6 h-6 text-blue-500" />
          </div>
          <h3 className="text-2xl font-bold text-text-primary">${currentBalance.toFixed(2)}</h3>
          <p className="text-text-secondary">Available Balance</p>
        </Card>

        <Card variant="elevated" className="p-6 text-center">
          <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto mb-3">
            <Gift className="w-6 h-6 text-purple-500" />
          </div>
          <h3 className="text-2xl font-bold text-text-primary">${totalSpent.toFixed(2)}</h3>
          <p className="text-text-secondary">Total Spent</p>
        </Card>
      </div>

      {/* Rewards Breakdown */}
      <Card variant="elevated" className="p-6">
        <h2 className="text-xl font-bold text-text-primary mb-4">Reward Types</h2>
        <div className="space-y-3">
          {Object.entries(rewardsByType).map(([type, amount]) => (
            <div key={type} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
              <div className="flex items-center space-x-3">
                {getRewardIcon(type)}
                <span className="font-medium text-text-primary capitalize">
                  {type.replace('_', ' ')}
                </span>
              </div>
              <span className="font-bold text-text-primary">${amount.toFixed(2)}</span>
            </div>
          ))}
        </div>
      </Card>

      {/* Recent Rewards */}
      <Card variant="elevated" className="p-6">
        <h2 className="text-xl font-bold text-text-primary mb-4">Recent Rewards</h2>
        {rewards.length > 0 ? (
          <div className="space-y-3">
            {rewards.slice(0, 5).map((reward) => (
              <div key={reward.rewardId} className="flex items-center justify-between p-3 border border-gray-200 rounded-lg">
                <div className="flex items-center space-x-3">
                  {getRewardIcon(reward.type)}
                  <div>
                    <p className="font-medium text-text-primary capitalize">
                      {reward.type.replace('_', ' ')}
                    </p>
                    {reward.claimedAt && (
                      <p className="text-sm text-text-secondary">
                        {formatDate(reward.claimedAt)}
                      </p>
                    )}
                  </div>
                </div>
                <div className="text-right">
                  <p className="font-bold text-green-600">+${reward.amount.toFixed(2)}</p>
                  <p className="text-xs text-text-secondary">GHO</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Gift className="w-8 h-8 text-gray-400" />
            </div>
            <p className="text-text-secondary">No rewards yet. Start spending GHO to earn rewards!</p>
          </div>
        )}
      </Card>

      {/* Action Buttons */}
      <div className="grid gap-4 md:grid-cols-2">
        <Button variant="primary" size="lg" className="w-full">
          <Gift className="mr-2 w-5 h-5" />
          Redeem Rewards
        </Button>
        <Button variant="outline" size="lg" className="w-full">
          <Award className="mr-2 w-5 h-5" />
          View All Transactions
        </Button>
      </div>
    </div>
  );
};