import { Property, Quiz, TechnicalInstallation, CommonFault, Contact, UserProfile } from './types';

export const mockUser: UserProfile = {
  id: 'user_1',
  email: 'drifttekniker@castellum.se',
  name: 'Anders Andersson',
  role: 'User',
  assignedProperties: ['prop_1', 'prop_2']
};

export const mockProperties: Property[] = [
  {
    id: 'prop_1',
    name: 'Gamlestaden 1:1',
    address: 'Gamlestadsvägen 2, Göteborg',
    thumbnail: 'https://picsum.photos/seed/cast1/400/300',
    activeTasks: 1,
    floorPlans: [
      {
        id: 'fp_1',
        title: 'Plan 1 - Kontorslandskap',
        imageUrl: 'https://picsum.photos/seed/plan1/1200/800',
        hotspots: [
          {
            id: 'hs_1',
            x: 25,
            y: 40,
            title: 'El-central A1',
            description: 'Huvudcentral för norra flygeln. Innehåller jordfelsbrytare för belysning.',
            category: 'El'
          }
        ]
      }
    ]
  },
  {
    id: 'prop_2',
    name: 'Kopparholmen',
    address: 'Sveavägen 45, Stockholm',
    thumbnail: 'https://picsum.photos/seed/cast2/400/300',
    activeTasks: 2,
    floorPlans: [
      {
        id: 'fp_2',
        title: 'Källarplan - Undercentral',
        imageUrl: 'https://picsum.photos/seed/plan2/1200/800',
        hotspots: [
          {
            id: 'hs_3',
            x: 50,
            y: 50,
            title: 'Fjärrvärmecentral',
            description: 'Primär anslutning för fjärrvärme.',
            category: 'Värme'
          }
        ]
      }
    ]
  }
];

export const mockQuizzes: Quiz[] = [
  {
    id: 'q_1',
    title: 'Brandsäkerhet',
    description: 'Testa dina kunskaper om brandcellsgränser och nödbelysning.',
    progress: 0,
    questions: [
      {
        question: 'Hur ofta ska nödbelysning kontrolleras?',
        options: ['Varje månad', 'Varje kvartal', 'En gång per år'],
        correctAnswerIndex: 0,
        explanation: 'Enligt gällande regler ska nödbelysning kontrolleras månadsvis.'
      }
    ]
  },
  {
    id: 'q_2',
    title: 'Sprinkler',
    description: 'Allt om underhåll och funktion för automatiska släcksystem.',
    progress: 0,
    questions: []
  },
  {
    id: 'q_3',
    title: 'Ventilation',
    description: 'Driftoptimering och filterbyten i moderna luftbehandlingsaggregat.',
    progress: 0,
    questions: []
  },
  {
    id: 'q_4',
    title: 'Värme & Kyla',
    description: 'Hantering av undercentraler och termostater för optimalt inneklimat.',
    progress: 0,
    questions: []
  }
];

export const mockInstallations: TechnicalInstallation[] = [
  {
    id: 'inst_1',
    title: 'Styrsystem (BMS)',
    category: 'Automation',
    content: 'Beskrivning av fastighetens centrala styrsystem och larmhantering.'
  }
];

export const mockFaults: CommonFault[] = [
  {
    id: 'fault_1',
    title: 'Kallt i kontorslokal',
    category: 'Värme',
    guide: '1. Kontrollera termostater. 2. Se över tilluftsflöden.'
  }
];

export const mockContacts: Contact[] = [
  {
    id: 'c_1',
    name: 'Teknisk Förvaltare',
    role: 'Fastighetsansvarig',
    phone: '010-123 45 67',
    email: 'forvaltare@castellum.se'
  }
];