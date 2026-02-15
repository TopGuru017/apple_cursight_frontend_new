import { useState, useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Loader2, CheckCircle2, Lock } from 'lucide-react';

export function StripeCheckout() {
  const [processing, setProcessing] = useState(false);
  const [complete, setComplete] = useState(false);
  const navigate = useNavigate();
  const location = useLocation();
  const { upgradePlan, setPaymentPending } = useApp();
  const plan = location.state?.plan;

  useEffect(() => {
    if (!plan) {
      navigate('/subscription');
    }
  }, [plan, navigate]);

  const handleCompletePayment = () => {
    setProcessing(true);
    
    // Simulate payment processing
    setTimeout(() => {
      setProcessing(false);
      setComplete(true);
      
      // Optimistic update - upgrade plan immediately
      upgradePlan(plan.id);
      setPaymentPending(true);
      
      // Redirect to dashboard after showing success
      setTimeout(() => {
        navigate('/dashboard');
      }, 2000);
    }, 2000);
  };

  if (!plan) {
    return null;
  }

  if (complete) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
        <Card className="max-w-md w-full p-8 text-center">
          <CheckCircle2 className="size-16 text-green-600 mx-auto mb-6" />
          <h1 className="text-3xl font-bold mb-4">You're {plan.name}!</h1>
          <p className="text-gray-600 mb-6">
            Unlocking features now...
          </p>
          <div className="flex justify-center">
            <Loader2 className="size-8 animate-spin text-blue-600" />
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-6">
      <Card className="max-w-md w-full p-8">
        <div className="text-center mb-8">
          <Lock className="size-12 text-blue-600 mx-auto mb-4" />
          <h1 className="text-3xl font-bold mb-2">Secure Checkout</h1>
          <p className="text-sm text-gray-600">Powered by Stripe</p>
        </div>

        {/* Mock Checkout Form */}
        <div className="space-y-6 mb-8">
          <div>
            <h3 className="font-semibold mb-4">Order Summary</h3>
            <div className="bg-gray-50 rounded-lg p-4">
              <div className="flex justify-between mb-2">
                <span>Plan</span>
                <span className="font-semibold">{plan.name}</span>
              </div>
              <div className="flex justify-between mb-2">
                <span>Billing</span>
                <span>Monthly</span>
              </div>
              <div className="border-t pt-2 mt-2 flex justify-between">
                <span className="font-semibold">Total</span>
                <span className="font-bold text-lg">${plan.price}/mo</span>
              </div>
            </div>
          </div>

          <div className="space-y-3">
            <div className="border rounded p-3 text-sm text-gray-600">
              <strong>Payment Method:</strong> Card ending in 4242
            </div>
            <div className="border rounded p-3 text-sm text-gray-600">
              <strong>Billing Address:</strong> On file
            </div>
          </div>

          <div className="bg-blue-50 rounded-lg p-4 text-sm">
            <p className="text-gray-700">
              <strong>Note:</strong> This is a demo checkout. In production, you would enter real
              payment details securely via Stripe.
            </p>
          </div>
        </div>

        <Button
          className="w-full"
          size="lg"
          onClick={handleCompletePayment}
          disabled={processing}
        >
          {processing ? (
            <>
              <Loader2 className="size-4 mr-2 animate-spin" />
              Processing...
            </>
          ) : (
            'Complete Payment'
          )}
        </Button>

        <div className="mt-6 text-center text-xs text-gray-500">
          <Lock className="size-3 inline mr-1" />
          Secure payment processing • 256-bit encryption
        </div>
      </Card>
    </div>
  );
}
