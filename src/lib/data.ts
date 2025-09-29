import type { Animal } from './types';
import { Pill, ShieldCheck, Scissors, Syringe } from 'lucide-react';

export const animals: Animal[] = [
  {
    id: '1',
    name: 'Buddy',
    breed: 'Vira-lata Caramelo',
    temperament: 'Dócil',
    status: 'Abrigado',
    imageUrl: 'https://picsum.photos/seed/buddy/600/400',
    qrCodeUrl: '/animals/1',
    description: 'Buddy é um cão amigável e enérgico que adora brincar de buscar. Ele foi encontrado vagando perto do parque da cidade e agora está sob os cuidados de uma ONG local. Ele é bom com crianças e outros cães.',
    medicalHistory: [
      { id: 'm1', date: '2024-05-20', type: 'Vacinação', notes: 'Vacinas contra raiva e V10 administradas.', icon: Syringe },
      { id: 'm2', date: '2024-05-20', type: 'Vermifugação', notes: 'Tratamento padrão de vermifugação.', icon: Pill },
      { id: 'm3', date: '2024-06-01', type: 'Tratamento Antipulgas', notes: 'Prevenção mensal contra pulgas e carrapatos.', icon: ShieldCheck },
    ],
  },
  {
    id: '2',
    name: 'Whiskers',
    breed: 'Pelo Curto Doméstico',
    temperament: 'Desconhecido',
    status: 'Na Rua',
    imageUrl: 'https://picsum.photos/seed/whiskers/600/400',
    qrCodeUrl: '/animals/2',
    description: 'Whiskers é um gato cauteloso, frequentemente visto no beco atrás do mercado antigo. Parece saudável, mas é muito tímido e evita contato humano. Membros da comunidade deixam comida e água para ele.',
    medicalHistory: [],
  },
  {
    id: '3',
    name: 'Rocky',
    breed: 'Pastor Alemão',
    temperament: 'Hostil',
    status: 'Na Rua',
    imageUrl: 'https://picsum.photos/seed/rocky/600/400',
    qrCodeUrl: '/animals/3',
    description: 'Rocky é um cão de grande porte muito protetor de seu território perto do parque industrial. Ele parece estar com medo e pode agir de forma agressiva se for abordado. Por favor, relate avistamentos a uma distância segura.',
    medicalHistory: [],
  },
  {
    id: '4',
    name: 'Luna',
    breed: 'Mestiça de Siamês',
    temperament: 'Dócil',
    status: 'Abrigado',
    imageUrl: 'https://picsum.photos/seed/luna/600/400',
    qrCodeUrl: '/animals/4',
    description: 'Luna é uma gata linda e carinhosa que adora um colo. Ela foi resgatada após ser abandonada e agora está procurando um lar para sempre. Ela já foi totalmente avaliada por um veterinário.',
    medicalHistory: [
      { id: 'm4', date: '2024-04-10', type: 'Vacinação', notes: 'Série de vacinas V4 concluída.', icon: Syringe },
      { id: 'm5', date: '2024-04-10', type: 'Esterilização', notes: 'Castrada.', icon: Scissors },
      { id: 'm6', date: '2024-05-15', type: 'Tratamento Antipulgas', notes: 'Prevenção mensal contra pulgas e carrapatos.', icon: ShieldCheck },
    ],
  },
];
