'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { Search, SlidersHorizontal, X, ChevronDown } from 'lucide-react';
import { useState } from 'react';
import { FilterState, SortOption } from '@/types/car';
import { brands, fuelTypes, bodyStyles, priceRange } from '@/lib/data';
import { cn, formatPrice } from '@/lib/utils';

interface FilterBarProps {
  filters: FilterState;
  sort: SortOption;
  onFiltersChange: (f: FilterState) => void;
  onSortChange: (s: SortOption) => void;
  resultCount: number;
}

const sortOptions: { value: SortOption; label: string }[] = [
  { value: 'name', label: 'Name A–Z' },
  { value: 'price_asc', label: 'Price: Low to High' },
  { value: 'price_desc', label: 'Price: High to Low' },
  { value: 'hp_desc', label: 'Most Powerful' },
  { value: 'rating', label: 'Top Rated' },
];

export default function FilterBar({ filters, sort, onFiltersChange, onSortChange, resultCount }: FilterBarProps) {
  const [showFilters, setShowFilters] = useState(false);

  const update = (partial: Partial<FilterState>) =>
    onFiltersChange({ ...filters, ...partial });

  const hasActiveFilters = filters.brand || filters.fuel_type || filters.body_style ||
    filters.price_min > priceRange.min || filters.price_max < priceRange.max;

  const clearAll = () => onFiltersChange({
    brand: '',
    fuel_type: '',
    body_style: '',
    price_min: priceRange.min,
    price_max: priceRange.max,
    search: '',
  });

  return (
    <div className="space-y-3">
      {/* Search + Controls bar */}
      <div className="flex items-center gap-3">
        {/* Search */}
        <div className="relative flex-1">
          <Search size={16} className="absolute left-3.5 top-1/2 -translate-y-1/2
            text-[hsl(var(--text-muted))] pointer-events-none" />
          <input
            type="text"
            placeholder="Search cars, brands…"
            value={filters.search}
            onChange={e => update({ search: e.target.value })}
            className="w-full pl-9 pr-4 h-10 rounded-xl text-sm
              bg-[hsl(var(--surface-raised))] border border-[hsl(var(--border))]
              text-[hsl(var(--text-primary))] placeholder:text-[hsl(var(--text-muted))]
              focus:outline-none focus:border-[hsl(var(--accent))] focus:ring-2
              focus:ring-[hsl(var(--accent)/0.15)] transition-all"
          />
          {filters.search && (
            <button
              onClick={() => update({ search: '' })}
              className="absolute right-3 top-1/2 -translate-y-1/2 text-[hsl(var(--text-muted))]
                hover:text-[hsl(var(--text-primary))] transition-colors"
            >
              <X size={14} />
            </button>
          )}
        </div>

        {/* Sort */}
        <div className="relative">
          <select
            value={sort}
            onChange={e => onSortChange(e.target.value as SortOption)}
            className="h-10 pl-3 pr-8 rounded-xl text-sm appearance-none cursor-pointer
              bg-[hsl(var(--surface-raised))] border border-[hsl(var(--border))]
              text-[hsl(var(--text-primary))] focus:outline-none focus:border-[hsl(var(--accent))]
              transition-all"
          >
            {sortOptions.map(o => (
              <option key={o.value} value={o.value}>{o.label}</option>
            ))}
          </select>
          <ChevronDown size={14} className="absolute right-2.5 top-1/2 -translate-y-1/2
            text-[hsl(var(--text-muted))] pointer-events-none" />
        </div>

        {/* Filter toggle */}
        <button
          onClick={() => setShowFilters(v => !v)}
          className={cn(
            'h-10 px-4 rounded-xl text-sm font-medium flex items-center gap-2 transition-all',
            showFilters || hasActiveFilters
              ? 'bg-[hsl(var(--accent))] text-white'
              : 'bg-[hsl(var(--surface-raised))] border border-[hsl(var(--border))] text-[hsl(var(--text-secondary))] hover:border-[hsl(var(--border-strong))]'
          )}
        >
          <SlidersHorizontal size={15} />
          <span className="hidden sm:inline">Filters</span>
          {hasActiveFilters && (
            <span className="w-5 h-5 rounded-full bg-white/20 text-[11px] font-bold flex items-center justify-center">
              !
            </span>
          )}
        </button>
      </div>

      {/* Result count + active filters */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-[hsl(var(--text-muted))]">
          <span className="font-semibold text-[hsl(var(--text-primary))]">{resultCount}</span> cars found
        </p>
        {hasActiveFilters && (
          <button
            onClick={clearAll}
            className="text-xs text-[hsl(var(--accent))] hover:underline font-medium"
          >
            Clear all filters
          </button>
        )}
      </div>

      {/* Expanded filters */}
      <AnimatePresence>
        {showFilters && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="overflow-hidden"
          >
            <div className="p-5 bg-[hsl(var(--surface-raised))] rounded-2xl
              border border-[hsl(var(--border))] space-y-5">

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                {/* Brand */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[hsl(var(--text-muted))] uppercase tracking-wider">
                    Brand
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      onClick={() => update({ brand: '' })}
                      className={cn(
                        'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                        !filters.brand
                          ? 'bg-[hsl(var(--accent))] text-white'
                          : 'bg-[hsl(var(--surface-overlay))] text-[hsl(var(--text-secondary))] hover:bg-[hsl(var(--border))]'
                      )}
                    >
                      All
                    </button>
                    {brands.map(b => (
                      <button
                        key={b}
                        onClick={() => update({ brand: filters.brand === b ? '' : b })}
                        className={cn(
                          'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                          filters.brand === b
                            ? 'bg-[hsl(var(--accent))] text-white'
                            : 'bg-[hsl(var(--surface-overlay))] text-[hsl(var(--text-secondary))] hover:bg-[hsl(var(--border))]'
                        )}
                      >
                        {b}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Fuel type */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[hsl(var(--text-muted))] uppercase tracking-wider">
                    Fuel Type
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      onClick={() => update({ fuel_type: '' })}
                      className={cn(
                        'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                        !filters.fuel_type
                          ? 'bg-[hsl(var(--accent))] text-white'
                          : 'bg-[hsl(var(--surface-overlay))] text-[hsl(var(--text-secondary))] hover:bg-[hsl(var(--border))]'
                      )}
                    >
                      All
                    </button>
                    {fuelTypes.map(f => (
                      <button
                        key={f}
                        onClick={() => update({ fuel_type: filters.fuel_type === f ? '' : f })}
                        className={cn(
                          'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                          filters.fuel_type === f
                            ? 'bg-[hsl(var(--accent))] text-white'
                            : 'bg-[hsl(var(--surface-overlay))] text-[hsl(var(--text-secondary))] hover:bg-[hsl(var(--border))]'
                        )}
                      >
                        {f}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Body style */}
                <div className="space-y-1.5">
                  <label className="text-xs font-semibold text-[hsl(var(--text-muted))] uppercase tracking-wider">
                    Body Style
                  </label>
                  <div className="flex flex-wrap gap-1.5">
                    <button
                      onClick={() => update({ body_style: '' })}
                      className={cn(
                        'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                        !filters.body_style
                          ? 'bg-[hsl(var(--accent))] text-white'
                          : 'bg-[hsl(var(--surface-overlay))] text-[hsl(var(--text-secondary))] hover:bg-[hsl(var(--border))]'
                      )}
                    >
                      All
                    </button>
                    {bodyStyles.map(s => (
                      <button
                        key={s}
                        onClick={() => update({ body_style: filters.body_style === s ? '' : s })}
                        className={cn(
                          'px-3 py-1.5 rounded-lg text-xs font-medium transition-all',
                          filters.body_style === s
                            ? 'bg-[hsl(var(--accent))] text-white'
                            : 'bg-[hsl(var(--surface-overlay))] text-[hsl(var(--text-secondary))] hover:bg-[hsl(var(--border))]'
                        )}
                      >
                        {s}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              {/* Price Range */}
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-semibold text-[hsl(var(--text-muted))] uppercase tracking-wider">
                    Price Range
                  </label>
                  <span className="text-xs font-medium text-[hsl(var(--text-primary))]">
                    {formatPrice(filters.price_min)} – {formatPrice(filters.price_max)}
                  </span>
                </div>
                <div className="space-y-2">
                  <input
                    type="range"
                    min={priceRange.min}
                    max={priceRange.max}
                    step={1000}
                    value={filters.price_min}
                    onChange={e => update({ price_min: Math.min(+e.target.value, filters.price_max - 1000) })}
                    className="w-full"
                  />
                  <input
                    type="range"
                    min={priceRange.min}
                    max={priceRange.max}
                    step={1000}
                    value={filters.price_max}
                    onChange={e => update({ price_max: Math.max(+e.target.value, filters.price_min + 1000) })}
                    className="w-full"
                  />
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
