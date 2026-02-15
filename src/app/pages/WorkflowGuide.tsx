import { Link } from 'react-router';
import { Card } from '../components/ui/card';
import { Button } from '../components/ui/button';
import { ArrowRight } from 'lucide-react';

export function WorkflowGuide() {
  const workflows = [
    {
      title: 'Public Pages',
      steps: [
        { label: 'Home', path: '/', description: 'Landing page with product overview' },
        { label: 'Privacy', path: '/privacy', description: 'Zero-Storage architecture details' },
        { label: 'Terms', path: '/terms', description: 'Terms of Service and subscription details' },
      ],
    },
    {
      title: 'Authentication Flow',
      steps: [
        { label: 'Sign In', path: '/signin', description: 'Login with email and password' },
        { label: 'Create Account', path: '/signup', description: 'Register new account' },
      ],
    },
    {
      title: 'Main Application Flow',
      steps: [
        { label: 'Dashboard', path: '/dashboard', description: 'Main landing after login' },
        { label: 'Subscription', path: '/subscription', description: 'View and change pricing plans' },
        { label: 'Stripe Checkout', path: '/checkout', description: 'Mock payment flow (select a plan first)' },
        { label: 'New Report', path: '/reports/new', description: 'Generate a new executive report' },
        { label: 'View Report', path: '/reports/view', description: '8-section hybrid executive report' },
        { label: 'History', path: '/history', description: 'Past reports and trend tracking' },
        { label: 'Settings', path: '/settings', description: 'Privacy controls and account management' },
      ],
    },
    {
      title: 'Additional Pages',
      steps: [
        { label: 'Email Previews', path: '/emails', description: 'Sample email templates' },
      ],
    },
  ];

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-6 py-12">
        <div className="mb-12">
          <h1 className="text-5xl font-bold mb-4">CurSight Workflow Guide</h1>
          <p className="text-xl text-gray-600">
            Click through the complete product demo
          </p>
        </div>

        <div className="space-y-8">
          {workflows.map((workflow, index) => (
            <Card key={index} className="p-8">
              <h2 className="text-2xl font-bold mb-6">{workflow.title}</h2>
              <div className="space-y-4">
                {workflow.steps.map((step, stepIndex) => (
                  <div
                    key={stepIndex}
                    className="flex items-center justify-between p-4 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="flex-1">
                      <h3 className="font-semibold mb-1">{step.label}</h3>
                      <p className="text-sm text-gray-600">{step.description}</p>
                      <p className="text-xs text-gray-400 mt-1 font-mono">{step.path}</p>
                    </div>
                    <Button variant="outline" size="sm" asChild>
                      <Link to={step.path}>
                        Visit <ArrowRight className="size-4 ml-2" />
                      </Link>
                    </Button>
                  </div>
                ))}
              </div>
            </Card>
          ))}
        </div>

        <Card className="p-8 mt-12 bg-blue-50 border-2 border-blue-200">
          <h2 className="text-2xl font-bold mb-4">Suggested Click-Through Path</h2>
          <ol className="space-y-2 text-gray-700">
            <li>1. Start at <Link to="/" className="text-blue-600 hover:underline font-semibold">Home</Link> to see the landing page</li>
            <li>2. Review <Link to="/privacy" className="text-blue-600 hover:underline font-semibold">Privacy</Link> to understand Zero-Storage architecture</li>
            <li>3. <Link to="/signup" className="text-blue-600 hover:underline font-semibold">Create Account</Link> or <Link to="/signin" className="text-blue-600 hover:underline font-semibold">Sign In</Link></li>
            <li>4. Explore the <Link to="/dashboard" className="text-blue-600 hover:underline font-semibold">Dashboard</Link></li>
            <li>5. Check <Link to="/subscription" className="text-blue-600 hover:underline font-semibold">Subscription</Link> plans and try the checkout flow</li>
            <li>6. Generate a <Link to="/reports/new" className="text-blue-600 hover:underline font-semibold">New Report</Link> (includes upload simulation)</li>
            <li>7. View the detailed <Link to="/reports/view" className="text-blue-600 hover:underline font-semibold">Report</Link> with all 8 sections</li>
            <li>8. Enable and browse <Link to="/history" className="text-blue-600 hover:underline font-semibold">History</Link></li>
            <li>9. Explore <Link to="/settings" className="text-blue-600 hover:underline font-semibold">Settings</Link> including deletion grace period</li>
            <li>10. Review <Link to="/emails" className="text-blue-600 hover:underline font-semibold">Email Templates</Link></li>
          </ol>
        </Card>
      </div>
    </div>
  );
}
