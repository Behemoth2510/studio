import type { Animal } from '@/lib/types';
import Image from 'next/image';
import Link from 'next/link';
import { Card, CardContent, CardFooter, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { cn } from '@/lib/utils';
import { MapPin, Shield } from 'lucide-react';

type AnimalCardProps = {
  animal: Animal;
};

export default function AnimalCard({ animal }: AnimalCardProps) {
  return (
    <Link href={`/animals/${animal.id}`} className="block group">
      <Card className="h-full overflow-hidden transition-all duration-300 ease-in-out group-hover:shadow-xl group-hover:-translate-y-1">
        <div className="relative h-48 w-full">
          <Image
            src={animal.imageUrl}
            alt={`Foto de ${animal.name}`}
            data-ai-hint="animal pet"
            fill
            className="object-cover transition-transform duration-300 group-hover:scale-105"
          />
        </div>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">{animal.name}</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-muted-foreground">{animal.breed}</p>
        </CardContent>
        <CardFooter className="flex space-x-2">
          <Badge
            variant="outline"
            className={cn(
              animal.status === 'Abrigado'
                ? 'border-green-300 bg-green-100 text-green-800'
                : 'border-amber-300 bg-amber-100 text-amber-800'
            )}
          >
            <MapPin className="mr-1 h-3 w-3" />
            {animal.status}
          </Badge>
          <Badge
            variant="outline"
            className={cn(
              animal.temperament === 'Dócil' &&
                'border-blue-300 bg-blue-100 text-blue-800',
              animal.temperament === 'Hostil' &&
                'border-red-300 bg-red-100 text-red-800',
              animal.temperament === 'Desconhecido' &&
                'border-gray-300 bg-gray-100 text-gray-800'
            )}
          >
            <Shield className="mr-1 h-3 w-3" />
            {animal.temperament}
          </Badge>
        </CardFooter>
      </Card>
    </Link>
  );
}
