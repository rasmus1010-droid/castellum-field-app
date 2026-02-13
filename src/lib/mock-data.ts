
import { Property, Quiz, TechnicalInstallation, CommonFault, UserProfile, UEContactList } from './types';

export const mockUser: UserProfile = {
  id: 'user_1',
  email: 'drifttekniker@castellum.se',
  name: 'Anders Andersson',
  role: 'User',
  position: 'Teknisk förvaltare',
  assignedProperties: ['sthlm_isotopen_1', 'sthlm_oskaret_1']
};

export const mockEmployees: UserProfile[] = [
  { id: 'emp_1', name: 'Erik Eriksson', email: 'erik@castellum.se', role: 'User', position: 'Fastighetsansvarig', assignedProperties: [] },
  { id: 'emp_2', name: 'Maria Larsson', email: 'maria@castellum.se', role: 'User', position: 'Teknisk förvaltare', assignedProperties: [] },
  { id: 'emp_3', name: 'Sven Svensson', email: 'sven@castellum.se', role: 'User', position: 'Kommersiell förvaltare', assignedProperties: [] },
  { id: 'emp_4', name: 'Anna Berg', email: 'anna@castellum.se', role: 'User', position: 'Biträdande teknisk förvaltare', assignedProperties: [] },
  { id: 'emp_5', name: 'Karl Karlsson', email: 'karl@castellum.se', role: 'User', position: 'Biträdande kommersiell förvaltare', assignedProperties: [] },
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
  floorPlans: []
});

export const mockProperties: Property[] = [
  // Centralt
  createProperty('solna_aprikosen_3', 'Solna Aprikosen 3', 'Hemvärnsgatan 11-17', 'Solna', 'Sthlm Centralt'),
  createProperty('solna_bangarden_4', 'Solna Bangården 4', 'Huvudstagatan 5', 'Solna', 'Sthlm Centralt'),
  createProperty('solna_grasloken_1', 'Solna Gräslöken 1', 'Anderstorpsvägen 20-22', 'Solna', 'Sthlm Centralt'),
  createProperty('solna_herryarva_2', 'Solna Herrjärva 2', 'Slåttervägen 20', 'Solna', 'Sthlm Centralt'),
  createProperty('solna_sorbonne_1', 'Solna Sorbonne 1', 'Eugeniavägen 1', 'Solna', 'Sthlm Centralt'),
  createProperty('sthlm_blastern_14', 'Stockholm Blästern 14', 'Gävlegatan 16, 18 A-C', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sthlm_gladan_4', 'Stockholm Gladan 4', 'Warfvinges väg 30', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sthlm_isotopen_1', 'Stockholm Isotopen 1', 'Solnavägen 1E', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sthlm_lakaren_11', 'Stockholm Läkaren 11', 'Dalagatan 7', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sthlm_oskaret_1', 'Stockholm Öskaret 1', 'Torsgatan 22-30', 'Stockholm', 'Sthlm Centralt'),
  
  // Norra
  createProperty('danderyd_bergudden_8', 'Danderyd Bergudden 8', 'Berga Backe 2-4', 'Danderyd', 'Sthlm Norra'),
  createProperty('stockholm_borgarfjord_5', 'Stockholm Borgarfjord 5', 'Torshamnsgatan 27', 'Kista', 'Sthlm Norra'),
  createProperty('stockholm_faroarna_3', 'Stockholm Färöarna 3', 'Jan Stenbecks Torg 17', 'Kista', 'Sthlm Norra'),

  // Södra
  createProperty('haninge_jordbromalm_6_14', 'Haninge Jordbromalm 6:14', 'Lagervägen 11', 'Haninge', 'Sthlm Södra'),
  createProperty('huddinge_myren_9', 'Huddinge Myren 9', 'Smista Allé 37', 'Segeltorp', 'Sthlm Södra'),
  createProperty('stockholm_charkuteristen_1', 'Stockholm Charkuteristen 1', 'Hallvägen 25', 'Johanneshov', 'Sthlm Södra'),
];

export const mockInstallations: TechnicalInstallation[] = [
  { id: 'klimatskalet', title: 'Klimatskalet', category: 'Byggnad', description: 'Isolering, U-värde, termografering.', detailedContent: 'Info om klimatskal...' },
  { id: 'varmesystem', title: 'Värmesystem', category: 'Värme', description: 'Fjärrvärme, värmepumpar, radiatorer.', detailedContent: 'Info om värme...' },
  { id: 'kylsystem', title: 'Kylsystem', category: 'Kyla', description: 'Komfortkyla, processkyla, kylbafflar.', detailedContent: 'Info om kyla...' },
  { id: 'ventilation', title: 'Ventilation', category: 'Ventilation', description: 'FTX, flöden, CO₂-hantering.', detailedContent: 'Info om ventilation...' },
  { id: 'el-system', title: 'El-system', category: 'El', description: 'Abonnemang, ansvar.', detailedContent: 'Info om el...' },
  { id: 'styrning', title: 'Styrning och automation', category: 'Automation', description: 'Tidstyrning, närvarostyrning, AI.', detailedContent: 'Info om styrning...' },
  { id: 'sakerhet', title: 'Säkerhet och brandskydd', category: 'Säkerhet', description: 'Brandlarm, sprinklers, rökventilation.', detailedContent: 'Info om säkerhet...' },
];

export const mockQuizzes: Quiz[] = [
  {
    id: 'q_brand',
    installationId: 'sakerhet',
    title: 'Brandsäkerhet',
    description: 'Testa kunskaperna om SBA.',
    questions: [
      { id: '1', question: 'Hur ofta kontrolleras nödbelysning?', options: ['Månadsvis', 'Kvartalsvis', 'Årligen'], correctAnswerIndex: 0, explanation: 'Enligt SBA-rutiner.' }
    ]
  }
];
