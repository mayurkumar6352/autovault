'use client';

import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { X, ExternalLink, Star, Zap, Gauge, Fuel, Car as CarIcon } from 'lucide-react';
import { Car } from '@/types/car';
import { cn, formatPriceRange, fuelTypeColors } from '@/lib/utils';

interface CompareTableProps {
  cars: Car[];
  onRemove: (id: string) => void;
}

interface SpecRow {
  label: string;
  key: keyof Car;
  format?: (v: unknown, car: Car) => string;
  highlight?: boolean;
}

const specRows: SpecRow[] = [
  { label: 'Price Range', key: 'price_min', format: (_, car) => formatPriceRange(car.price_min, car.price_max), highlight: true },
  { label: 'Fuel Type', key: 'fuel_type' },
  { label: 'Engine', key: 'engine' },
  { label: 'Horsepower', key: 'horsepower', format: v => `${v} hp`, highlight: true },
  { label: 'Torque', key: 'torque', format: v => `${v} lb-ft` },
  { label: '0-60 mph', key: 'acceleration', highlight: true },
  { label: 'Top Speed', key: 'top_speed', format: v => `${v} mph` },
  { label: 'Mileage / Range', key: 'mileage' },
  { label: 'Transmission', key: 'transmission' },
  { label: 'Drive Type', key: 'drive_type' },
  { label: 'Body Style', key: 'body_style' },
  { label: 'Seats', key: 'seats', format: v => `${v} seats` },
  { label: 'Rating', key: 'rating', format: v => `${v} / 5.0` },
  { label: 'Year', key: 'year' },
];

function getBestIndex(cars: Car[], key: keyof Car, higher = true): number {
  const vals = cars.map(c => Number(c[key]));
  if (vals.some(isNaN)) return -1;
  const best = higher ? Math.max(...vals) : Math.min(...vals);
  return vals.indexOf(best);
}

