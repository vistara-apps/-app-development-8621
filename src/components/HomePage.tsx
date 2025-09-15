import React from 'react';
import { TrendingUp, Users, Zap, DollarSign, ArrowRight, Star } from 'lucide-react';
import { useAccount } from 'wagmi';
import { Card } from './ui/Card';
import { Button } from './ui/Button';
import { useAppContext } from '../contexts/AppContext';

export const HomePage: React.FC = () => {
  const { isConnected } = useAccount();
  const { user, setCurrentView, transactions, rewards } = useAppContext();

  const stats = [
    {
      label: 'Total Spent',
      value: `$${transactions.reduce((sum, tx) => sum + tx.amount, 0).toFixed(2)}`,
      icon: DollarSign,
      color: 'text-blue-500'
    },
    {
      label: 'Rewards Earned',
      value: `$${rewards.reduce((sum, reward) => sum + reward.amount, 0).toFixed(2)}`,
      icon: Star,
      color: 'text-yellow-500'
    },
    {
      label: 'Transactions',
      value: transactions.length.toString(),
      icon: TrendingUp,
      color: 'text-green-500'
    }
  ];

  const quickActions = [
    {
      title: 'Learn DeFi',
      description: 'Interactive tutorials for beginners',
      icon: '📚',
      action: () => setCurrentView('tutorials'),
      color: 'bg-blue-50 border-blue-200'
    },
    {
      title: 'Shop with GHO',
      description: 'Browse verified merchants',
      icon: '🛍️',
      action: () => setCurrentView('merchants'),
      color: 'bg-green-50 border-green-200'
    },
    {
      title: 'View Rewards',
      description: 'Check your cashback balance',
      icon: '🎁',
      action: () => setCurrentView('rewards'),
      color: 'bg-purple-50 border-purple-200'
    }
  ];

  return (
    <div className="max-w-4xl mx-auto p-4 space-y-8">
      {/* Hero Section */}
      <div className="text-center py-8">
        <h1 className="text-4xl font-bold text-text-primary mb-4">
          Welcome to <span className="text-primary-500">GHO Ease</span>
        </h1>
        <p className="text-xl text-text-secondary mb-6 max-w-2xl mx-auto">
          Your DeFi onboarding agent and everyday spending companion. 
          Simplify crypto, earn rewards, and explore DeFi with confidence.
        </p>
        
        {!isConnected && (
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Button size="lg" className="px-8">
              Get Started
              <ArrowRight className="ml-2 w-5 h-5" />
            </Button>
            <Button variant="outline" size="lg" onClick={() => setCurrentView('tutorials')}>
              Learn DeFi
            </Button>
          </div>
        )}
      </div>

      {/* Stats Grid - only show if connected */}
      {isConnected && user && (
        <div className="grid gap-4 md:grid-cols-3">
          {stats.map((stat, index) => {
            const Icon = stat.icon;
            return (
              <Card key={index} variant="elevated" className="p-6 text-center">
                <div className={`w-12 h-12 rounded-full flex items-center justify-center mx-auto mb-3 ${
                  stat.color === 'text-blue-500' ? 'bg-blue-100' :
                  stat.color === 'text-yellow-500' ? 'bg-yellow-100' : 'bg-green-100'
                }`}>
                  <Icon className={`w-6 h-6 ${stat.color}`} />
                </div>
                <h3 className="text-2xl font-bold text-text-primary">{stat.value}</h3>
                <p className="text-text-secondary">{stat.label}</p>
              </Card>
            );
          })}
        </div>
      )}

      {/* Quick Actions */}
      <div className="space-y-4">
        <h2 className="text-2xl font-bold text-text-primary text-center">Quick Actions</h2>
        <div className="grid gap-4 md:grid-cols-3">
          {quickActions.map((action, index) => (
            <Card 
              key={index} 
              variant="elevated" 
              className={`p-6 cursor-pointer hover:shadow-overlay transition-all duration-200 border-2 ${action.color}`}
              onClick={action.action}
            >
              <div className="text-center space-y-3">
                <div className="text-3xl">{action.icon}</div>
                <h3 className="font-bold text-text-primary">{action.title}</h3>
                <p className="text-text-secondary text-sm">{action.description}</p>
              </div>
            </Card>
          ))}
        </div>
      </div>

      {/* Features Section */}
      <Card variant="elevated" className="p-8">
        <div className="text-center mb-8">
          <h2 className="text-2xl font-bold text-text-primary mb-2">Why Choose GHO Ease?</h2>
          <p className="text-text-secondary">Everything you need for your DeFi journey</p>
        </div>
        
        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-4">
          <div className="text-center space-y-3">
            <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center mx-auto">
              <Zap className="w-6 h-6 text-blue-500" />
            </div>
            <h3 className="font-semibold text-text-primary">Easy Setup</h3>
            <p className="text-sm text-text-secondary">Quick wallet creation and GHO acquisition</p>
          </div>
          
          <div className="text-center space-y-3">
            <div className="w-12 h-12 bg-green-100 rounded-full flex items-center justify-center mx-auto">
              <Users className="w-6 h-6 text-green-500" />
            </div>
            <h3 className="font-semibold text-text-primary">Learn Together</h3>
            <p className="text-sm text-text-secondary">Interactive tutorials for all skill levels</p>
          </div>
          
          <div className="text-center space-y-3">
            <div className="w-12 h-12 bg-purple-100 rounded-full flex items-center justify-center mx-auto">
              <DollarSign className="w-6 h-6 text-purple-500" />
            </div>
            <h3 className="font-semibold text-text-primary">Real Spending</h3>
            <p className="text-sm text-text-secondary">Use GHO at verified merchants</p>
          </div>
          
          <div className="text-center space-y-3">
            <div className="w-12 h-12 bg-yellow-100 rounded-full flex items-center justify-center mx-auto">
              <Star className="w-6 h-6 text-yellow-500" />
            </div>
            <h3 className="font-semibold text-text-primary">Earn Rewards</h3>
            <p className="text-sm text-text-secondary">Cashback and loyalty points</p>
          </div>
        </div>
      </Card>

      {/* CTA Section */}
      {!isConnected && (
        <Card variant="elevated" className="p-8 text-center bg-gradient-to-r from-primary-50 to-accent-50">
          <h2 className="text-2xl font-bold text-text-primary mb-4">Ready to Start Your DeFi Journey?</h2>
          <p className="text-text-secondary mb-6">
            Join thousands of users who trust GHO Ease for their DeFi onboarding and everyday spending needs.
          </p>
          <Button size="lg" className="px-8">
            Connect Wallet & Get Started
            <ArrowRight className="ml-2 w-5 h-5" />
          </Button>
        </Card>
      )}
    </div>
  );
};