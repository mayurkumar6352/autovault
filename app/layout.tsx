'use client';

import './globals.css';
import { ThemeProvider } from 'next-themes';
import { useEffect } from 'react';
import Navbar from '@/components/Navbar';
import { CompareProvider } from '@/components/CompareContext';
import { Toaster } from '@/components/Toaster';

function PWARegistrar() {
  useEffect(() => {
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').catch(() => {});
    }
  }, []);
  return null;
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <meta charSet="utf-8" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <meta name="theme-color" content="#3b6ef0" />
        <meta name="description" content="AutoVault – Browse, compare and save your dream cars. A premium car explorer app." />
        <meta name="apple-mobile-web-app-capable" content="yes" />
        <meta name="apple-mobile-web-app-status-bar-style" content="default" />
        <meta name="apple-mobile-web-app-title" content="AutoVault" />
        <link rel="manifest" href="/manifest.json" />
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=DM+Sans:ital,opsz,wght@0,9..40,300;0,9..40,400;0,9..40,500;0,9..40,600;0,9..40,700;1,9..40,400&family=Syne:wght@400;500;600;700;800&display=swap"
          rel="stylesheet"
        />
        <title>AutoVault – Premium Car Explorer</title>
      </head>
      <body>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange={false}
        >
          <CompareProvider>
            <PWARegistrar />
            <div className="min-h-screen bg-[hsl(var(--surface))]">
              <Navbar />
              <main className="pt-16">
                {children}
              </main>
            </div>
            <Toaster />
          </CompareProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
