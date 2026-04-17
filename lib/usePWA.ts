'use client';

import { useEffect } from 'react';

export function usePWA() {
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker
        .register('/sw.js')
        .then((reg) => {
          console.log('[AutoVault] Service Worker registered:', reg.scope);
        })
        .catch((err) => {
          console.error('[AutoVault] Service Worker registration failed:', err);
        });
    }
  }, []);
}
