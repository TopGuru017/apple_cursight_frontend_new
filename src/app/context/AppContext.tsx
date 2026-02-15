import React, { createContext, useContext, useState, ReactNode } from 'react';

export type PlanType = 'free' | 'individual' | 'pro' | 'team';

interface User {
  email: string;
  plan: PlanType;
}

interface AppContextType {
  user: User | null;
  signIn: (email: string, password: string) => void;
  signUp: (email: string, password: string) => void;
  signOut: () => void;
  upgradePlan: (plan: PlanType) => void;
  historyEnabled: boolean;
  setHistoryEnabled: (enabled: boolean) => void;
  deletionScheduled: boolean;
  scheduleDeletion: () => void;
  cancelDeletion: () => void;
  deletionTimeLeft: string;
  paymentPending: boolean;
  setPaymentPending: (pending: boolean) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [historyEnabled, setHistoryEnabled] = useState(false);
  const [deletionScheduled, setDeletionScheduled] = useState(false);
  const [deletionTimeLeft, setDeletionTimeLeft] = useState('48h 00m');
  const [paymentPending, setPaymentPending] = useState(false);

  const signIn = (email: string, _password: string) => {
    setUser({ email, plan: 'free' });
  };

  const signUp = (email: string, _password: string) => {
    setUser({ email, plan: 'free' });
  };

  const signOut = () => {
    setUser(null);
    setHistoryEnabled(false);
    setDeletionScheduled(false);
  };

  const upgradePlan = (plan: PlanType) => {
    if (user) {
      setUser({ ...user, plan });
    }
  };

  const scheduleDeletion = () => {
    setDeletionScheduled(true);
    setDeletionTimeLeft('47h 59m');
  };

  const cancelDeletion = () => {
    setDeletionScheduled(false);
  };

  return (
    <AppContext.Provider
      value={{
        user,
        signIn,
        signUp,
        signOut,
        upgradePlan,
        historyEnabled,
        setHistoryEnabled,
        deletionScheduled,
        scheduleDeletion,
        cancelDeletion,
        deletionTimeLeft,
        paymentPending,
        setPaymentPending,
      }}
    >
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}
