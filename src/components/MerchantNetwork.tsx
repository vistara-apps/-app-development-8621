import React, { useState } from 'react';
import { Store, Star, CreditCard, ShoppingCart } from 'lucide-react';
import { Button } from './ui/Button';
import { Card } from './ui/Card';
import { Modal } from './ui/Modal';
import { useAppContext } from '../contexts/AppContext';
import { usePaymentContext } from '../hooks/usePaymentContext';
import { Merchant, Transaction, Reward } from '../types';

export const MerchantNetwork: React.FC = () => {
  const { merchants, user, addTransaction, addReward } = useAppContext();
  const { createSession } = usePaymentContext();
  const [selectedMerchant, setSelectedMerchant] = useState<Merchant | null>(null);
  const [paymentAmount, setPaymentAmount] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [paymentSuccess, setPaymentSuccess] = useState(false);

  const handlePurchase = async () => {
    if (!selectedMerchant || !user || !paymentAmount) return;

    setIsProcessing(true);
    try {
      await createSession(`$${paymentAmount}`);
      
      // Create transaction record
      const transaction: Transaction = {
        transactionId: Date.now().toString(),
        userId: user.userId,
        merchantId: selectedMerchant.merchantId,
        amount: parseFloat(paymentAmount),
        asset: 'GHO',
        timestamp: new Date(),
        status: 'completed'
      };
      
      addTransaction(transaction);
      
      // Add cashback reward (1% for example)
      const reward: Reward = {
        rewardId: Date.now().toString() + '_reward',
        userId: user.userId,
        transactionId: transaction.transactionId,
        type: 'cashback',
        amount: parseFloat(paymentAmount) * 0.01,
        claimedAt: new Date()
      };
      
      addReward(reward);
      setPaymentSuccess(true);
      
    } catch (error) {
      console.error('Payment failed:', error);
    } finally {
      setIsProcessing(false);
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'Food & Beverage': return '🍕';
      case 'Electronics': return '📱';
      case 'Fashion': return '👕';
      default: return '🏪';
    }
  };

  const resetModal = () => {
    setSelectedMerchant(null);
    setPaymentAmount('');
    setPaymentSuccess(false);
    setIsProcessing(false);
  };

  return (
    <div className="max-w-6xl mx-auto p-4 space-y-6">
      <div className="text-center mb-8">
        <h1 className="text-3xl font-bold text-text-primary mb-2">GHO Merchant Network</h1>
        <p className="text-text-secondary">Spend your GHO at these verified merchants</p>
      </div>

      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {merchants.map((merchant) => (
          <Card key={merchant.merchantId} variant="elevated" className="p-6 hover:shadow-overlay transition-all duration-200">
            <div className="flex items-start justify-between mb-4">
              <div className="text-3xl">{getCategoryIcon(merchant.category)}</div>
              <div className="flex items-center text-yellow-500">
                <Star className="w-4 h-4 fill-current" />
                <span className="ml-1 text-sm font-medium">{merchant.rating}</span>
              </div>
            </div>

            <h3 className="text-xl font-bold text-text-primary mb-2">{merchant.name}</h3>
            <p className="text-text-secondary mb-4">{merchant.description}</p>

            <div className="mb-4">
              <p className="text-sm text-text-secondary mb-2">Accepted Assets:</p>
              <div className="flex flex-wrap gap-2">
                {merchant.acceptedAssets.map((asset) => (
                  <span key={asset} className="px-2 py-1 bg-accent-100 text-accent-600 rounded-md text-xs font-medium">
                    {asset}
                  </span>
                ))}
              </div>
            </div>

            <div className="flex items-center justify-between">
              <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                merchant.integrationStatus === 'active' 
                  ? 'bg-green-100 text-green-800' 
                  : 'bg-yellow-100 text-yellow-800'
              }`}>
                {merchant.integrationStatus}
              </span>
              <Button 
                onClick={() => setSelectedMerchant(merchant)}
                size="sm"
                disabled={merchant.integrationStatus !== 'active'}
              >
                <ShoppingCart className="mr-2 w-4 h-4" />
                Shop Now
              </Button>
            </div>
          </Card>
        ))}
      </div>

      <Modal
        isOpen={!!selectedMerchant}
        onClose={resetModal}
        title={paymentSuccess ? 'Payment Successful!' : `Shop at ${selectedMerchant?.name}`}
        className="max-w-md"
      >
        {selectedMerchant && (
          <div className="space-y-6">
            {!paymentSuccess ? (
              <>
                <div className="text-center">
                  <div className="text-4xl mb-2">{getCategoryIcon(selectedMerchant.category)}</div>
                  <h3 className="text-xl font-bold text-text-primary">{selectedMerchant.name}</h3>
                  <p className="text-text-secondary">{selectedMerchant.description}</p>
                </div>

                <div className="space-y-4">
                  <div>
                    <label className="block text-sm font-medium text-text-primary mb-2">
                      Purchase Amount (USD)
                    </label>
                    <input
                      type="number"
                      value={paymentAmount}
                      onChange={(e) => setPaymentAmount(e.target.value)}
                      placeholder="0.00"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500"
                      min="0"
                      step="0.01"
                    />
                  </div>

                  <div className="p-4 bg-gray-50 rounded-lg">
                    <div className="flex items-center justify-between text-sm">
                      <span className="text-text-secondary">Payment Method:</span>
                      <div className="flex items-center">
                        <CreditCard className="w-4 h-4 mr-1 text-accent-500" />
                        <span className="font-medium">GHO</span>
                      </div>
                    </div>
                    {paymentAmount && (
                      <>
                        <div className="flex items-center justify-between text-sm mt-2">
                          <span className="text-text-secondary">Cashback (1%):</span>
                          <span className="font-medium text-green-600">
                            ${(parseFloat(paymentAmount) * 0.01).toFixed(2)}
                          </span>
                        </div>
                        <div className="flex items-center justify-between text-sm mt-2 pt-2 border-t border-gray-200">
                          <span className="font-medium">Total:</span>
                          <span className="font-bold">${paymentAmount} GHO</span>
                        </div>
                      </>
                    )}
                  </div>
                </div>

                <div className="flex space-x-3">
                  <Button
                    variant="outline"
                    onClick={resetModal}
                    className="flex-1"
                  >
                    Cancel
                  </Button>
                  <Button 
                    onClick={handlePurchase}
                    disabled={!paymentAmount || isProcessing || !user}
                    className="flex-1"
                  >
                    {isProcessing ? 'Processing...' : 'Pay with GHO'}
                  </Button>
                </div>
              </>
            ) : (
              <div className="text-center space-y-4">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto">
                  <Store className="w-8 h-8 text-green-500" />
                </div>
                <div>
                  <h3 className="text-lg font-bold text-text-primary mb-2">Payment Completed!</h3>
                  <p className="text-text-secondary">
                    You've successfully spent ${paymentAmount} GHO at {selectedMerchant.name}
                  </p>
                </div>
                <div className="p-4 bg-green-50 rounded-lg">
                  <p className="text-green-800 font-medium">
                    You earned ${(parseFloat(paymentAmount) * 0.01).toFixed(2)} GHO cashback!
                  </p>
                </div>
                <Button onClick={resetModal} className="w-full">
                  Continue Shopping
                </Button>
              </div>
            )}
          </div>
        )}
      </Modal>
    </div>
  );
};