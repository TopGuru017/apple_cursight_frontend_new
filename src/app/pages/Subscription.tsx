import { useState } from 'react';
import { useNavigate } from 'react-router';
import { useApp } from '../context/AppContext';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { Badge } from '../components/ui/badge';
import { CheckCircle2 } from 'lucide-react';
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../components/ui/dialog';

const plans = [
  {
    name: 'Free',
    id: 'free' as const,
    price: 0,
    description: 'Try CurSight with limited access',
    features: [
      'Basic executive summary',
      '1 report per month',
      'No history storage',
      'Email support',
    ],
  },
  {
    name: 'Individual',
    id: 'individual' as const,
    price: 99,
    description: 'Perfect for single decision-makers',
    features: [
      'Monthly executive reports',
      'Core optimization insights',
      'Unlimited report generation',
      'Email support',
      'Export to PDF',
    ],
  },
  {
    name: 'Pro',
    id: 'pro' as const,
    price: 299,
    description: 'Comprehensive insights for leadership',
    features: [
      'Everything in Individual',
      'Hybrid report (8 sections)',
      'Role-specific insights (CEO/CFO/CTO/COO)',
      'Action checklist with priorities',
      'Month-over-month trend analysis',
      'History storage (metadata only)',
      'Priority support',
    ],
    popular: true,
  },
  {
    name: 'Team',
    id: 'team' as const,
    price: 799,
    description: 'For organizations with multiple stakeholders',
    features: [
      'Everything in Pro',
      'Multiple workspaces',
      'Shared report history',
      'Team collaboration features',
      'Admin controls',
      'Custom branding',
      'Dedicated support',
    ],
  },
];

export function Subscription() {
  const { user, upgradePlan } = useApp();
  const navigate = useNavigate();
  const [selectedPlan, setSelectedPlan] = useState<typeof plans[0] | null>(null);
  const [showConfirmDialog, setShowConfirmDialog] = useState(false);

  const handleSelectPlan = (plan: typeof plans[0]) => {
    setSelectedPlan(plan);
    setShowConfirmDialog(true);
  };

  const handleConfirmUpgrade = () => {
    if (selectedPlan) {
      setShowConfirmDialog(false);
      navigate('/checkout', { state: { plan: selectedPlan } });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="text-center mb-16">
          <h1 className="text-5xl font-bold mb-4">Choose your plan</h1>
          <p className="text-xl text-gray-600">
            Simple, transparent pricing for executive FinOps insights
          </p>
        </div>

        <div className="grid md:grid-cols-4 gap-6 mb-12">
          {plans.map((plan) => (
            <Card
              key={plan.id}
              className={`p-6 relative ${
                plan.popular ? 'border-2 border-blue-600 shadow-lg' : ''
              }`}
            >
              {plan.popular && (
                <Badge className="absolute -top-3 left-1/2 -translate-x-1/2">
                  Most Popular
                </Badge>
              )}
              
              <div className="mb-6">
                <h3 className="text-2xl font-bold mb-2">{plan.name}</h3>
                <p className="text-sm text-gray-600 mb-4">{plan.description}</p>
                <div className="mb-4">
                  <span className="text-4xl font-bold">${plan.price}</span>
                  <span className="text-gray-600">/month</span>
                </div>
                <Button
                  className="w-full"
                  variant={user?.plan === plan.id ? 'secondary' : 'default'}
                  onClick={() => handleSelectPlan(plan)}
                  disabled={user?.plan === plan.id}
                >
                  {user?.plan === plan.id ? 'Current Plan' : 'Choose Plan'}
                </Button>
              </div>

              <div className="space-y-3">
                {plan.features.map((feature, index) => (
                  <div key={index} className="flex gap-2 items-start">
                    <CheckCircle2 className="size-5 text-green-600 flex-shrink-0 mt-0.5" />
                    <span className="text-sm text-gray-700">{feature}</span>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>

        {/* Plan Change Behavior */}
        <Card className="p-8">
          <h2 className="text-2xl font-bold mb-6">Subscription Details</h2>
          <div className="grid md:grid-cols-3 gap-8">
            <div>
              <h3 className="font-semibold mb-2">Upgrades</h3>
              <p className="text-sm text-gray-600">
                Take effect immediately. You'll be charged a prorated amount for the remainder of
                your billing cycle.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Downgrades</h3>
              <p className="text-sm text-gray-600">
                Scheduled for the start of your next billing cycle. Your current plan remains
                active until then.
              </p>
            </div>
            <div>
              <h3 className="font-semibold mb-2">Cancellations</h3>
              <p className="text-sm text-gray-600">
                Your plan remains active until the end of the current billing period. No refunds
                for partial periods.
              </p>
            </div>
          </div>
        </Card>

        {/* Confirmation Dialog */}
        <Dialog open={showConfirmDialog} onOpenChange={setShowConfirmDialog}>
          <DialogContent>
            <DialogHeader>
              <DialogTitle>Confirm Plan Selection</DialogTitle>
              <DialogDescription>
                You'll be redirected to secure checkout to complete your subscription.
              </DialogDescription>
            </DialogHeader>

            {selectedPlan && (
              <div className="py-4">
                <p className="mb-2">
                  <strong>Plan:</strong> {selectedPlan.name}
                </p>
                <p className="mb-2">
                  <strong>Price:</strong> ${selectedPlan.price}/month
                </p>
                <p className="text-sm text-gray-600">
                  {user?.plan === 'free' || !user?.plan
                    ? 'Changes apply immediately for upgrades.'
                    : selectedPlan.price > (plans.find(p => p.id === user?.plan)?.price || 0)
                    ? 'Upgrade will be effective immediately (prorated).'
                    : 'Downgrade will be scheduled for your next billing cycle.'}
                </p>
              </div>
            )}

            <DialogFooter>
              <Button variant="outline" onClick={() => setShowConfirmDialog(false)}>
                Cancel
              </Button>
              <Button onClick={handleConfirmUpgrade}>Continue to Checkout</Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}
