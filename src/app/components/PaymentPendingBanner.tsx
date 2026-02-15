import { useEffect } from 'react';
import { useApp } from '../context/AppContext';
import { Loader2, CheckCircle2 } from 'lucide-react';

export function PaymentPendingBanner() {
  const { paymentPending, setPaymentPending } = useApp();

  useEffect(() => {
    if (paymentPending) {
      // Simulate webhook verification completing
      const timer = setTimeout(() => {
        setPaymentPending(false);
      }, 5000);
      return () => clearTimeout(timer);
    }
  }, [paymentPending, setPaymentPending]);

  if (!paymentPending) {
    return null;
  }

  return (
    <div className="bg-blue-600 text-white py-3 px-6">
      <div className="max-w-7xl mx-auto flex items-center justify-center gap-3">
        <Loader2 className="size-5 animate-spin" />
        <span className="font-semibold">
          Payment confirmed. Final verification in progress...
        </span>
        <CheckCircle2 className="size-5" />
      </div>
    </div>
  );
}
