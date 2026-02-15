import { Outlet } from 'react-router';
import { Header } from './Header';
import { Footer } from './Footer';
import { DeletionBanner } from './DeletionBanner';
import { PaymentPendingBanner } from './PaymentPendingBanner';

export function Layout() {
  return (
    <div className="flex flex-col min-h-screen">
      <DeletionBanner />
      <PaymentPendingBanner />
      <Header />
      <main className="flex-1">
        <Outlet />
      </main>
      <Footer />
    </div>
  );
}
