import { animals } from '@/lib/data';
import { notFound } from 'next/navigation';
import Image from 'next/image';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { cn } from '@/lib/utils';
import { Heart, MapPin, QrCode, Shield, Stethoscope } from 'lucide-react';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '@/components/ui/table';
import { UpdateSuggestion } from '@/components/UpdateSuggestion';

type AnimalPageProps = {
  params: {
    id: string;
  };
};

export default function AnimalPage({ params }: AnimalPageProps) {
  const animal = animals.find((a) => a.id === params.id);

  if (!animal) {
    notFound();
  }

  const QrCodeIcon = () => (
    <svg xmlns="http://www.w3.org/2000/svg" width="100" height="100" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeLinejoin="round" className="text-foreground">
      <rect width="5" height="5" x="3" y="3" rx="1"/>
      <rect width="5" height="5" x="16" y="3" rx="1"/>
      <rect width="5" height="5" x="3" y="16" rx="1"/>
      <path d="M21 16h-3a2 2 0 0 0-2 2v3"/><path d="M21 21v.01"/>
      <path d="M12 7v3a2 2 0 0 1-2 2H7"/><path d="M9 12v3"/>
      <path d="M12 12h.01"/><path d="M12 18h.01"/>
      <path d="M18 9h.01"/><path d="M18 12h.01"/>
      <path d="M18 15h.01"/><path d="M15 18h.01"/>
    </svg>
  );


  return (
    <div className="container mx-auto max-w-5xl py-12 px-4 md:px-6">
      <div className="grid grid-cols-1 gap-8 md:grid-cols-2">
        <div className="relative h-96 w-full overflow-hidden rounded-lg shadow-lg">
          <Image
            src={animal.imageUrl}
            alt={`Photo of ${animal.name}`}
            data-ai-hint="animal pet"
            fill
            className="object-cover"
          />
        </div>
        <div className="flex flex-col justify-center space-y-4">
          <h1 className="font-headline text-5xl font-bold">{animal.name}</h1>
          <p className="text-xl text-muted-foreground">{animal.breed}</p>
          <div className="flex flex-wrap gap-2">
            <Badge variant="secondary" className="text-base">
              <MapPin className="mr-2 h-4 w-4 text-primary" /> {animal.status}
            </Badge>
            <Badge
              variant="outline"
              className={cn('text-base',
                animal.temperament === 'Docile' && 'border-blue-400 text-blue-800',
                animal.temperament === 'Hostile' && 'border-red-400 text-red-800',
                animal.temperament === 'Unknown' && 'border-gray-400 text-gray-800'
              )}
            >
              <Shield className={cn('mr-2 h-4 w-4',
                animal.temperament === 'Docile' && 'text-blue-500',
                animal.temperament === 'Hostile' && 'text-red-500',
                animal.temperament === 'Unknown' && 'text-gray-500'
              )} /> {animal.temperament}
            </Badge>
          </div>
          <p className="pt-2">{animal.description}</p>
        </div>
      </div>

      <div className="mt-12 grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2"><Stethoscope/>Medical History</CardTitle>
          </CardHeader>
          <CardContent>
            {animal.medicalHistory.length > 0 ? (
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Type</TableHead>
                    <TableHead>Date</TableHead>
                    <TableHead>Notes</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {animal.medicalHistory.map((record) => (
                    <TableRow key={record.id}>
                      <TableCell className="font-medium flex items-center gap-2">
                        <record.icon className="h-4 w-4 text-primary"/>
                        {record.type}
                      </TableCell>
                      <TableCell>{record.date}</TableCell>
                      <TableCell>{record.notes}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            ) : (
              <p className="text-muted-foreground">No medical records available.</p>
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle className="font-headline flex items-center gap-2"><QrCode/>Digital ID</CardTitle>
          </CardHeader>
          <CardContent className="flex flex-col items-center justify-center text-center">
            <QrCodeIcon/>
            <p className="mt-4 text-muted-foreground">Scan this animal's QR code collar to access this profile instantly.</p>
            <div className="mt-2 w-full rounded-md bg-muted px-3 py-2 text-sm font-mono break-all">
                {`https://petlink.app${animal.qrCodeUrl}`}
            </div>
          </CardContent>
        </Card>
      </div>
      
      <UpdateSuggestion />

    </div>
  );
}
