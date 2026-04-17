'use client';

import { useState, useMemo } from 'react';
import { motion } from 'framer-motion';
import { Zap, TrendingUp, Car } from 'lucide-react';
import { cars, priceRange } from '@/lib/data';
import { FilterState, SortOption } from '@/types/car';
import CarCard, { CarCardSkeleton } from '@/components/CarCard';
import FilterBar from '@/components/FilterBar';

const ITEMS_PER_PAGE = 12;

export default function HomePage() {
  const [filters, setFilters] = useState<FilterState>({
    brand: '',
    fuel_type: '',
    body_style: '',
    price_min: priceRange.min,
    price_max: priceRange.max,
    search: '',
  });
  const [sort, setSort] = useState<SortOption>('name');
  const [page, setPage] = useState(1);

  const filtered = useMemo(() => {
    let result = cars.filter(car => {
      if (filters.brand && car.brand !== filters.brand) return false;
      if (filters.fuel_type && car.fuel_type !== filters.fuel_type) return false;
      if (filters.body_style && car.body_style !== filters.body_style) return false;
      if (car.price_min > filters.price_max) return false;
      if (car.price_max < filters.price_min) return false;
      if (filters.search) {
        const q = filters.search.toLowerCase();
        if (
          !car.name.toLowerCase().includes(q) &&
          !car.brand.toLowerCase().includes(q) &&
          !car.model.toLowerCase().includes(q) &&
          !car.fuel_type.toLowerCase().includes(q) &&
          !car.body_style.toLowerCase().includes(q)
        ) return false;
      }
      return true;
    });

    switch (sort) {
      case 'price_asc': result.sort((a, b) => a.price_min - b.price_min); break;
      case 'price_desc': result.sort((a, b) => b.price_max - a.price_max); break;
      case 'hp_desc': result.sort((a, b) => b.horsepower - a.horsepower); break;
      case 'hp_asc': result.sort((a, b) => a.horsepower - b.horsepower); break;
      case 'rating': result.sort((a, b) => b.rating - a.rating); break;
      default: result.sort((a, b) => a.name.localeCompare(b.name));
    }

    return result;
  }, [filters, sort]);

  const paginated = filtered.slice(0, page * ITEMS_PER_PAGE);
  const hasMore = paginated.length < filtered.length;

  const handleFiltersChange = (f: FilterState) => {
    setFilters(f);
    setPage(1);
  };

  return (
    <div className="min-h-screen">
      {/* Hero section */}
      <section className="relative overflow-hidden bg-[hsl(var(--surface-raised))] border-b border-[hsl(var(--border))]">
        <div className="absolute inset-0 opacity-30 dark:opacity-20"
          style={{
            backgroundImage: 'radial-gradient(ellipse 80% 50% at 50% -20%, hsl(220 90% 54% / 0.25), transparent)',
          }}
        />
        <div className="max-w-7xl mx-auto px-4 sm:px-6 py-16 md:py-24 relative">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="max-w-2xl"
          >
            <div className="flex items-center gap-2 mb-4">
              <span className="px-3 py-1 rounded-full bg-[hsl(var(--accent)/0.1)] text-[hsl(var(--accent))]
                text-xs font-semibold border border-[hsl(var(--accent)/0.2)]">
                {cars.length}+ Cars Available
              </span>
            </div>
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold leading-tight tracking-tight
              text-[hsl(var(--text-primary))] mb-4"
              style={{ fontFamily: 'Syne, sans-serif' }}>
              Find Your
              <span className="block gradient-text">Perfect Drive</span>
            </h1>
            <p className="text-lg text-[hsl(var(--text-secondary))] max-w-lg leading-relaxed">
              Browse, compare, and save your dream cars. From daily drivers to supercars — every vehicle in one place.
            </p>

            {/* Quick stats */}
            <div className="flex items-center gap-6 mt-8">
              {[
                { icon: Car, label: `${cars.length} Cars`, sub: 'curated' },
                { icon: TrendingUp, label: '8 Brands', sub: 'covered' },
                { icon: Zap, label: 'Offline', sub: 'favorites' },
              ].map(({ icon: Icon, label, sub }) => (
                <div key={label} className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-lg bg-[hsl(var(--surface-overlay))]
                    flex items-center justify-center">
                    <Icon size={15} className="text-[hsl(var(--accent))]" />
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-[hsl(var(--text-primary))]">{label}</p>
                    <p className="text-[11px] text-[hsl(var(--text-muted))]">{sub}</p>
                  </div>
                </div>
              ))}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Main content */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8">
        {/* Filters */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.4 }}
          className="mb-8"
        >
          <FilterBar
            filters={filters}
            sort={sort}
            onFiltersChange={handleFiltersChange}
            onSortChange={setSort}
            resultCount={filtered.length}
          />
        </motion.div>

        {/* Grid */}
        {filtered.length === 0 ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="flex flex-col items-center justify-center py-24 text-center"
          >
            <div className="w-16 h-16 rounded-2xl bg-[hsl(var(--surface-overlay))] flex items-center justify-center mb-4">
              <Car size={28} className="text-[hsl(var(--text-muted))]" />
            </div>
            <h3 className="text-lg font-semibold text-[hsl(var(--text-primary))] mb-2"
              style={{ fontFamily: 'Syne, sans-serif' }}>
              No cars found
            </h3>
            <p className="text-[hsl(var(--text-muted))] text-sm max-w-sm">
              Try adjusting your filters or search query to find more results.
            </p>
          </motion.div>
        ) : (
          <>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {paginated.map((car, i) => (
                <CarCard key={car.id} car={car} index={i} />
              ))}
            </div>

            {/* Load more */}
            {hasMore && (
              <div className="flex justify-center mt-12">
                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setPage(p => p + 1)}
                  className="px-8 py-3 rounded-xl bg-[hsl(var(--surface-raised))]
                    border border-[hsl(var(--border))] text-[hsl(var(--text-secondary))]
                    text-sm font-medium hover:border-[hsl(var(--border-strong))]
                    hover:text-[hsl(var(--text-primary))] transition-all shadow-card"
                >
                  Load more · {filtered.length - paginated.length} remaining
                </motion.button>
              </div>
            )}
          </>
        )}
      </div>
    </div>
  );
}
