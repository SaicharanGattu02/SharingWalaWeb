'use client';

import React from 'react';
import { ThemeProvider } from '@/lib/sw/theme';
import { AuthProvider } from '@/lib/sw/auth';
import { ToastProvider } from '@/components/sw/ui';
import { KycProvider } from '@/components/stays/Kyc';
import { analytics } from '@/lib/firebase';

export function Providers({ children }: { children: React.ReactNode }) {
  // Start Firebase Analytics once; GA4 tracks page changes from browser history itself.
  React.useEffect(() => {
    void analytics();
  }, []);

  return (
    <ThemeProvider>
      <ToastProvider>
        <AuthProvider>
          <KycProvider>{children}</KycProvider>
        </AuthProvider>
      </ToastProvider>
    </ThemeProvider>
  );
}
