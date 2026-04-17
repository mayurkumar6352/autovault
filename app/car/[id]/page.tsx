'use client';

import { notFound, useRouter } from 'next/navigation';
import Image from 'next/image';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { use, useState } from 'react';
import {
  ArrowLeft, Zap, Gauge, Fuel, Users, Car as CarIcon,
  Activity, Award, GitCompare, Star, ChevronRight, Clock, Shield
} from 'lucide-react';
import { getCarById } from '@/lib/data';
import { cn, formatPriceRange, fuelTypeColors } from '@/lib/utils';
import FavoriteButton from '@/components/FavoriteButton';
import { useCompare } from '@/components/CompareContext';
import { toast } from '@/components/Toaster';

interface PageProps {
  params: Promise<{ id: string }>;
}

export default function CarDetailPage({ params }: PageProps) {
  const { id } = use(params);
  const car = getCarById(id);
  const router = useRouter();
  const [imgLoaded, setImgLoaded] = useState(false);
  const { addToCompare, removeFromCompare, isInCompare } = useCompare();
  const inCompare = isInCompare(id);

  if (!car) notFound();

  const handleCompare = () => {
    if (inCompare) {
      removeFromCompare(car.id);
      toast(`${car.name} removed from compare`, 'info');
    } else {
      addToCompare(car);
      toast(`${car.name} added to compare`, 'success');
    }
  };

  const specs = [
    { icon: Zap, label: 'Horsepower', value: `${car.horsepower} hp`, accent: true },
    { icon: Activity, label: '0–60 mph', value: car.acceleration, accent: true },
    { icon: Gauge, label: 'Top Speed', value: `${car.top_speed} mph` },
    { icon: Fuel, label: 'Fuel / Range', value: car.mileage },
    { icon: CarIcon, label: 'Engine', value: car.engine },
    { icon: Clock, label: 'Transmission', value: car.transmission },
    { icon: Shield, label: 'Drive Type', value: car.drive_type },
    { icon: Users, label: 'Seating', value: `${car.seats} seats` },
    { icon: Award, label: 'Body Style', value: car.body_style },
    { icon: Star, label: 'Rating', value: `${car.rating} / 5.0` },
  ];

  return (
    <div className="min-h-screen pb-16">
      {/* Back button */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 pt-6">
        <button
          onClick={() => router.back()}
          className="flex items-center gap-2 text-sm text-[hsl(var(--text-muted))]
            hover:text-[hsl(var(--text-primary))] transition-colors group mb-6"
        >
          <ArrowLeft size={16} className="group-hover:-translate-x-1 transition-transform" />
          Back to listings
        </button>
      </div>

      {/* Hero image */}
      <div className="relative w-full" style={{ height: 'clamp(240px, 45vw, 520px)' }}>
        {!imgLoaded && <div className="absolute inset-0 skeleton" />}
        <Image
          src={car.image}
          alt={car.name}
          fill
          priority
          sizes="100vw"
          className={cn(
            'object-cover transition-opacity duration-500',
            imgLoaded ? 'opacity-100' : 'opacity-0'
          )}
          onLoad={() => setImgLoaded(true)}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-[hsl(var(--surface))] via-transparent to-transparent" />

        {/* Floating badges */}
        <div className="absolute top-5 left-5 flex items-center gap-2">
          <span className={cn(
            'px-3 py-1.5 rounded-full text-xs font-bold backdrop-blur-sm',
            fuelTypeColors[car.fuel_type]
          )}>
            {car.fuel_type}
          </span>
          <span className="px-3 py-1.5 rounded-full text-xs font-bold
            bg-black/40 backdrop-blur-sm text-white">
            {car.year}
          </span>
        </div>

        <div className="absolute top-5 right-5 flex items-center gap-1.5
          bg-black/40 backdrop-blur-sm rounded-full px-3 py-1.5">
          <Star size={13} className="text-yellow-400 fill-yellow-400" />
          <span className="text-white text-sm font-bold">{car.rating}</span>
        </div>
      </div>

      {/* Content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 -mt-12 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          {/* Main info */}
          <div className="lg:col-span-2 space-y-6">
            {/* Title card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="bg-[hsl(var(--surface-raised))] rounded-3xl border border-[hsl(var(--border))]
                shadow-elevated p-6"
            >
              <p className="text-sm font-medium text-[hsl(var(--text-muted))] mb-1">{car.brand}</p>
              <h1 className="text-3xl md:text-4xl font-bold text-[hsl(var(--text-primary))] mb-3"
                style={{ fontFamily: 'Syne, sans-serif' }}>
                {car.name}
              </h1>
              <p className="text-[hsl(var(--text-secondary))] leading-relaxed text-sm mb-5">
                {car.description}
              </p>

              {/* Color options */}
              <div>
                <p className="text-xs font-semibold text-[hsl(var(--text-muted))] uppercase tracking-wider mb-2">
                  Available Colors
                </p>
                <div className="flex flex-wrap gap-2">
                  {car.color_options.map(color => (
                    <span
                      key={color}
                      className="px-3 py-1 rounded-lg bg-[hsl(var(--surface-overlay))]
                        text-xs text-[hsl(var(--text-secondary))] border border-[hsl(var(--border))]"
                    >
                      {color}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>

            {/* Specs grid */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-[hsl(var(--surface-raised))] rounded-3xl border border-[hsl(var(--border))]
                shadow-card p-6"
            >
              <h2 className="text-lg font-bold text-[hsl(var(--text-primary))] mb-5"
                style={{ fontFamily: 'Syne, sans-serif' }}>
                Full Specifications
              </h2>
              <div className="grid grid-cols-2 gap-3">
                {specs.map(({ icon: Icon, label, value, accent }, i) => (
                  <motion.div
                    key={label}
                    initial={{ opacity: 0, x: -10 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.15 + i * 0.04 }}
                    className={cn(
                      'flex items-start gap-3 p-3 rounded-xl',
                      accent
                        ? 'bg-[hsl(var(--accent)/0.06)] border border-[hsl(var(--accent)/0.12)]'
                        : 'bg-[hsl(var(--surface-overlay))]'
                    )}
                  >
                    <div className={cn(
                      'w-7 h-7 rounded-lg flex items-center justify-center flex-shrink-0',
                      accent ? 'bg-[hsl(var(--accent)/0.15)]' : 'bg-[hsl(var(--border))]'
                    )}>
                      <Icon size={14} className={accent ? 'text-[hsl(var(--accent))]' : 'text-[hsl(var(--text-muted))]'} />
                    </div>
                    <div className="min-w-0">
                      <p className="text-[11px] text-[hsl(var(--text-muted))] font-medium uppercase tracking-wide">
                        {label}
                      </p>
                      <p className={cn(
                        'text-sm font-semibold mt-0.5 truncate',
                        accent ? 'text-[hsl(var(--accent))]' : 'text-[hsl(var(--text-primary))]'
                      )}>
                        {value}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Features */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="bg-[hsl(var(--surface-raised))] rounded-3xl border border-[hsl(var(--border))]
                shadow-card p-6"
            >
              <h2 className="text-lg font-bold text-[hsl(var(--text-primary))] mb-4"
                style={{ fontFamily: 'Syne, sans-serif' }}>
                Key Features
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                {car.features.map((feature, i) => (
                  <motion.div
                    key={feature}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.25 + i * 0.05 }}
                    className="flex items-center gap-2.5 py-2 px-3 rounded-lg
                      bg-[hsl(var(--surface-overlay))]"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-[hsl(var(--accent))] flex-shrink-0" />
                    <span className="text-sm text-[hsl(var(--text-secondary))]">{feature}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>

          {/* Sidebar */}
          <div className="space-y-4">
            {/* Price card */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.1 }}
              className="bg-[hsl(var(--surface-raised))] rounded-3xl border border-[hsl(var(--border))]
                shadow-elevated p-6 sticky top-24"
            >
              <p className="text-xs text-[hsl(var(--text-muted))] font-medium uppercase tracking-wider mb-1">
                Price Range
              </p>
              <p className="text-2xl font-bold text-[hsl(var(--text-primary))] mb-1"
                style={{ fontFamily: 'Syne, sans-serif' }}>
                {formatPriceRange(car.price_min, car.price_max)}
              </p>
              <p className="text-xs text-[hsl(var(--text-muted))] mb-6">
                MSRP · varies by trim level
              </p>

              {/* CTA buttons */}
              <div className="space-y-2.5">
                <FavoriteButton car={car} />
                <button
                  onClick={handleCompare}
                  className={cn(
                    'w-full flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl font-medium text-sm transition-all',
                    inCompare
                      ? 'bg-[hsl(var(--accent)/0.1)] text-[hsl(var(--accent))] border border-[hsl(var(--accent)/0.3)]'
                      : 'bg-[hsl(var(--surface-overlay))] text-[hsl(var(--text-secondary))] border border-[hsl(var(--border))] hover:border-[hsl(var(--border-strong))]'
                  )}
                >
                  <GitCompare size={16} />
                  {inCompare ? 'In Compare List' : 'Add to Compare'}
                </button>
                <Link
                  href="/compare"
                  className="w-full flex items-center justify-center gap-2 px-5 py-2.5 rounded-xl
                    bg-[hsl(var(--accent))] text-white font-medium text-sm
                    hover:bg-[hsl(var(--accent-hover))] transition-colors"
                >
                  View Compare
                  <ChevronRight size={16} />
                </Link>
              </div>

              {/* Quick stat highlights */}
              <div className="mt-5 pt-5 border-t border-[hsl(var(--border))] grid grid-cols-2 gap-3">
                <div className="text-center">
                  <p className="text-xs text-[hsl(var(--text-muted))] mb-0.5">Power</p>
                  <p className="text-base font-bold text-[hsl(var(--text-primary))]"
                    style={{ fontFamily: 'Syne, sans-serif' }}>
                    {car.horsepower}<span className="text-xs font-medium text-[hsl(var(--text-muted))]"> hp</span>
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-[hsl(var(--text-muted))] mb-0.5">0-60 mph</p>
                  <p className="text-base font-bold text-[hsl(var(--text-primary))]"
                    style={{ fontFamily: 'Syne, sans-serif' }}>
                    {car.acceleration.replace(' 0-60mph', '')}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-[hsl(var(--text-muted))] mb-0.5">Drive</p>
                  <p className="text-base font-bold text-[hsl(var(--text-primary))]"
                    style={{ fontFamily: 'Syne, sans-serif' }}>
                    {car.drive_type}
                  </p>
                </div>
                <div className="text-center">
                  <p className="text-xs text-[hsl(var(--text-muted))] mb-0.5">Seats</p>
                  <p className="text-base font-bold text-[hsl(var(--text-primary))]"
                    style={{ fontFamily: 'Syne, sans-serif' }}>
                    {car.seats}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </div>
  );
}
