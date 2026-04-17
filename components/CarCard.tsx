'use client';

import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'framer-motion';
import { useState } from 'react';
import { GitCompare, Zap, Fuel, Star } from 'lucide-react';
import { Car } from '@/types/car';
import { cn, formatPriceRange, fuelTypeColors } from '@/lib/utils';
import { useCompare } from './CompareContext';
import FavoriteButton from './FavoriteButton';
import { toast } from './Toaster';

interface CarCardProps {
  car: Car;
  index?: number;
}

export default function CarCard({ car, index = 0 }: CarCardProps) {
  const [imgLoaded, setImgLoaded] = useState(false);
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();
  const inCompare = isInCompare(car.id);

  const handleCompare = (e: React.MouseEvent) => {
    e.preventDefault();
    if (inCompare) {
      removeFromCompare(car.id);
      toast(`${car.name} removed from compare`, 'info');
    } else {
      addToCompare(car);
      toast(`${car.name} added to compare`, 'success');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3, delay: index * 0.04, ease: 'easeOut' }}
      className="car-card group"
    >
      <Link href={`/car/${car.id}`} className="block">
        <div className="bg-[hsl(var(--surface-raised))] rounded-2xl overflow-hidden
          border border-[hsl(var(--border))] shadow-card hover:shadow-card-hover
          transition-shadow duration-300">

          {/* Image */}
          <div className="relative aspect-[16/10] overflow-hidden bg-[hsl(var(--surface-overlay))]">
            {!imgLoaded && (
              <div className="absolute inset-0 skeleton" />
            )}
            <Image
              src={car.image}
              alt={car.name}
              fill
              sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
              className={cn(
                'object-cover transition-all duration-500 group-hover:scale-105',
                imgLoaded ? 'opacity-100' : 'opacity-0'
              )}
              onLoad={() => setImgLoaded(true)}
              loading="lazy"
            />

            {/* Overlay actions */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent
              opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

            {/* Top badges */}
            <div className="absolute top-3 left-3 flex items-center gap-2">
              <span className={cn(
                'px-2.5 py-1 rounded-full text-xs font-semibold',
                fuelTypeColors[car.fuel_type]
              )}>
                {car.fuel_type === 'Electric' ? '⚡' : car.fuel_type === 'Hybrid' ? '🌿' : '⛽'} {car.fuel_type}
              </span>
            </div>

            {/* Top right actions */}
            <div className="absolute top-3 right-3 flex items-center gap-1.5
              opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <button
                onClick={handleCompare}
                className={cn(
                  'w-8 h-8 rounded-full flex items-center justify-center backdrop-blur-sm transition-all',
                  inCompare
                    ? 'bg-[hsl(var(--accent))] text-white'
                    : 'bg-black/30 text-white hover:bg-black/50'
                )}
                title="Add to compare"
              >
                <GitCompare size={14} />
              </button>
              <FavoriteButton car={car} compact />
            </div>

            {/* Rating */}
            <div className="absolute bottom-3 right-3 flex items-center gap-1
              bg-black/40 backdrop-blur-sm rounded-full px-2 py-1
              opacity-0 group-hover:opacity-100 transition-opacity duration-200">
              <Star size={11} className="text-yellow-400 fill-yellow-400" />
              <span className="text-white text-xs font-semibold">{car.rating}</span>
            </div>
          </div>

          {/* Content */}
          <div className="p-4">
            <div className="flex items-start justify-between gap-2 mb-2">
              <div>
                <p className="text-xs font-medium text-[hsl(var(--text-muted))] uppercase tracking-wider mb-0.5">
                  {car.brand}
                </p>
                <h3 className="font-semibold text-[hsl(var(--text-primary))] leading-tight text-[15px]"
                  style={{ fontFamily: 'Syne, sans-serif' }}>
                  {car.name}
                </h3>
              </div>
            </div>

            {/* Specs row */}
            <div className="flex items-center gap-3 mb-3">
              <div className="flex items-center gap-1 text-xs text-[hsl(var(--text-muted))]">
                <Zap size={11} className="text-[hsl(var(--accent))]" />
                <span>{car.horsepower} hp</span>
              </div>
              <div className="w-px h-3 bg-[hsl(var(--border))]" />
              <div className="flex items-center gap-1 text-xs text-[hsl(var(--text-muted))]">
                <span>{car.acceleration}</span>
              </div>
              <div className="w-px h-3 bg-[hsl(var(--border))]" />
              <div className="flex items-center gap-1 text-xs text-[hsl(var(--text-muted))]">
                <span>{car.body_style}</span>
              </div>
            </div>

            {/* Price */}
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs text-[hsl(var(--text-muted))] mb-0.5">Starting from</p>
                <p className="text-base font-bold text-[hsl(var(--text-primary))]"
                  style={{ fontFamily: 'Syne, sans-serif' }}>
                  {formatPriceRange(car.price_min, car.price_max)}
                </p>
              </div>
              <div className="text-xs text-[hsl(var(--accent))] font-medium
                group-hover:translate-x-1 transition-transform duration-200">
                View →
              </div>
            </div>
          </div>
        </div>
      </Link>
    </motion.div>
  );
}

// Skeleton loader version
export function CarCardSkeleton() {
  return (
    <div className="bg-[hsl(var(--surface-raised))] rounded-2xl overflow-hidden
      border border-[hsl(var(--border))]">
      <div className="aspect-[16/10] skeleton" />
      <div className="p-4 space-y-3">
        <div className="space-y-1.5">
          <div className="h-3 skeleton rounded-full w-16" />
          <div className="h-4 skeleton rounded-full w-32" />
        </div>
        <div className="flex gap-3">
          <div className="h-3 skeleton rounded-full w-14" />
          <div className="h-3 skeleton rounded-full w-16" />
          <div className="h-3 skeleton rounded-full w-12" />
        </div>
        <div className="h-4 skeleton rounded-full w-36" />
      </div>
    </div>
  );
}
