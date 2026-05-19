import { notFound } from 'next/navigation';
import type { Metadata } from 'next';
import { INVENTORY } from '@/lib/data';
import { CarDetailClient } from './CarDetailClient';

type Props = { params: { id: string } };

export async function generateStaticParams() {
  return INVENTORY.map((c) => ({ id: c.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const car = INVENTORY.find((c) => c.id === params.id);
  if (!car) return { title: 'Car not found · Akinkem Autos' };
  return {
    title: `${car.title} · Akinkem Autos`,
    description: car.description,
  };
}

export default function CarDetailsPage({ params }: Props) {
  const car = INVENTORY.find((c) => c.id === params.id);
  if (!car) notFound();

  const similar = INVENTORY
    .filter((c) => c.id !== car.id && (c.brand === car.brand || c.bodyType === car.bodyType))
    .slice(0, 4);

  return <CarDetailClient car={car} similar={similar} />;
}
