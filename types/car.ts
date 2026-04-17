export type FuelType = 'Petrol' | 'Diesel' | 'Electric' | 'Hybrid';

export type DriveType = 'FWD' | 'RWD' | 'AWD' | '4WD';

export type BodyStyle = 'Sedan' | 'SUV' | 'Coupe' | 'Hatchback' | 'Truck' | 'Convertible' | 'Wagon' | 'Van';

export interface Car {
  id: string;
  name: string;
  brand: string;
  model: string;
  year: number;
  price_min: number;
  price_max: number;
  fuel_type: FuelType;
  engine: string;
  horsepower: number;
  torque: number;
  mileage: string;
  acceleration: string;
  top_speed: number;
  transmission: string;
  drive_type: DriveType;
  body_style: BodyStyle;
  seats: number;
  image: string;
  rating: number;
  color_options: string[];
  description: string;
  features: string[];
}

export interface FilterState {
  brand: string;
  fuel_type: string;
  price_min: number;
  price_max: number;
  body_style: string;
  search: string;
}

export type SortOption = 'price_asc' | 'price_desc' | 'hp_asc' | 'hp_desc' | 'rating' | 'name';
