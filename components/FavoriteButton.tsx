'use client';

import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Heart } from 'lucide-react';
import { Car } from '@/types/car';
import { toggleFavorite, isFavorite } from '@/lib/storage';
import { cn } from '@/lib/utils';
import { toast } from './Toaster';

interface FavoriteButtonProps {
  car: Car;
  compact?: boolean;
}

export default function FavoriteButton({ car, compact = false }: FavoriteButtonProps) {
  const [isFav, setIsFav] = useState(false);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    isFavorite(car.id).then(v => {
      setIsFav(v);
      setLoading(false);
    });
  }, [car.id]);

  const handleToggle = async (e: React.MouseEvent) => {
    e.preventDefault();
    const next = await toggleFavorite(car);
    setIsFav(next);
    toast(
      next ? `${car.name} saved to favorites` : `${car.name} removed from favorites`,
      next ? 'success' : 'info'
    );
  };

  if (compact) {
    return (
      <button
        onClick={handleToggle}
        disabled={loading}
        className={cn(
          'w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm transition-all',
          isFav
            ? 'bg-red-500 text-white'
            : 'bg-black/30 text-white hover:bg-black/50'
        )}
        title={isFav ? 'Remove from favorites' : 'Add to favorites'}
      >
        <Heart size={14} className={isFav ? 'fill-white' : ''} />
      </button>
    );
  }

  return (
    <motion.button
      onClick={handleToggle}
      disabled={loading}
      whileTap={{ scale: 0.9 }}
      className={cn(
        'flex items-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition-all duration-200',
        isFav
          ? 'bg-red-50 text-red-600 border border-red-200 hover:bg-red-100 dark:bg-red-900/20 dark:text-red-400 dark:border-red-800'
          : 'bg-[hsl(var(--surface-overlay))] text-[hsl(var(--text-secondary))] border border-[hsl(var(--border))] hover:border-red-300 hover:text-red-500'
      )}
    >
      <motion.div
        animate={{ scale: isFav ? [1, 1.3, 1] : 1 }}
        transition={{ duration: 0.3 }}
      >
        <Heart size={16} className={isFav ? 'fill-current' : ''} />
      </motion.div>
      {isFav ? 'Saved' : 'Save car'}
    </motion.button>
  );
}
