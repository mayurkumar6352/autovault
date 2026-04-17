'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import Image from 'next/image';
import { Heart, Trash2, ArrowLeft, ExternalLink, GitCompare, Car as CarIcon } from 'lucide-react';
import { Car } from '@/types/car';
import { getFavorites, removeFavorite } from '@/lib/storage';
import { cn, formatPriceRange, fuelTypeColors } from '@/lib/utils';
import { useCompare } from '@/components/CompareContext';
import { toast } from '@/components/Toaster';

function FavCardSkeleton() {
  return (
    <div className="bg-[hsl(var(--surface-raised))] rounded-2xl overflow-hidden border border-[hsl(var(--border))]">
      <div className="aspect-[16/9] skeleton" />
      <div className="p-4 space-y-2">
        <div className="h-3 skeleton rounded-full w-16" />
        <div className="h-4 skeleton rounded-full w-32" />
        <div className="h-3 skeleton rounded-full w-24" />
      </div>
    </div>
  );
}

export default function FavoritesPage() {
  const [favorites, setFavorites] = useState<Car[]>([]);
  const [loading, setLoading] = useState(true);
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();

  useEffect(() => {
    getFavorites().then(favs => {
      setFavorites(favs);
      setLoading(false);
    });
  }, []);

  const handleRemove = async (car: Car) => {
    await removeFavorite(car.id);
    setFavorites(prev => prev.filter(c => c.id !== car.id));
    toast(`${car.name} removed from favorites`, 'info');
  };

  const handleCompare = (car: Car) => {
    if (isInCompare(car.id)) {
      removeFromCompare(car.id);
      toast(`${car.name} removed from compare`, 'info');
    } else {
      addToCompare(car);
      toast(`${car.name} added to compare`, 'success');
    }
  };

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

          <div className="flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-red-50 dark:bg-red-900/20 flex items-center justify-center">
                <Heart size={20} className="text-red-500 fill-red-500" />
              </div>
              <div>
                <h1 className="text-2xl md:text-3xl font-bold text-[hsl(var(--text-primary))]"
                  style={{ fontFamily: 'Syne, sans-serif' }}>
                  Saved Cars
                </h1>
                <p className="text-sm text-[hsl(var(--text-muted))]">
                  {loading ? '…' : `${favorites.length} car${favorites.length !== 1 ? 's' : ''}`} saved offline
                </p>
              </div>
            </div>

            {favorites.length > 0 && (
              <Link
                href="/compare"
                className="hidden sm:flex items-center gap-2 px-4 py-2 rounded-xl text-sm font-medium
                  border border-[hsl(var(--border))] text-[hsl(var(--text-secondary))]
                  hover:border-[hsl(var(--border-strong))] hover:text-[hsl(var(--text-primary))] transition-all"
              >
                <GitCompare size={15} />
                Compare
              </Link>
            )}
          </div>
        </motion.div>

        {/* Offline indicator */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-6 px-4 py-3 rounded-xl bg-[hsl(var(--surface-raised))]
            border border-[hsl(var(--border))] flex items-center gap-3"
        >
          <div className="w-2 h-2 rounded-full bg-green-500 flex-shrink-0" />
          <p className="text-xs text-[hsl(var(--text-muted))]">
            Favorites are saved locally using IndexedDB — they're available even when offline.
          </p>
        </motion.div>

        {/* Loading state */}
        {loading && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            {[...Array(4)].map((_, i) => <FavCardSkeleton key={i} />)}
          </div>
        )}

        {/* Empty state */}
        {!loading && favorites.length === 0 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-32 text-center"
          >
            <div className="w-20 h-20 rounded-3xl bg-[hsl(var(--surface-raised))] border border-[hsl(var(--border))]
              flex items-center justify-center mb-5 shadow-card">
              <Heart size={32} className="text-[hsl(var(--text-muted))]" />
            </div>
            <h2 className="text-xl font-bold text-[hsl(var(--text-primary))] mb-2"
              style={{ fontFamily: 'Syne, sans-serif' }}>
              No saved cars yet
            </h2>
            <p className="text-[hsl(var(--text-muted))] text-sm mb-6 max-w-xs">
              Browse our collection and tap the heart icon to save cars for offline viewing.
            </p>
            <Link
              href="/"
              className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-sm font-medium
                bg-[hsl(var(--accent))] text-white hover:bg-[hsl(var(--accent-hover))] transition-colors"
            >
              <CarIcon size={15} />
              Browse Cars
            </Link>
          </motion.div>
        )}

        {/* Favorites grid */}
        {!loading && favorites.length > 0 && (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
            <AnimatePresence>
              {favorites.map((car, i) => (
                <motion.div
                  key={car.id}
                  initial={{ opacity: 0, y: 20, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.9, transition: { duration: 0.2 } }}
                  transition={{ delay: i * 0.06, duration: 0.3 }}
                  layout
                  className="car-card group"
                >
                  <div className="bg-[hsl(var(--surface-raised))] rounded-2xl overflow-hidden
                    border border-[hsl(var(--border))] shadow-card hover:shadow-card-hover
                    transition-shadow duration-300">

                    {/* Image */}
                    <div className="relative aspect-[16/10] overflow-hidden bg-[hsl(var(--surface-overlay))]">
                      <Image
                        src={car.image}
                        alt={car.name}
                        fill
                        sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                        className="object-cover transition-transform duration-500 group-hover:scale-105"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent
                        opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                      {/* Fuel badge */}
                      <div className="absolute top-2.5 left-2.5">
                        <span className={cn(
                          'px-2 py-0.5 rounded-full text-[11px] font-semibold',
                          fuelTypeColors[car.fuel_type]
                        )}>
                          {car.fuel_type}
                        </span>
                      </div>

                      {/* Action buttons */}
                      <div className="absolute top-2.5 right-2.5 flex gap-1.5
                        opacity-0 group-hover:opacity-100 transition-opacity duration-200">
                        <button
                          onClick={() => handleCompare(car)}
                          className={cn(
                            'w-7 h-7 rounded-full flex items-center justify-center backdrop-blur-sm transition-all text-white',
                            isInCompare(car.id)
                              ? 'bg-[hsl(var(--accent))]'
                              : 'bg-black/40 hover:bg-black/60'
                          )}
                          title="Compare"
                        >
                          <GitCompare size={13} />
                        </button>
                        <button
                          onClick={() => handleRemove(car)}
                          className="w-7 h-7 rounded-full bg-black/40 backdrop-blur-sm
                            text-white flex items-center justify-center hover:bg-red-500 transition-all"
                          title="Remove from favorites"
                        >
                          <Trash2 size={13} />
                        </button>
                      </div>
                    </div>

                    {/* Card body */}
                    <div className="p-4">
                      <p className="text-xs text-[hsl(var(--text-muted))] font-medium mb-0.5">{car.brand}</p>
                      <h3 className="font-semibold text-[hsl(var(--text-primary))] text-[15px] mb-1"
                        style={{ fontFamily: 'Syne, sans-serif' }}>
                        {car.name}
                      </h3>
                      <p className="text-sm font-bold text-[hsl(var(--text-primary))] mb-3">
                        {formatPriceRange(car.price_min, car.price_max)}
                      </p>

                      {/* Quick specs */}
                      <div className="flex items-center gap-3 text-xs text-[hsl(var(--text-muted))] mb-4">
                        <span>{car.horsepower} hp</span>
                        <span className="w-px h-3 bg-[hsl(var(--border))]" />
                        <span>{car.acceleration}</span>
                        <span className="w-px h-3 bg-[hsl(var(--border))]" />
                        <span>{car.drive_type}</span>
                      </div>

                      {/* Actions */}
                      <div className="flex gap-2">
                        <Link
                          href={`/car/${car.id}`}
                          className="flex-1 flex items-center justify-center gap-1.5 px-3 py-2 rounded-lg
                            bg-[hsl(var(--accent))] text-white text-xs font-medium
                            hover:bg-[hsl(var(--accent-hover))] transition-colors"
                        >
                          <ExternalLink size={12} />
                          Details
                        </Link>
                        <button
                          onClick={() => handleRemove(car)}
                          className="px-3 py-2 rounded-lg border border-[hsl(var(--border))]
                            text-[hsl(var(--text-muted))] hover:border-red-300 hover:text-red-500
                            transition-all text-xs flex items-center gap-1.5"
                        >
                          <Trash2 size={12} />
                          Remove
                        </button>
                      </div>
                    </div>
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        )}
      </div>
    </div>
  );
}
