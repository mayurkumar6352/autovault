'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion, AnimatePresence } from 'framer-motion';
import { useState, useEffect } from 'react';
import { Car, Heart, GitCompare, Menu, X, Zap } from 'lucide-react';
import ThemeToggle from './ThemeToggle';
import { useCompare } from './CompareContext';
import { cn } from '@/lib/utils';

const navLinks = [
  { href: '/', label: 'Explore', icon: Car },
  { href: '/compare', label: 'Compare', icon: GitCompare },
  { href: '/favorites', label: 'Saved', icon: Heart },
];

export default function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const { compareList } = useCompare();

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 12);
    window.addEventListener('scroll', handler, { passive: true });
    return () => window.removeEventListener('scroll', handler);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [pathname]);

  return (
    <>
      <motion.header
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ duration: 0.4, ease: 'easeOut' }}
        className={cn(
          'fixed top-0 inset-x-0 z-40 transition-all duration-300',
          scrolled
            ? 'bg-[hsl(var(--surface-raised)/0.85)] backdrop-blur-xl border-b border-[hsl(var(--border))] shadow-card'
            : 'bg-transparent'
        )}
      >
        <nav className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-2.5 group">
            <div className="w-8 h-8 rounded-lg bg-[hsl(var(--accent))] flex items-center justify-center
              group-hover:scale-105 transition-transform duration-200">
              <Zap size={16} className="text-white fill-white" />
            </div>
            <span className="font-display font-700 text-lg tracking-tight text-[hsl(var(--text-primary))]"
              style={{ fontFamily: 'Syne, sans-serif', fontWeight: 700 }}>
              AutoVault
            </span>
          </Link>

          {/* Desktop Nav */}
          <div className="hidden md:flex items-center gap-1">
            {navLinks.map(({ href, label, icon: Icon }) => {
              const active = pathname === href;
              return (
                <Link
                  key={href}
                  href={href}
                  className={cn(
                    'relative flex items-center gap-2 px-4 py-2 rounded-lg text-sm font-medium transition-all duration-200',
                    active
                      ? 'text-[hsl(var(--accent))]'
                      : 'text-[hsl(var(--text-secondary))] hover:text-[hsl(var(--text-primary))] hover:bg-[hsl(var(--surface-overlay))]'
                  )}
                >
                  <Icon size={16} />
                  {label}
                  {href === '/compare' && compareList.length > 0 && (
                    <span className="absolute -top-1 -right-1 w-4 h-4 rounded-full bg-[hsl(var(--accent))]
                      text-white text-[10px] font-bold flex items-center justify-center">
                      {compareList.length}
                    </span>
                  )}
                  {active && (
                    <motion.div
                      layoutId="nav-indicator"
                      className="absolute inset-0 bg-[hsl(var(--accent)/0.08)] rounded-lg -z-10"
                      transition={{ type: 'spring', bounce: 0.2, duration: 0.3 }}
                    />
                  )}
                </Link>
              );
            })}
          </div>

          {/* Right actions */}
          <div className="flex items-center gap-2">
            <ThemeToggle />
            <button
              onClick={() => setMobileOpen(v => !v)}
              className="md:hidden p-2 rounded-lg text-[hsl(var(--text-secondary))]
                hover:bg-[hsl(var(--surface-overlay))] transition-colors"
            >
              {mobileOpen ? <X size={20} /> : <Menu size={20} />}
            </button>
          </div>
        </nav>
      </motion.header>

      {/* Mobile menu */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
            className="fixed top-16 inset-x-0 z-30 md:hidden
              bg-[hsl(var(--surface-raised))] border-b border-[hsl(var(--border))]
              shadow-elevated px-4 py-4"
          >
            <div className="flex flex-col gap-1">
              {navLinks.map(({ href, label, icon: Icon }) => {
                const active = pathname === href;
                return (
                  <Link
                    key={href}
                    href={href}
                    className={cn(
                      'flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all',
                      active
                        ? 'bg-[hsl(var(--accent)/0.1)] text-[hsl(var(--accent))]'
                        : 'text-[hsl(var(--text-secondary))] hover:bg-[hsl(var(--surface-overlay))]'
                    )}
                  >
                    <Icon size={18} />
                    {label}
                    {href === '/compare' && compareList.length > 0 && (
                      <span className="ml-auto w-5 h-5 rounded-full bg-[hsl(var(--accent))]
                        text-white text-[11px] font-bold flex items-center justify-center">
                        {compareList.length}
                      </span>
                    )}
                  </Link>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
