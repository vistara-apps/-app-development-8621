import React, { useState } from 'react';
import { Wallet, CheckCircle, ArrowRight } from 'lucide-react';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import { useAccount } from 'wagmi';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { ProgressBar } from './ui/ProgressBar';
import { useAppContext } from '../contexts/AppContext';

export const WalletSetup: React.FC = () => {
  const { isConnected, address } = useAccount();
  const { user, setUser } = useAppContext();
  const [currentStep, setCurrentStep] = useState(0);
  const [ghoAcquired, setGhoAcquired] = useState(false);

  const steps = [
    { title: 'Connect Wallet', description: 'Connect your Base-compatible wallet', completed: isConnected },
    { title: 'Acquire GHO', description: 'Get your first GHO tokens', completed: ghoAcquired },
    { title: 'Setup Complete', description: 'Ready to explore DeFi!', completed: false }
  ];

  const handleAcquireGHO = () => {
    // Simulate GHO acquisition
    setGhoAcquired(true);
    setCurrentStep(2);
    
    // Update user onboarding status
    if (user) {
      setUser({
        ...user,
        onboardingStatus: 'gho_acquired',
        walletAddress: address
      });
    } else {
      setUser({
        userId: Date.now().toString(),
        onboardingStatus: 'gho_acquired',
        walletAddress: address,
        rewardsBalance: 0
      });
    }
  };

  const handleCompleteSetup = () => {
    if (user) {
      setUser({
        ...user,
        onboardingStatus: 'completed'
      });
    }
  };

  const progress = ((steps.filter(step => step.completed).length) / steps.length) * 100;

  return (
    <div className="max-w-md mx-auto p-4 space-y-6">
      <Card variant="elevated" className="p-6">
        <div className="text-center mb-6">
          <div className="w-16 h-16 bg-primary-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Wallet className="w-8 h-8 text-primary-500" />
          </div>
          <h1 className="text-2xl font-bold text-text-primary mb-2">Welcome to GHO Ease</h1>
          <p className="text-text-secondary">Let's get you started with DeFi in just a few steps</p>
        </div>

        <div className="mb-6">
          <div className="flex justify-between text-sm text-text-secondary mb-2">
            <span>Setup Progress</span>
            <span>{Math.round(progress)}%</span>
          </div>
          <ProgressBar progress={progress} />
        </div>

        <div className="space-y-4">
          {steps.map((step, index) => (
            <div key={index} className="flex items-center space-x-3 p-3 rounded-lg bg-gray-50">
              <div className={`w-6 h-6 rounded-full flex items-center justify-center ${
                step.completed ? 'bg-green-500' : currentStep === index ? 'bg-primary-500' : 'bg-gray-300'
              }`}>
                {step.completed ? (
                  <CheckCircle className="w-4 h-4 text-white" />
                ) : (
                  <span className="text-xs text-white font-medium">{index + 1}</span>
                )}
              </div>
              <div className="flex-1">
                <h3 className="font-medium text-text-primary">{step.title}</h3>
                <p className="text-sm text-text-secondary">{step.description}</p>
              </div>
            </div>
          ))}
        </div>

        <div className="mt-6 space-y-3">
          {!isConnected && (
            <div className="flex justify-center">
              <ConnectButton />
            </div>
          )}
          
          {isConnected && !ghoAcquired && (
            <Button 
              onClick={handleAcquireGHO}
              className="w-full"
              size="lg"
            >
              Acquire GHO Tokens
              <ArrowRight className="ml-2 w-4 h-4" />
            </Button>
          )}
          
          {isConnected && ghoAcquired && (
            <Button 
              onClick={handleCompleteSetup}
              className="w-full"
              size="lg"
            >
              Complete Setup
              <CheckCircle className="ml-2 w-4 h-4" />
            </Button>
          )}
        </div>
      </Card>
    </div>
  );
};