export default function CompareTable({ cars, onRemove }: CompareTableProps) {
  const bestHP = getBestIndex(cars, 'horsepower');
  const bestPrice = getBestIndex(cars, 'price_min', false);
  const bestRating = getBestIndex(cars, 'rating');

  return (
    <div className="w-full overflow-x-auto">
      <div className="min-w-[600px]">
        {/* Header row with car images/info */}
        <div className={cn(
          'grid gap-4 mb-6',
          cars.length === 2 ? 'grid-cols-2' : 'grid-cols-3'
        )}>
          {cars.map((car, i) => (
            <motion.div
              key={car.id}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.08 }}
              className="bg-[hsl(var(--surface-raised))] rounded-2xl overflow-hidden
                border border-[hsl(var(--border))] relative group"
            >
              {/* Remove button */}
              <button
                onClick={() => onRemove(car.id)}
                className="absolute top-2 right-2 z-10 w-7 h-7 rounded-full
                  bg-black/40 text-white flex items-center justify-center
                  opacity-0 group-hover:opacity-100 transition-opacity hover:bg-black/60"
              >
                <X size={13} />
              </button>

              {/* Image */}
              <div className="relative aspect-[16/9] bg-[hsl(var(--surface-overlay))]">
                <Image
                  src={car.image}
                  alt={car.name}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 50vw, 33vw"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/40 via-transparent to-transparent" />
                <div className="absolute bottom-2 left-2 flex gap-1.5">
                  {i === bestHP && (
                    <span className="px-2 py-0.5 rounded-full bg-blue-500 text-white text-[10px] font-bold flex items-center gap-1">
                      <Zap size={9} /> Best HP
                    </span>
                  )}
                  {i === bestPrice && (
                    <span className="px-2 py-0.5 rounded-full bg-green-500 text-white text-[10px] font-bold">
                      Best Value
                    </span>
                  )}
                  {i === bestRating && (
                    <span className="px-2 py-0.5 rounded-full bg-yellow-500 text-white text-[10px] font-bold flex items-center gap-1">
                      <Star size={9} /> Top Rated
                    </span>
                  )}
                </div>
              </div>

              {/* Car name */}
              <div className="p-3">
                <p className="text-xs text-[hsl(var(--text-muted))] font-medium">{car.brand}</p>
                <h3 className="font-bold text-[hsl(var(--text-primary))] text-sm leading-tight"
                  style={{ fontFamily: 'Syne, sans-serif' }}>
                  {car.name}
                </h3>
                <Link
                  href={`/car/${car.id}`}
                  className="mt-1.5 flex items-center gap-1 text-[10px] text-[hsl(var(--accent))] font-medium hover:underline"
                >
                  View details <ExternalLink size={9} />
                </Link>
              </div>
            </motion.div>
          ))}
        </div>

        {/* Spec rows */}
        <div className="bg-[hsl(var(--surface-raised))] rounded-2xl border border-[hsl(var(--border))] overflow-hidden">
          {specRows.map((row, rowIdx) => (
            <div
              key={row.key}
              className={cn(
                'grid gap-0 border-b border-[hsl(var(--border))] last:border-0',
                cars.length === 2 ? 'grid-cols-[160px_1fr_1fr]' : 'grid-cols-[160px_1fr_1fr_1fr]',
                rowIdx % 2 === 0 ? 'bg-transparent' : 'bg-[hsl(var(--surface-overlay)/0.4)]'
              )}
            >
              {/* Label */}
              <div className="px-4 py-3 flex items-center border-r border-[hsl(var(--border))]">
                <span className="text-xs font-semibold text-[hsl(var(--text-muted))] uppercase tracking-wide">
                  {row.label}
                </span>
              </div>

              {/* Values */}
              {cars.map((car, i) => {
                const raw = car[row.key];
                const formatted = row.format
                  ? row.format(raw, car)
                  : String(raw);

                const isBest =
                  (row.key === 'horsepower' && i === bestHP) ||
                  (row.key === 'price_min' && i === bestPrice) ||
                  (row.key === 'rating' && i === bestRating);

                return (
                  <div
                    key={car.id}
                    className={cn(
                      'px-4 py-3 flex items-center',
                      i < cars.length - 1 && 'border-r border-[hsl(var(--border))]',
                      isBest && 'bg-[hsl(var(--accent)/0.06)]'
                    )}
                  >
                    {row.key === 'fuel_type' ? (
                      <span className={cn(
                        'px-2 py-0.5 rounded-full text-xs font-semibold',
                        fuelTypeColors[car.fuel_type]
                      )}>
                        {car.fuel_type}
                      </span>
                    ) : (
                      <span className={cn(
                        'text-sm',
                        isBest
                          ? 'font-bold text-[hsl(var(--accent))]'
                          : row.highlight
                            ? 'font-semibold text-[hsl(var(--text-primary))]'
                            : 'text-[hsl(var(--text-secondary))]'
                      )}>
                        {formatted}
                        {isBest && <span className="ml-1 text-[10px]">★</span>}
                      </span>
                    )}
                  </div>
                );
              })}
            </div>
          ))}
        </div>

        {/* Features comparison */}
        <div className="mt-6 bg-[hsl(var(--surface-raised))] rounded-2xl border border-[hsl(var(--border))] overflow-hidden">
          <div className={cn(
            'grid border-b border-[hsl(var(--border))] bg-[hsl(var(--surface-overlay)/0.5)]',
            cars.length === 2 ? 'grid-cols-[160px_1fr_1fr]' : 'grid-cols-[160px_1fr_1fr_1fr]'
          )}>
            <div className="px-4 py-3 text-xs font-semibold text-[hsl(var(--text-muted))] uppercase tracking-wide border-r border-[hsl(var(--border))]">
              Key Features
            </div>
            {cars.map((car, i) => (
              <div key={car.id} className={cn('px-4 py-3 text-xs font-bold text-[hsl(var(--text-primary))]', i < cars.length - 1 && 'border-r border-[hsl(var(--border))]')}>
                {car.name}
              </div>
            ))}
          </div>
          {Array.from({ length: Math.max(...cars.map(c => c.features.length)) }).map((_, fi) => (
            <div
              key={fi}
              className={cn(
                'grid border-b border-[hsl(var(--border))] last:border-0',
                cars.length === 2 ? 'grid-cols-[160px_1fr_1fr]' : 'grid-cols-[160px_1fr_1fr_1fr]',
                fi % 2 === 0 ? '' : 'bg-[hsl(var(--surface-overlay)/0.4)]'
              )}
            >
              <div className="px-4 py-2.5 border-r border-[hsl(var(--border))]">
                <span className="text-xs text-[hsl(var(--text-muted))]">Feature {fi + 1}</span>
              </div>
              {cars.map((car, i) => (
                <div key={car.id} className={cn('px-4 py-2.5', i < cars.length - 1 && 'border-r border-[hsl(var(--border))]')}>
                  <span className="text-xs text-[hsl(var(--text-secondary))]">
                    {car.features[fi] ?? <span className="text-[hsl(var(--text-muted))]">—</span>}
                  </span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
