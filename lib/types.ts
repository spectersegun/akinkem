export type Condition = 'Brand New' | 'Foreign Used' | 'Locally Used';
export type Fuel = 'Petrol' | 'Diesel' | 'Hybrid' | 'Electric';
export type Transmission = 'Automatic' | 'Manual' | 'PDK';
export type BodyType = 'Sedan' | 'SUV' | 'Coupe' | 'Hatchback' | 'Pickup';

export type Car = {
  id: string;
  title: string;
  brand: string;
  model: string;
  year: number;
  priceNGN: number;
  priceUSD: number;
  mileage: number;
  mileageUnit: 'km' | 'miles';
  fuel: Fuel;
  transmission: Transmission;
  condition: Condition;
  bodyType: BodyType;
  color: string;
  drivetrain: 'FWD' | 'RWD' | 'AWD';
  engine: string;
  hp: number;
  location: string;
  dealer: string;
  images: string[];
  badges: string[];
  rating: number;
  reviews: number;
  seats: number;
  doors: number;
  features: string[];
  description: string;
};

export type Brand = { id: string; name: string; count: number };

export type Testimonial = {
  name: string;
  role: string;
  text: string;
  rating: number;
  location: string;
};

export type FAQ = { q: string; a: string };

export type Currency = 'NGN' | 'USD';
