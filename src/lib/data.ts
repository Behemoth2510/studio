import type { Animal } from './types';
import { Pill, ShieldCheck, Scissors, Syringe } from 'lucide-react';

export const animals: Animal[] = [
  {
    id: '1',
    name: 'Buddy',
    breed: 'Golden Retriever Mix',
    temperament: 'Docile',
    status: 'In Care',
    imageUrl: 'https://picsum.photos/seed/buddy/600/400',
    qrCodeUrl: '/animals/1',
    description: 'Buddy is a friendly and energetic dog who loves to play fetch. He was found wandering near the city park and is now under the care of a local NGO. He is good with children and other dogs.',
    medicalHistory: [
      { id: 'm1', date: '2024-05-20', type: 'Vaccination', notes: 'Rabies and DHPP vaccines administered.', icon: Syringe },
      { id: 'm2', date: '2024-05-20', type: 'Deworming', notes: 'Standard deworming treatment.', icon: Pill },
      { id: 'm3', date: '2024-06-01', type: 'Flea Treatment', notes: 'Monthly flea and tick prevention.', icon: ShieldCheck },
    ],
  },
  {
    id: '2',
    name: 'Whiskers',
    breed: 'Domestic Shorthair',
    temperament: 'Unknown',
    status: 'On Street',
    imageUrl: 'https://picsum.photos/seed/whiskers/600/400',
    qrCodeUrl: '/animals/2',
    description: 'Whiskers is a cautious cat often seen in the alley behind the old market. Appears healthy but is very shy and avoids human contact. Community members leave food and water out.',
    medicalHistory: [],
  },
  {
    id: '3',
    name: 'Rocky',
    breed: 'German Shepherd',
    temperament: 'Hostile',
    status: 'On Street',
    imageUrl: 'https://picsum.photos/seed/rocky/600/400',
    qrCodeUrl: '/animals/3',
    description: 'Rocky is a large dog that is very protective of his territory near the industrial park. He seems to be fearful and may act aggressively if approached. Please report sightings from a safe distance.',
    medicalHistory: [],
  },
  {
    id: '4',
    name: 'Luna',
    breed: 'Siamese Mix',
    temperament: 'Docile',
    status: 'In Care',
    imageUrl: 'https://picsum.photos/seed/luna/600/400',
    qrCodeUrl: '/animals/4',
    description: 'Luna is a beautiful and affectionate cat who enjoys cuddling. She was rescued after being abandoned and is now looking for a forever home. She has been fully vetted.',
    medicalHistory: [
      { id: 'm4', date: '2024-04-10', type: 'Vaccination', notes: 'FVRCP vaccine series completed.', icon: Syringe },
      { id: 'm5', date: '2024-04-10', type: 'Sterilization', notes: 'Spayed.', icon: Scissors },
      { id: 'm6', date: '2024-05-15', type: 'Flea Treatment', notes: 'Monthly flea and tick prevention.', icon: ShieldCheck },
    ],
  },
];
