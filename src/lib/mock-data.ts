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
  },
  {
    id: 'ventilation',
    title: 'Ventilation',
    category: 'VVS',
    description: 'FTX-system, luftflöden och styrning baserat på CO₂-nivåer.',
    detailedContent: 'Luftbehandlingsaggregat (LB-aggregat) med värmeåtervinning. Vi mäter koldioxidhalter för att styra flöden efter behov (VAV).',
    image: 'https://picsum.photos/seed/vent/800/600'
  },
  {
    id: 'el-system',
    title: 'El-system',
    category: 'El',
    description: 'Abonnemang, ansvarsfördelning och skillnaden på gemensam vs egen el.',
    detailedContent: 'Hantering av ställverk, säkringar och mätning. Förståelse för hur hyresgästens förbrukning skiljer sig från fastighetselen.',
    image: 'https://picsum.photos/seed/el/800/600'
  },
  {
    id: 'styr-automation',
    title: 'Styrning och automation',
    category: 'Automation',
    description: 'Tidstyrning, närvarostyrning och framtidens AI-stöd.',
    detailedContent: 'BMS-systemet (Building Management System) är hjärnan i fastigheten. Vi använder närvarogivare och AI för att optimera drift dygnet runt.',
    image: 'https://picsum.photos/seed/automation/800/600'
  },
  {
    id: 'sakerhet-brand',
    title: 'Säkerhet och brandskydd',
    category: 'Säkerhet',
    description: 'Brandlarm, sprinklers, rökventilation och reservkraft.',
    detailedContent: 'Systematisk brandskyddskontroll (SBA) och funktionstest av nödbelysning och sprinklersystem.',
    image: 'https://picsum.photos/seed/brand/800/600'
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
      },
      {
        id: 'bq2',
        question: 'Vad är syftet med en brandcellsgräns?',
        options: ['Att dämpa ljud', 'Att hindra brand och rök från att sprida sig', 'Att fungera som bärande vägg'],
        correctAnswerIndex: 1,
        explanation: 'Brandcellsgränser är till för att sektionera byggnaden och fördröja spridning.'
      }
    ]
  },
  {
    id: 'q_klimat',
    installationId: 'klimatskalet',
    title: 'Klimatskalet',
    description: 'Frågor om isolering och termografering.',
    questions: [
      {
        id: 'kq1',
        question: 'Vad mäter man med ett U-värde?',
        options: ['Värmeledningsförmåga', 'Ljudisolering', 'Luftfuktighet'],
        correctAnswerIndex: 0,
        explanation: 'U-värdet anger hur mycket värme som passerar genom en kvadratmeter av en byggnadsdel.'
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
  },
  {
    id: 'fault_2',
    title: 'Dålig luftkvalitet',
    category: 'Ventilation',
    guide: '1. Kontrollera filterstatus. 2. Se över CO2-givare. 3. Kontrollera remspänning i fläktar.'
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
