import { Property, Quiz, TechnicalInstallation, CommonFault, UserProfile, UEContactList } from './types';

export const mockUser: UserProfile = {
  id: 'user_1',
  email: 'drifttekniker@castellum.se',
  name: 'Anders Andersson',
  role: 'User',
  position: 'Teknisk förvaltare',
  assignedProperties: ['sthlm_isotopen_1', 'sthlm_oskaret_1', 'sthlm_lakaren_11', 'solna_sorbonne_1']
};

export const mockEmployees: UserProfile[] = [
  { id: 'emp_1', name: 'Erik Eriksson', email: 'erik@castellum.se', role: 'User', position: 'Fastighetsansvarig', assignedProperties: [] },
  { id: 'emp_2', name: 'Maria Larsson', email: 'maria@castellum.se', role: 'User', position: 'Teknisk förvaltare', assignedProperties: [] },
  { id: 'emp_3', name: 'Sven Svensson', email: 'sven@castellum.se', role: 'User', position: 'Kommersiell förvaltare', assignedProperties: [] },
  { id: 'emp_4', name: 'Anna Berg', email: 'anna@castellum.se', role: 'User', position: 'Biträdande teknisk förvaltare', assignedProperties: [] },
  { id: 'emp_5', name: 'Karl Karlsson', email: 'karl@castellum.se', role: 'User', position: 'Biträdande kommersiell förvaltare', assignedProperties: [] },
];

export const mockUEContactLists: UEContactList[] = [
  {
    id: 'ue_sthlm_centralt',
    name: 'Sthlm Centralt Service',
    businessArea: 'Sthlm Centralt',
    district: 'Stockholm',
    contacts: [
      { id: 'c1', service: 'Hiss', company: 'Kone', phone: '020-123 456', email: 'service@kone.se' },
      { id: 'c2', service: 'Kyla', company: 'Carrier', phone: '08-555 123', email: 'drift@carrier.se' },
      { id: 'c3', service: 'Rörmokare', company: 'Bravida', phone: '010-456 789', email: 'info@bravida.se' },
      { id: 'c4', service: 'Elektriker', company: 'Assemblin', phone: '010-111 222', email: 'service@assemblin.se' }
    ]
  },
  {
    id: 'ue_sthlm_norra',
    name: 'Sthlm Norra Service',
    businessArea: 'Sthlm Norra',
    district: 'Kista/Sollentuna',
    contacts: [
      { id: 'n1', service: 'Hiss', company: 'Schindler', phone: '020-222 333', email: 'info@schindler.se' },
      { id: 'n2', service: 'Ventilation', company: 'VentPartner', phone: '08-111 222', email: 'service@ventpartner.se' }
    ]
  }
];

const createProperty = (id: string, name: string, address: string, city: string, businessArea: string): Property => ({
  id,
  name,
  address,
  city,
  businessArea,
  district: city,
  thumbnail: `https://picsum.photos/seed/${id}/600/400`,
  personnel: {
    propertyManager: 'emp_1',
    technicalManager: 'emp_2',
    assistantTechnicalManager: 'emp_4',
    commercialManager: 'emp_3',
    assistantCommercialManager: 'emp_5'
  },
  ueContactListId: businessArea === 'Sthlm Norra' ? 'ue_sthlm_norra' : 'ue_sthlm_centralt',
  floorPlans: [
    {
      id: `fp_${id}_1`,
      title: 'Plan 1',
      imageUrl: `https://picsum.photos/seed/plan_${id}_1/1200/800`,
      hotspots: [
        { id: 'hs1', x: 30, y: 40, title: 'Undercentral', description: 'Huvudavstängning för fjärrvärme finns här.', category: 'Värme' },
        { id: 'hs2', x: 60, y: 20, title: 'Elcentral', description: 'Huvudsäkringar och mätare.', category: 'El' }
      ]
    }
  ]
});

