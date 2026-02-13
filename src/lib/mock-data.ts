import { Property, Quiz, TechnicalInstallation, CommonFault, UserProfile, UEContactList } from './types';

export const mockUser: UserProfile = {
  id: 'user_1',
  email: 'drifttekniker@castellum.se',
  name: 'Anders Andersson',
  role: 'User',
  position: 'Teknisk förvaltare',
  assignedProperties: ['prop_1', 'prop_2']
};

export const mockEmployees: UserProfile[] = [
  { id: 'emp_1', name: 'Erik Eriksson', email: 'erik@castellum.se', role: 'User', position: 'Fastighetsansvarig', assignedProperties: [] },
  { id: 'emp_2', name: 'Maria Larsson', email: 'maria@castellum.se', role: 'User', position: 'Teknisk förvaltare', assignedProperties: [] },
  { id: 'emp_3', name: 'Sven Svensson', email: 'sven@castellum.se', role: 'User', position: 'Kommersiell förvaltare', assignedProperties: [] },
  { id: 'emp_4', name: 'Anna Berg', email: 'anna@castellum.se', role: 'User', position: 'Biträdande teknisk förvaltare', assignedProperties: [] },
];

export const mockUEContactLists: UEContactList[] = [
  {
    id: 'ue_1',
    name: 'Gbg - Gamlestaden Service',
    businessArea: 'Väst',
    district: 'Gamlestaden',
    contacts: [
      { id: 'c1', service: 'Hiss', company: 'Kone', phone: '020-123 456', email: 'service@kone.se' },
      { id: 'c2', service: 'Kyla', company: 'Carrier', phone: '08-555 123', email: 'drift@carrier.se' }
    ]
  }
];

export const mockProperties: Property[] = [
  {
    id: 'prop_1',
    name: 'Gamlestaden 1:1',
    address: 'Gamlestadsvägen 2',
    city: 'Göteborg',
    businessArea: 'Väst',
    district: 'Gamlestaden',
    thumbnail: 'https://picsum.photos/seed/cast1/400/300',
    personnel: {
      propertyManager: 'emp_1',
      technicalManager: 'emp_2'
    },
    ueContactListId: 'ue_1',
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
    address: 'Sveavägen 45',
    city: 'Stockholm',
    businessArea: 'Stockholm Norr',
    district: 'City',
    thumbnail: 'https://picsum.photos/seed/cast2/400/300',
    personnel: {
      propertyManager: 'emp_1',
      technicalManager: 'emp_2'
    },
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

export const mockInstallations: TechnicalInstallation[] = [
  {
    id: 'klimatskalet',
    title: 'Klimatskalet',
    category: 'Byggnad',
    description: 'Skyddar mot väder och vind. Innefattar isolering, U-värde och termografering.',
    detailedContent: 'Byggnadens klimatskal består av ytterväggar, tak, golv och fönster. Ett välisolerat skal med lågt U-värde minskar energibehovet drastiskt. Vi använder termografering för att hitta köldbryggor.',
    image: 'https://picsum.photos/seed/klimat/800/600',
    links: [
      { label: 'Boverkets regler om isolering', url: 'https://www.boverket.se' }
    ]
  },
  {
    id: 'varmesystem',
    title: 'Värmesystem',
    category: 'VVS',
    description: 'Fjärrvärme, värmepumpar och distribution via radiatorer eller golvvärme.',
    detailedContent: 'Här går vi igenom undercentralens funktion, hur fjärrvärmeväxlare fungerar och hur vi optimerar framledningstemperaturer baserat på utomhusklimat.',
    image: 'https://picsum.photos/seed/varme/800/600'
  },
  {
    id: 'kylsystem',
    title: 'Kylsystem',
    category: 'VVS',
    description: 'Komfortkyla och processkyla via fläktkonvektorer och kylbafflar.',
    detailedContent: 'Systemet omfattar kylmaskiner, frikyla och distribution. Vi fokuserar på effektiv drift av kylbafflar för att undvika kondensproblem.',
    image: 'https://picsum.photos/seed/kyla/800/600'
  }
];

export const mockQuizzes: Quiz[] = [
  {
    id: 'q_brand',
    installationId: 'sakerhet-brand',
    title: 'Brandsäkerhet',
    description: 'Testa dina kunskaper om brandcellsgränser och nödbelysning.',
    progress: 0,
    questions: [
      {
        id: 'bq1',
        question: 'Hur ofta ska nödbelysning kontrolleras?',
        options: ['Varje månad', 'Varje kvartal', 'En gång per år'],
        correctAnswerIndex: 0,
        explanation: 'Enligt gällande regler ska nödbelysning kontrolleras månadsvis för att säkerställa funktion.'
      }
    ]
  }
];

export const mockFaults: CommonFault[] = [
  {
    id: 'fault_1',
    title: 'Kallt i kontorslokal',
    category: 'Värme',
    guide: '1. Kontrollera termostater. 2. Se över tilluftsflöden. 3. Kontrollera radiatorventiler.'
  }
];
