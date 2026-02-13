import { Property, Quiz, TechnicalInstallation, CommonFault, UserProfile, UEContactList } from './types';

export const mockUser: UserProfile = {
  id: 'user_1',
  email: 'drifttekniker@castellum.se',
  name: 'Anders Andersson',
  role: 'User',
  position: 'Teknisk förvaltare',
  assignedProperties: ['sthlm_isotopen_1', 'sthlm_oskaret_1', 'sthlm_lakaren_11']
};

export const mockEmployees: UserProfile[] = [
  { id: 'emp_1', name: 'Erik Eriksson', email: 'erik@castellum.se', role: 'User', position: 'Fastighetsansvarig', assignedProperties: [] },
  { id: 'emp_2', name: 'Maria Larsson', email: 'maria@castellum.se', role: 'User', position: 'Teknisk förvaltare', assignedProperties: [] },
  { id: 'emp_3', name: 'Sven Svensson', email: 'sven@castellum.se', role: 'User', position: 'Kommersiell förvaltare', assignedProperties: [] },
  { id: 'emp_4', name: 'Anna Berg', email: 'anna@castellum.se', role: 'User', position: 'Biträdande teknisk förvaltare', assignedProperties: [] },
];

export const mockUEContactLists: UEContactList[] = [
  {
    id: 'ue_sthlm_centralt',
    name: 'Sthlm - Centralt Service',
    businessArea: 'Centralt',
    district: 'Stockholm',
    contacts: [
      { id: 'c1', service: 'Hiss', company: 'Kone', phone: '020-123 456', email: 'service@kone.se' },
      { id: 'c2', service: 'Kyla', company: 'Carrier', phone: '08-555 123', email: 'drift@carrier.se' },
      { id: 'c3', service: 'Rörmokare', company: 'Bravida', phone: '010-456 789', email: 'info@bravida.se' },
      { id: 'c4', service: 'Elektriker', company: 'Assemblin', phone: '010-111 222', email: 'service@assemblin.se' }
    ]
  }
];

const createProperty = (id: string, name: string, city: string, address: string): Property => ({
  id,
  name,
  address,
  city,
  businessArea: 'Centralt',
  district: city,
  thumbnail: `https://picsum.photos/seed/${id}/400/300`,
  personnel: {
    propertyManager: 'emp_1',
    technicalManager: 'emp_2'
  },
  ueContactListId: 'ue_sthlm_centralt',
  floorPlans: [
    {
      id: `fp_${id}`,
      title: 'Plan 1',
      imageUrl: `https://picsum.photos/seed/plan_${id}/1200/800`,
      hotspots: []
    }
  ]
});

export const mockProperties: Property[] = [
  createProperty('sthlm_isotopen_1', 'Isotopen 1', 'Stockholm', 'Isotopvägen 1'),
  createProperty('ub_ornas_1_17', 'Örnäs 1:17', 'Upplands-Bro', 'Örnäsvägen 17'),
  createProperty('sthlm_oskaret_1', 'Öskaret 1', 'Stockholm', 'Öskargatan 1'),
  createProperty('solna_sorbonne_1', 'Sorbonne 1', 'Solna', 'Sorbonnevägen 1'),
  createProperty('sthlm_klassforestandaren_3', 'Klassföreståndaren 3', 'Stockholm', 'Skolvägen 3'),
  createProperty('sthlm_lakaren_11', 'Läkaren 11', 'Stockholm', 'Läkargatan 11'),
  createProperty('ub_viby_19_45', 'Viby 19:45', 'Upplands-Bro', 'Vibyvägen 45'),
  createProperty('ub_viby_19_48', 'Viby 19:48', 'Upplands-Bro', 'Vibyvägen 48'),
  createProperty('solna_herryarva_2', 'Herrjärva 2', 'Solna', 'Herrjärvavägen 2'),
  createProperty('solna_aprikosen_3', 'Aprikosen 3', 'Solna', 'Aprikosvägen 3'),
  createProperty('sby_rasten_4', 'Råsten 4', 'Sundbyberg', 'Råstensgatan 4'),
  createProperty('sthlm_lustgarden_11', 'Lustgården 11', 'Stockholm', 'Lustgårdsgatan 11'),
  createProperty('sthlm_lakaren_10', 'Läkaren 10', 'Stockholm', 'Läkargatan 10'),
  createProperty('sthlm_lustgarden_12', 'Lustgården 12', 'Stockholm', 'Lustgårdsgatan 12'),
  createProperty('sthlm_rotterdam_1', 'Rotterdam 1', 'Stockholm', 'Rotterdamsgatan 1'),
  createProperty('solna_sorbonne_2', 'Sorbonne 2', 'Solna', 'Sorbonnevägen 2'),
  createProperty('sthlm_stettin_5', 'Stettin 5', 'Stockholm', 'Stettingatan 5'),
  createProperty('sthlm_stettin_6', 'Stettin 6', 'Stockholm', 'Stettingatan 6'),
  createProperty('sthlm_tegeludden_13', 'Tegeludden 13', 'Stockholm', 'Tegeluddsvägen 13'),
  createProperty('solna_bangarden_4', 'Bangården 4', 'Solna', 'Bangårdsvägen 4'),
  createProperty('ub_ornas_1_30', 'Örnäs 1:30', 'Upplands-Bro', 'Örnäsvägen 30'),
  createProperty('sthlm_hornsberg_10', 'Hornsberg 10', 'Stockholm', 'Hornsbergs strand 10'),
  createProperty('solna_grasloken_1', 'Gräslöken 1', 'Solna', 'Gräslöksvägen 1'),
  createProperty('ub_ornas_1_29', 'Örnäs 1:29', 'Upplands-Bro', 'Örnäsvägen 29'),
  createProperty('ub_ornas_1_28', 'Örnäs 1:28', 'Upplands-Bro', 'Örnäsvägen 28'),
  createProperty('sthlm_godsvagnen_9', 'Godsvagnen 9', 'Stockholm', 'Godsvagnsvägen 9'),
  createProperty('sthlm_gladan_5', 'Gladan 5', 'Stockholm', 'Gladvägen 5'),
  createProperty('sthlm_gladan_6', 'Gladan 6', 'Stockholm', 'Gladvägen 6'),
  createProperty('ub_kt_1_647', 'Kungsängens-Tibble 1:647', 'Upplands-Bro', 'Tibblevägen 647'),
  createProperty('ub_kt_1_648', 'Kungsängens-Tibble 1:648', 'Upplands-Bro', 'Tibblevägen 648'),
  createProperty('sthlm_gladan_7', 'Gladan 7', 'Stockholm', 'Gladvägen 7'),
  createProperty('sthlm_gladan_4', 'Gladan 4', 'Stockholm', 'Gladvägen 4'),
  createProperty('sthlm_blastern_14', 'Blästern 14', 'Stockholm', 'Blästervägen 14'),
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
    category: 'Ventilation',
    description: 'FTX, flöden för olika verksamheter, CO₂-hantering.',
    detailedContent: 'Här behandlas ventilationsprinciper, värmeåtervinning och behovsstyrd ventilation baserat på koldioxidhalt.',
    image: 'https://picsum.photos/seed/vent/800/600'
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
        question: 'Vilken färg har vanligtvis en hänvisningsarmatur?',
        options: ['Röd', 'Grön', 'Blå'],
        correctAnswerIndex: 1,
        explanation: 'Hänvisningsarmaturer är gröna enligt svensk standard.'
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