export const mockProperties: Property[] = [
  // Sthlm Centralt
  createProperty('solna_aprikosen_3', 'Solna Aprikosen 3', 'Hemvärnsgatan 11-17', 'Solna', 'Sthlm Centralt'),
  createProperty('solna_bangarden_4', 'Solna Bangården 4', 'Huvudstagatan 5', 'Solna', 'Sthlm Centralt'),
  createProperty('solna_grasloken_1', 'Solna Gräslöken 1', 'Anderstorpsvägen 20-22', 'Solna', 'Sthlm Centralt'),
  createProperty('solna_herryarva_2', 'Solna Herrjärva 2', 'Slåttervägen 20', 'Solna', 'Sthlm Centralt'),
  createProperty('solna_sorbonne_1', 'Solna Sorbonne 1', 'Eugeniavägen 1', 'Solna', 'Sthlm Centralt'),
  createProperty('solna_sorbonne_2', 'Solna Sorbonne 2', 'Eugeniavägen 22', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sthlm_blastern_14', 'Stockholm Blästern 14', 'Gävlegatan 16, 18 A-C', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sthlm_gladan_4', 'Stockholm Gladan 4', 'Warfvinges väg 30', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sthlm_gladan_5', 'Stockholm Gladan 5', 'Warfvinges väg 22', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sthlm_gladan_6', 'Stockholm Gladan 6', 'Warfvinges väg 26', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sthlm_gladan_7', 'Stockholm Gladan 7', 'Warfvinges väg 28', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sthlm_godsvagnen_9', 'Stockholm Godsvagnen 9', 'Virkesvägen 21 B', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sthlm_hornsberg_10', 'Stockholm Hornsberg 10', 'Lindhagensgatan 133', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sthlm_isotopen_1', 'Stockholm Isotopen 1', 'Solnavägen 1E', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sthlm_klassforestandaren_3', 'Stockholm Klassföreståndaren 3', 'Torsgatan 11, 13', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sthlm_lustgarden_11', 'Stockholm Lustgården 11', 'Warfvinges väg 35', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sthlm_lustgarden_12', 'Stockholm Lustgården 12', 'Warfvinges väg 29-33', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sthlm_lakaren_10', 'Stockholm Läkaren 10', 'Torsgatan 12-20', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sthlm_lakaren_11', 'Stockholm Läkaren 11', 'Dalagatan 7', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sthlm_rotterdam_1', 'Stockholm Rotterdam 1', 'Hangövägen 20', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sthlm_stettin_5', 'Stockholm Stettin 5', 'Tegeluddsvägen 82', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sthlm_stettin_6', 'Stockholm Stettin 6', 'Tegeluddsvägen 96', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sthlm_tegeludden_13', 'Stockholm Tegeludden 13', 'Tegeluddsvägen 78', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sthlm_oskaret_1', 'Stockholm Öskaret 1', 'Torsgatan 22-30', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sby_rasten_4', 'Sundbyberg Råsten 4', 'Sturegatan 10', 'Sundbyberg', 'Sthlm Centralt'),
  createProperty('ub_kt_1_647', 'Upplands-Bro Kungsängens-Tibble 1:647', 'Mätarvägen 9', 'Kungsängen', 'Sthlm Centralt'),
  createProperty('ub_kt_1_648', 'Upplands-Bro Kungsängens-Tibble 1:648', 'Mätarvägen 17 A', 'Kungsängen', 'Sthlm Centralt'),
  createProperty('ub_viby_19_45', 'Upplands-Bro Viby 19:45', 'Kraftvägen 20', 'Kungsängen', 'Sthlm Centralt'),
  createProperty('ub_viby_19_48', 'Upplands-Bro Viby 19:48', 'Kraftvägen 22', 'Kungsängen', 'Sthlm Centralt'),
  createProperty('ub_ornas_1_17', 'Upplands-Bro Örnäs 1:17', 'Mätarvägen 45', 'Kungsängen', 'Sthlm Centralt'),
  createProperty('ub_ornas_1_28', 'Upplands-Bro Örnäs 1:28', 'Mätarvägen 47', 'Kungsängen', 'Sthlm Centralt'),
  createProperty('ub_ornas_1_29', 'Upplands-Bro Örnäs 1:29', 'Mätarvägen 51', 'Kungsängen', 'Sthlm Centralt'),
  createProperty('ub_ornas_1_30', 'Upplands-Bro Örnäs 1:30', 'Mätarvägen 55', 'Kungsängen', 'Sthlm Centralt'),

  // Sthlm Norra
  createProperty('danderyd_bergudden_8', 'Danderyd Bergudden 8', 'Berga Backe 2-4', 'Danderyd', 'Sthlm Norra'),
  createProperty('danderyd_muttern_3', 'Danderyd Muttern 3', 'Enebybergsvägen 8-12', 'Danderyd', 'Sthlm Norra'),
  createProperty('danderyd_svardet_7', 'Danderyd Svärdet 7', 'Svärdvägen 31', 'Danderyd', 'Sthlm Norra'),
  createProperty('stockholm_borgarfjord_5', 'Stockholm Borgarfjord 5', 'Torshamnsgatan 27', 'Kista', 'Sthlm Norra'),
  createProperty('stockholm_faroarna_3', 'Stockholm Färöarna 3', 'Jan Stenbecks Torg 17', 'Kista', 'Sthlm Norra'),

  // Sthlm Södra
  createProperty('haninge_jordbromalm_6_14', 'Haninge Jordbromalm 6:14', 'Lagervägen 11', 'Haninge', 'Sthlm Södra'),
  createProperty('huddinge_myren_9', 'Huddinge Myren 9', 'Smista Allé 37', 'Segeltorp', 'Sthlm Södra'),
  createProperty('stockholm_charkuteristen_1', 'Stockholm Charkuteristen 1', 'Hallvägen 25', 'Johanneshov', 'Sthlm Södra'),
];

export const mockInstallations: TechnicalInstallation[] = [
  {
    id: 'klimatskalet',
    title: 'Klimatskalet',
    category: 'Byggnad',
    description: 'Skyddar mot väder och vind. Innefattar isolering, U-värde och termografering.',
    detailedContent: 'Byggnadens klimatskal består av ytterväggar, tak, golv och fönster. Ett välisolerat skal med lågt U-värde minskar energibehovet drastiskt. Vi använder termografering för att hitta köldbryggor.',
    image: 'https://picsum.photos/seed/klimat/800/600',
    links: [{ label: 'Boverkets regler om isolering', url: 'https://www.boverket.se' }]
  },
  {
    id: 'varmesystem',
    title: 'Värmesystem',
    category: 'Värme',
    description: 'Fjärrvärme, värmepumpar och radiatorer/golvvärme.',
    detailedContent: 'Här går vi igenom undercentralens funktion, hur fjärrvärmeväxlare fungerar och hur vi optimerar framledningstemperaturer.',
    image: 'https://picsum.photos/seed/varme/800/600'
  },
  {
    id: 'kylsystem',
    title: 'Kylsystem',
    category: 'Kyla',
    description: 'Komfortkyla, processkyla, frikyla och distribution via fläktkonvektorer eller kylbafflar.',
    detailedContent: 'Systemet omfattar kylmaskiner och distribution. Vi fokuserar på effektiv drift av kylbafflar för att undvika kondens.',
    image: 'https://picsum.photos/seed/kyla/800/600'
  },
  {
    id: 'ventilation',
    title: 'Ventilation',
    category: 'Ventilation',
    description: 'FTX, flöden för olika verksamheter, CO₂-hantering.',
    detailedContent: 'Behandlar ventilationsprinciper, värmeåtervinning och behovsstyrd ventilation baserat på koldioxidhalt.',
    image: 'https://picsum.photos/seed/vent/800/600'
  },
  {
    id: 'el-system',
    title: 'El-system',
    category: 'El',
    description: 'Abonnemang, ansvar, gemensam vs eget.',
    detailedContent: 'Här går vi igenom el-distributionen i fastigheten och ansvarsfördelning mellan hyresgäst och fastighetsägare.',
    image: 'https://picsum.photos/seed/el/800/600'
  },
  {
    id: 'styrning-automation',
    title: 'Styrning och automation',
    category: 'Automation',
    description: 'Tidstyrning, närvarostyrning, AI-stöd.',
    detailedContent: 'Modern styrteknik för att optimera energianvändning baserat på faktiskt behov.',
    image: 'https://picsum.photos/seed/automation/800/600'
  },
  {
    id: 'sakerhet-brand',
    title: 'Säkerhet och brandskydd',
    category: 'Säkerhet',
    description: 'Brandlarm, sprinklers, rökventilation, reservkraft.',
    detailedContent: 'Genomgång av fastighetens brandskyddssystem och rutiner för systematiskt brandskyddsarbete (SBA).',
    image: 'https://picsum.photos/seed/brand/800/600'
  }
];

export const mockQuizzes: Quiz[] = [
  {
    id: 'q_brand',
    installationId: 'sakerhet-brand',
    title: 'Brandsäkerhet',
    description: 'Testa dina kunskaper om brandcellsgränser och nödbelysning.',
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
  },
  {
    id: 'q_vent',
    installationId: 'ventilation',
    title: 'Ventilation & FTX',
    description: 'Grundläggande kunskaper om luftflöden och värmeåtervinning.',
    questions: [
      {
        id: 'vq1',
        question: 'Vad står förkortningen FTX för?',
        options: ['Frånluft med Tillsats', 'Från- och Tilluftsventilation med värmeåtervinning', 'Fläkt- och Turbinsystem X'],
        correctAnswerIndex: 1,
        explanation: 'FTX innebär mekanisk till- och frånluftsventilation med värmeåtervinning.'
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
