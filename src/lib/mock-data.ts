
import { Property, Quiz, TechnicalDocumentation, UserProfile } from './types';

export const mockUser: UserProfile = {
  id: 'user_1',
  email: 'drifttekniker@castellum.se',
  name: 'Anders Andersson',
  role: 'User',
  assignedProperties: ['prop_1', 'prop_2']
};

export const mockAdmin: UserProfile = {
  id: 'admin_1',
  email: 'admin@castellum.se',
  name: 'Admin User',
  role: 'Admin',
  assignedProperties: []
};

export const mockProperties: Property[] = [
  {
    id: 'prop_1',
    name: 'Gamlestaden 1:1',
    address: 'Gamlestadsvägen 2, Göteborg',
    thumbnail: 'https://picsum.photos/seed/cast1/400/300',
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
          },
          {
            id: 'hs_2',
            x: 60,
            y: 30,
            title: 'Ventilationsaggregat LB01',
            description: 'FTX-aggregat med roterande värmeväxlare. Servar konferensrummen.',
            category: 'Ventilation'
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
            description: 'Primär anslutning för fjärrvärme. Shuntgrupper för radiatorer.',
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
    title: 'Brandsäkerhet i Fastigheter',
    description: 'Testa dina kunskaper om brandcellsgränser och nödbelysning.',
    questions: [
      {
        question: 'Hur ofta ska nödbelysning kontrolleras enligt standard?',
        options: ['Varje månad', 'Varje kvartal', 'Varje halvår', 'En gång per år'],
        correctAnswerIndex: 0,
        explanation: 'Enligt gällande regler ska nödbelysning kontrolleras månadsvis för att säkerställa funktion vid strömavbrott.'
      }
    ]
  }
];

export const mockDocs: TechnicalDocumentation[] = [
  {
    id: 'doc_1',
    title: 'Klimatskalet',
    category: 'Konstruktion',
    content: `
# Underhåll av Klimatskalet

Klimatskalet är fastighetens yttersta barriär mot väder och vind. Det består av:
- Fönster och dörrar
- Ytterväggar
- Tak

## Periodiska kontroller
Kontrollera fönsterlister och tätningsmedel årligen för att minimera energiförluster.
    `
  }
];
