import type { Parish, Event, Community, BibleVerse, Donation } from '../lib/supabase';

export const mockParishes: Parish[] = [
  {
    id: '1',
    name: 'Cathédrale Saint-Jean',
    address: '4 Place Saint-Jean',
    city: 'Lyon',
    postal_code: '69005',
    latitude: 45.7608,
    longitude: 4.8271,
    phone: '04 78 92 82 29',
    email: 'contact@cathedrale-lyon.fr',
    mass_schedule: {
      'Lundi-Vendredi': ['7h00', '12h15', '18h30'],
      'Samedi': ['7h00', '18h30'],
      'Dimanche': ['8h30', '10h30', '18h00']
    },
    description: 'Cathédrale primatiale située au cœur du Vieux Lyon',
    active: true,
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    name: 'Église Saint-Pierre',
    address: '12 Rue de la République',
    city: 'Paris',
    postal_code: '75001',
    latitude: 48.8631,
    longitude: 2.3364,
    phone: '01 42 60 13 96',
    email: 'contact@stpierre-paris.fr',
    mass_schedule: {
      'Lundi-Vendredi': ['12h30', '18h00'],
      'Samedi': ['18h00'],
      'Dimanche': ['9h00', '11h00', '18h30']
    },
    description: 'Église paroissiale au centre de Paris',
    active: true,
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '3',
    name: 'Basilique Notre-Dame',
    address: '8 Avenue Jean Médecin',
    city: 'Nice',
    postal_code: '06000',
    latitude: 43.7043,
    longitude: 7.2672,
    phone: '04 93 88 57 57',
    email: 'contact@notredame-nice.fr',
    mass_schedule: {
      'Lundi-Vendredi': ['7h30', '18h00'],
      'Samedi': ['18h00'],
      'Dimanche': ['10h00', '18h00']
    },
    description: 'Basilique emblématique de Nice',
    active: true,
    created_at: '2024-01-01T00:00:00Z'
  }
];

export const mockEvents: Event[] = [
  {
    id: '1',
    title: 'Messe de Pâques',
    description: 'Célébration solennelle de la résurrection du Christ',
    event_date: '2025-04-20T10:00:00Z',
    location: 'Cathédrale Saint-Jean',
    parish_id: '1',
    category: 'liturgique',
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    title: 'Concert de Noël',
    description: 'Concert de chants de Noël par la chorale paroissiale',
    event_date: '2025-12-20T20:00:00Z',
    location: 'Église Saint-Pierre',
    parish_id: '2',
    category: 'culturel',
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '3',
    title: 'Retraite spirituelle des jeunes',
    description: 'Weekend de prière et de partage pour les 18-35 ans',
    event_date: '2025-03-15T18:00:00Z',
    location: 'Monastère de la Paix',
    parish_id: '1',
    category: 'spirituel',
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '4',
    title: 'Journée de la Miséricorde',
    description: 'Adoration, confessions et témoignages',
    event_date: '2025-04-06T14:00:00Z',
    location: 'Basilique Notre-Dame',
    parish_id: '3',
    category: 'liturgique',
    created_at: '2024-01-01T00:00:00Z'
  }
];

export const mockCommunities: Community[] = [
  {
    id: '1',
    name: 'Jeunes Chrétiens Lyon',
    description: 'Groupe de jeunes de 18 à 35 ans pour partager la foi',
    category: 'jeunes',
    contact_email: 'jeunes@cathedrale-lyon.fr',
    meeting_day: 'Vendredi',
    meeting_time: '19h30',
    parish_id: '1',
    active: true,
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    name: 'Chorale Sainte-Cécile',
    description: 'Chorale paroissiale chantant lors des messes dominicales',
    category: 'chorale',
    contact_email: 'chorale@stpierre-paris.fr',
    meeting_day: 'Jeudi',
    meeting_time: '20h00',
    parish_id: '2',
    active: true,
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '3',
    name: 'Scouts Saint-Georges',
    description: 'Troupe scoute pour les 8-17 ans',
    category: 'scouts',
    contact_email: 'scouts@cathedrale-lyon.fr',
    meeting_day: 'Samedi',
    meeting_time: '14h00',
    parish_id: '1',
    active: true,
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '4',
    name: 'Groupe de prière',
    description: 'Rencontre hebdomadaire de prière et de partage',
    category: 'priere',
    contact_email: 'priere@notredame-nice.fr',
    meeting_day: 'Mercredi',
    meeting_time: '18h30',
    parish_id: '3',
    active: true,
    created_at: '2024-01-01T00:00:00Z'
  }
];

export const mockBibleVerses: BibleVerse[] = [
  {
    id: '1',
    reference: 'Jean 3:16',
    text: 'Car Dieu a tant aimé le monde qu\'il a donné son Fils unique, afin que quiconque croit en lui ne périsse point, mais qu\'il ait la vie éternelle.',
    book: 'Jean',
    chapter: 3,
    verse: 16,
    translation: 'LSG',
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '2',
    reference: 'Psaume 23:1',
    text: 'L\'Éternel est mon berger: je ne manquerai de rien.',
    book: 'Psaumes',
    chapter: 23,
    verse: 1,
    translation: 'LSG',
    created_at: '2024-01-01T00:00:00Z'
  },
  {
    id: '3',
    reference: 'Philippiens 4:13',
    text: 'Je puis tout par celui qui me fortifie.',
    book: 'Philippiens',
    chapter: 4,
    verse: 13,
    translation: 'LSG',
    created_at: '2024-01-01T00:00:00Z'
  }
];

export const mockDonations: Donation[] = [
  {
    id: '1',
    amount: 50,
    donor_name: 'Marie Dupont',
    donor_email: 'marie.dupont@email.fr',
    parish_id: '1',
    message: 'Pour les œuvres de charité',
    donation_date: '2024-12-15T10:00:00Z',
    created_at: '2024-12-15T10:00:00Z'
  },
  {
    id: '2',
    amount: 100,
    donor_name: 'Pierre Martin',
    donor_email: 'pierre.martin@email.fr',
    parish_id: '2',
    message: 'Soutien à la paroisse',
    donation_date: '2024-12-20T14:30:00Z',
    created_at: '2024-12-20T14:30:00Z'
  },
  {
    id: '3',
    amount: 75,
    donor_name: 'Sophie Bernard',
    donor_email: 'sophie.bernard@email.fr',
    parish_id: '1',
    message: 'Pour la restauration de l\'église',
    donation_date: '2025-01-05T09:15:00Z',
    created_at: '2025-01-05T09:15:00Z'
  }
];

export const mockStats = {
  totalParishes: mockParishes.length,
  totalUsers: 1247,
  totalCommunities: mockCommunities.length,
  totalEvents: mockEvents.length,
  totalDonations: mockDonations.reduce((sum, d) => sum + d.amount, 0),
  monthlyStats: [
    { month: 'Jan', donations: 450, users: 150 },
    { month: 'Fév', donations: 520, users: 180 },
    { month: 'Mar', donations: 680, users: 220 },
    { month: 'Avr', donations: 590, users: 195 },
    { month: 'Mai', donations: 720, users: 240 },
    { month: 'Jun', donations: 650, users: 210 }
  ],
  communityCategories: [
    { name: 'Jeunes', count: 5 },
    { name: 'Chorales', count: 3 },
    { name: 'Scouts', count: 2 },
    { name: 'Prière', count: 4 }
  ]
};
