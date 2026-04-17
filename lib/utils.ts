import { clsx, type ClassValue } from 'clsx';
import { twMerge } from 'tailwind-merge';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export function formatPrice(price: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  }).format(price);
}

export function formatPriceRange(min: number, max: number): string {
  return `${formatPrice(min)} – ${formatPrice(max)}`;
}

export const fuelTypeColors: Record<string, string> = {
  Petrol: 'bg-orange-100 text-orange-700 dark:bg-orange-900/30 dark:text-orange-400',
  Diesel: 'bg-blue-100 text-blue-700 dark:bg-blue-900/30 dark:text-blue-400',
  Electric: 'bg-green-100 text-green-700 dark:bg-green-900/30 dark:text-green-400',
  Hybrid: 'bg-teal-100 text-teal-700 dark:bg-teal-900/30 dark:text-teal-400',
};

export const brandColors: Record<string, string> = {
  Toyota: '#EB0A1E',
  BMW: '#0066B2',
  Mercedes: '#00ADEF',
  Tesla: '#CC0000',
  Hyundai: '#002C5F',
  Honda: '#E40521',
  Audi: '#BB0A30',
  Ford: '#003099',
};
