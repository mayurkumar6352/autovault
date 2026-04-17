import { openDB, DBSchema, IDBPDatabase } from 'idb';
import { Car } from '@/types/car';

interface AutoVaultDB extends DBSchema {
  favorites: {
    key: string;
    value: Car;
    indexes: { 'by-brand': string };
  };
  compare: {
    key: string;
    value: Car;
  };
}

let db: IDBPDatabase<AutoVaultDB> | null = null;

const DB_NAME = 'autovault-db';
const DB_VERSION = 1;

async function getDB(): Promise<IDBPDatabase<AutoVaultDB>> {
  if (db) return db;
  
  db = await openDB<AutoVaultDB>(DB_NAME, DB_VERSION, {
    upgrade(database) {
      if (!database.objectStoreNames.contains('favorites')) {
        const favStore = database.createObjectStore('favorites', { keyPath: 'id' });
        favStore.createIndex('by-brand', 'brand');
      }
      if (!database.objectStoreNames.contains('compare')) {
        database.createObjectStore('compare', { keyPath: 'id' });
      }
    },
  });
  
  return db;
}

// ─── Favorites ────────────────────────────────────────────────────────────────

export async function addFavorite(car: Car): Promise<void> {
  const database = await getDB();
  await database.put('favorites', car);
}

export async function removeFavorite(carId: string): Promise<void> {
  const database = await getDB();
  await database.delete('favorites', carId);
}

export async function getFavorites(): Promise<Car[]> {
  const database = await getDB();
  return database.getAll('favorites');
}

export async function isFavorite(carId: string): Promise<boolean> {
  const database = await getDB();
  const car = await database.get('favorites', carId);
  return !!car;
}

export async function toggleFavorite(car: Car): Promise<boolean> {
  const favorite = await isFavorite(car.id);
  if (favorite) {
    await removeFavorite(car.id);
    return false;
  } else {
    await addFavorite(car);
    return true;
  }
}

// ─── Compare ──────────────────────────────────────────────────────────────────

export async function addToCompare(car: Car): Promise<void> {
  const database = await getDB();
  const all = await database.getAll('compare');
  if (all.length >= 3) {
    // Remove the oldest entry
    await database.delete('compare', all[0].id);
  }
  await database.put('compare', car);
}

export async function removeFromCompare(carId: string): Promise<void> {
  const database = await getDB();
  await database.delete('compare', carId);
}

export async function getCompareList(): Promise<Car[]> {
  const database = await getDB();
  return database.getAll('compare');
}

export async function isInCompare(carId: string): Promise<boolean> {
  const database = await getDB();
  const car = await database.get('compare', carId);
  return !!car;
}

export async function clearCompare(): Promise<void> {
  const database = await getDB();
  await database.clear('compare');
}
