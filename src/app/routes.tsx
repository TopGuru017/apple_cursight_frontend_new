import { createBrowserRouter } from 'react-router';
import { Layout } from './components/Layout';
import { Home } from './pages/Home';
import { Privacy } from './pages/Privacy';
import { Terms } from './pages/Terms';
import { SignIn } from './pages/SignIn';
import { SignUp } from './pages/SignUp';
import { Dashboard } from './pages/Dashboard';
import { Subscription } from './pages/Subscription';
import { StripeCheckout } from './pages/StripeCheckout';
import { ReportNew } from './pages/ReportNew';
import { ReportView } from './pages/ReportView';
import { History } from './pages/History';
import { Settings } from './pages/Settings';
import { EmailPreviews } from './pages/EmailPreviews';
import { WorkflowGuide } from './pages/WorkflowGuide';

export const router = createBrowserRouter([
  {
    path: '/',
    Component: Layout,
    children: [
      { index: true, Component: Home },
      { path: 'privacy', Component: Privacy },
      { path: 'terms', Component: Terms },
      { path: 'signin', Component: SignIn },
      { path: 'signup', Component: SignUp },
      { path: 'dashboard', Component: Dashboard },
      { path: 'subscription', Component: Subscription },
      { path: 'checkout', Component: StripeCheckout },
      { path: 'reports/new', Component: ReportNew },
      { path: 'reports/view', Component: ReportView },
      { path: 'reports', Component: ReportView },
      { path: 'history', Component: History },
      { path: 'settings', Component: Settings },
      { path: 'emails', Component: EmailPreviews },
      { path: 'guide', Component: WorkflowGuide },
    ],
  },
]);