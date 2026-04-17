'use client';

import React, { createContext, useContext, useState, useCallback, useEffect } from 'react';
import { Car } from '@/types/car';

interface CompareContextType {
  compareList: Car[];
  addToCompare: (car: Car) => void;
  removeFromCompare: (carId: string) => void;
  isInCompare: (carId: string) => boolean;
  clearCompare: () => void;
}

const CompareContext = createContext<CompareContextType | null>(null);

export function CompareProvider({ children }: { children: React.ReactNode }) {
  const [compareList, setCompareList] = useState<Car[]>([]);

  useEffect(() => {
    const stored = localStorage.getItem('autovault-compare');
    if (stored) {
      try {
        setCompareList(JSON.parse(stored));
      } catch {}
    }
  }, []);

  const persist = (list: Car[]) => {
    localStorage.setItem('autovault-compare', JSON.stringify(list));
  };

  const addToCompare = useCallback((car: Car) => {
    setCompareList(prev => {
      if (prev.find(c => c.id === car.id)) return prev;
      if (prev.length >= 3) {
        const next = [...prev.slice(1), car];
        persist(next);
        return next;
      }
      const next = [...prev, car];
      persist(next);
      return next;
    });
  }, []);

  const removeFromCompare = useCallback((carId: string) => {
    setCompareList(prev => {
      const next = prev.filter(c => c.id !== carId);
      persist(next);
      return next;
    });
  }, []);

  const isInCompare = useCallback((carId: string) => {
    return compareList.some(c => c.id === carId);
  }, [compareList]);

  const clearCompare = useCallback(() => {
    setCompareList([]);
    localStorage.removeItem('autovault-compare');
  }, []);

  return (
    <CompareContext.Provider value={{ compareList, addToCompare, removeFromCompare, isInCompare, clearCompare }}>
      {children}
    </CompareContext.Provider>
  );
}

export function useCompare() {
  const ctx = useContext(CompareContext);
  if (!ctx) throw new Error('useCompare must be used within CompareProvider');
  return ctx;
}
