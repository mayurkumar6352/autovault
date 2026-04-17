'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { GitCompare, Plus, X, ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { useCompare } from '@/components/CompareContext';
import CompareTable from '@/components/CompareTable';
import { cars } from '@/lib/data';
import { cn } from '@/lib/utils';

export default function ComparePage() {
  const { compareList, addToCompare, removeFromCompare, clearCompare, isInCompare } = useCompare();
  const [showPicker, setShowPicker] = useState(false);
  const [search, setSearch] = useState('');

  const availableCars = cars.filter(c =>
    !isInCompare(c.id) &&
    (search === '' ||
      c.name.toLowerCase().includes(search.toLowerCase()) ||
      c.brand.toLowerCase().includes(search.toLowerCase()))
  );

  return (
    <div className="min-h-screen pb-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-sm text-[hsl(var(--text-muted))]
              hover:text-[hsl(var(--text-primary))] transition-colors group mb-6"
          >
            <ArrowLeft size={15} className="group-hover:-translate-x-1 transition-transform" />
            Back to listings
          </Link>
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div>
              <div className="flex items-center gap-2.5 mb-2">
                <div className="w-9 h-9 rounded-xl bg-[hsl(var(--accent)/0.1)] flex items-center justify-center">
                  <GitCompare size={18} className="text-[hsl(var(--accent))]" />
                </div>
                <h1 className="text-2xl md:text-3xl font-bold text-[hsl(var(--text-primary))]"
                  style={{ fontFamily: 'Syne, sans-serif' }}>
                  Compare Cars
                </h1>
              </div>
              <p className="text-[hsl(var(--text-muted))] text-sm">
                Select up to 3 cars to compare side-by-side
              </p>
            </div>
            <div className="flex items-center gap-2">
              {compareList.length > 0 && (
                <button
                  onClick={clearCompare}
                  className="px-4 py-2 rounded-xl text-sm text-[hsl(var(--text-muted))]
                    hover:text-[hsl(var(--text-primary))] hover:bg-[hsl(var(--surface-overlay))]
                    transition-all border border-[hsl(var(--border))]"
                >
                  Clear all
                </button>
              )}
              {compareList.length < 3 && (
                <button
                  onClick={() => setShowPicker(true)}
                  className="flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium
                    bg-[hsl(var(--accent))] text-white hover:bg-[hsl(var(--accent-hover))] transition-colors"
                >
                  <Plus size={15} />
                  Add Car
                </button>
              )}
            </div>
          </div>
        </motion.div>

        {/* Empty state */}
        {compareList.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-32 text-center"
          >
            <div className="w-20 h-20 rounded-3xl bg-[hsl(var(--surface-raised))] border border-[hsl(var(--border))]
              flex items-center justify-center mb-5 shadow-card">
              <GitCompare size={32} className="text-[hsl(var(--text-muted))]" />
            </div>
            <h2 className="text-xl font-bold text-[hsl(var(--text-primary))] mb-2"
              style={{ fontFamily: 'Syne, sans-serif' }}>
              Nothing to compare yet
            </h2>
            <p className="text-[hsl(var(--text-muted))] text-sm mb-6 max-w-xs">
              Add cars from the listings page or use the button above to start comparing.
            </p>
            <div className="flex gap-3">
              <button
                onClick={() => setShowPicker(true)}
                className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium
                  bg-[hsl(var(--accent))] text-white hover:bg-[hsl(var(--accent-hover))] transition-colors"
              >
                <Plus size={15} />
                Add First Car
              </button>
              <Link
                href="/"
                className="px-5 py-2.5 rounded-xl text-sm font-medium border border-[hsl(var(--border))]
                  text-[hsl(var(--text-secondary))] hover:border-[hsl(var(--border-strong))] transition-all"
              >
                Browse Cars
              </Link>
            </div>
          </motion.div>
        ) : (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            {/* Add slot if < 3 */}
            {compareList.length < 3 && (
              <div className="mb-6">
                <button
                  onClick={() => setShowPicker(true)}
                  className={cn(
                    'w-full md:w-64 h-32 rounded-2xl border-2 border-dashed border-[hsl(var(--border))]',
                    'flex flex-col items-center justify-center gap-2',
                    'text-[hsl(var(--text-muted))] hover:border-[hsl(var(--accent))]',
                    'hover:text-[hsl(var(--accent))] hover:bg-[hsl(var(--accent)/0.04)]',
                    'transition-all duration-200'
                  )}
                >
                  <Plus size={22} />
                  <span className="text-sm font-medium">Add another car</span>
                  <span className="text-xs opacity-70">{3 - compareList.length} slot{3 - compareList.length !== 1 ? 's' : ''} remaining</span>
                </button>
              </div>
            )}

            <CompareTable cars={compareList} onRemove={removeFromCompare} />
          </motion.div>
        )}
      </div>

      {/* Car picker modal */}
      <AnimatePresence>
        {showPicker && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-end sm:items-center justify-center
              bg-black/50 backdrop-blur-sm p-4"
            onClick={e => e.target === e.currentTarget && setShowPicker(false)}
          >
            <motion.div
              initial={{ opacity: 0, y: 32, scale: 0.96 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 16, scale: 0.97 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              className="w-full max-w-2xl bg-[hsl(var(--surface-raised))] rounded-3xl
                border border-[hsl(var(--border))] shadow-elevated overflow-hidden
                max-h-[80vh] flex flex-col"
            >
              <div className="flex items-center justify-between px-5 py-4 border-b border-[hsl(var(--border))]">
                <h3 className="font-bold text-[hsl(var(--text-primary))]"
                  style={{ fontFamily: 'Syne, sans-serif' }}>
                  Choose a Car
                </h3>
                <button
                  onClick={() => setShowPicker(false)}
                  className="w-8 h-8 rounded-lg hover:bg-[hsl(var(--surface-overlay))]
                    flex items-center justify-center text-[hsl(var(--text-muted))]
                    hover:text-[hsl(var(--text-primary))] transition-all"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="px-5 py-3 border-b border-[hsl(var(--border))]">
                <input
                  type="text"
                  placeholder="Search cars…"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  autoFocus
                  className="w-full px-3 py-2 rounded-xl text-sm
                    bg-[hsl(var(--surface-overlay))] border border-[hsl(var(--border))]
                    text-[hsl(var(--text-primary))] placeholder:text-[hsl(var(--text-muted))]
                    focus:outline-none focus:border-[hsl(var(--accent))] transition-all"
                />
              </div>

              <div className="overflow-y-auto flex-1">
                {availableCars.length === 0 ? (
                  <div className="py-12 text-center text-[hsl(var(--text-muted))] text-sm">
                    No cars found
                  </div>
                ) : (
                  <div className="p-3 space-y-1">
                    {availableCars.map(car => (
                      <button
                        key={car.id}
                        onClick={() => {
                          addToCompare(car);
                          setShowPicker(false);
                          setSearch('');
                        }}
                        className="w-full flex items-center gap-3 p-3 rounded-xl
                          hover:bg-[hsl(var(--surface-overlay))] transition-all text-left group"
                      >
                        <div className="relative w-16 h-10 rounded-lg overflow-hidden flex-shrink-0
                          bg-[hsl(var(--surface-overlay))]">
                          <Image src={car.image} alt={car.name} fill className="object-cover" sizes="64px" />
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-[hsl(var(--text-muted))]">{car.brand}</p>
                          <p className="text-sm font-semibold text-[hsl(var(--text-primary))] truncate">
                            {car.name}
                          </p>
                        </div>
                        <div className="text-xs text-[hsl(var(--text-muted))] group-hover:text-[hsl(var(--accent))]
                          transition-colors font-medium">
                          Add →
                        </div>
                      </button>
                    ))}
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
