
import { Property, Quiz, TechnicalInstallation, UserProfile } from './types';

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
  createProperty('sthlm_klassforest_3', 'Stockholm Klassföreståndaren 3', 'Torsgatan 11,13', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sthlm_lustgarden_11', 'Stockholm Lustgården 11', 'Warfvinges väg 35', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sthlm_lustgarden_12', 'Stockholm Lustgården 12', 'Warfvinges väg 29-33', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sthlm_lakaren_10', 'Stockholm Läkaren 10', 'Torsgatan 12-20', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sthlm_lakaren_11', 'Stockholm Läkaren 11', 'Dalagatan 7', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sthlm_rotterdam_1', 'Stockholm Rotterdam 1', 'Hangövägen 20', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sthlm_stettin_5', 'Stockholm Stettin 5', 'Tegeluddsvägen 82', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sthlm_stettin_6', 'Stockholm Stettin 6', 'Tegeluddsvägen 96', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sthlm_tegeludden_13', 'Stockholm Tegeludden 13', 'Tegeluddsvägen 78', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sthlm_oskaret_1', 'Stockholm Öskaret 1', 'Torsgatan 22-30', 'Stockholm', 'Sthlm Centralt'),
  createProperty('sun_rasten_4', 'Sundbyberg Råsten 4', 'Sturegatan 10', 'Sundbyberg', 'Sthlm Centralt'),
  createProperty('upb_tibble_647', 'Upplands-Bro Tibble 1:647', 'Mätarvägen 9', 'Kungsängen', 'Sthlm Centralt'),
  createProperty('upb_tibble_648', 'Upplands-Bro Tibble 1:648', 'Mätarvägen 17 A', 'Kungsängen', 'Sthlm Centralt'),
  createProperty('upb_viby_45', 'Upplands-Bro Viby 19:45', 'Kraftvägen 20', 'Kungsängen', 'Sthlm Centralt'),
  createProperty('upb_viby_48', 'Upplands-Bro Viby 19:48', 'Kraftvägen 22', 'Kungsängen', 'Sthlm Centralt'),
  createProperty('upb_ornas_17_1', 'Upplands-Bro Örnäs 1:17 (45)', 'Mätarvägen 45', 'Kungsängen', 'Sthlm Centralt'),
  createProperty('upb_ornas_17_2', 'Upplands-Bro Örnäs 1:17 (43)', 'Mätarvägen 43', 'Kungsängen', 'Sthlm Centralt'),
  createProperty('upb_ornas_28', 'Upplands-Bro Örnäs 1:28', 'Mätarvägen 47', 'Kungsängen', 'Sthlm Centralt'),
  createProperty('upb_ornas_29', 'Upplands-Bro Örnäs 1:29', 'Mätarvägen 51', 'Kungsängen', 'Sthlm Centralt'),
  createProperty('upb_ornas_30', 'Upplands-Bro Örnäs 1:30', 'Mätarvägen 55', 'Kungsängen', 'Sthlm Centralt'),

  // Sthlm Norra
  createProperty('dan_bergudden_8', 'Danderyd Bergudden 8', 'Berga Backe 2-4', 'Danderyd', 'Sthlm Norra'),
  createProperty('dan_muttern_3', 'Danderyd Muttern 3', 'Enebybergsvägen 8-12', 'Danderyd', 'Sthlm Norra'),
  createProperty('dan_svardet_7', 'Danderyd Svärdet 7', 'Svärdvägen 31', 'Danderyd', 'Sthlm Norra'),
  createProperty('dan_trekanten_5', 'Danderyd Trekanten 5', 'Vendevägen 85 A-B', 'Danderyd', 'Sthlm Norra'),
  createProperty('jar_veddesta_2_73', 'Järfälla Veddesta 2:73', 'Veddestavägen 17', 'Järfälla', 'Sthlm Norra'),
  createProperty('sol_gardsmygen_4', 'Sollentuna Gärdsmygen 4', 'Skolvägen 12', 'Sollentuna', 'Sthlm Norra'),
  createProperty('sol_terminalen_2', 'Sollentuna Terminalen 2', 'Esbogatan 18', 'Kista', 'Sthlm Norra'),
  createProperty('sol_trabocken_1', 'Sollentuna Träbocken 1', 'Sofielundsvägen 2-6', 'Sollentuna', 'Sthlm Norra'),
  createProperty('sol_frosunda_3', 'Solna Stora Frösunda 3', 'Frösundaleden 2', 'Solna', 'Sthlm Norra'),
  createProperty('sol_ugnen_5', 'Solna Ugnen 5', 'Industrivägen 7', 'Solna', 'Sthlm Norra'),
  createProperty('sthlm_borgarfjord_5', 'Stockholm Borgarfjord 5', 'Torshamnsgatan 27', 'Kista', 'Sthlm Norra'),
  createProperty('sthlm_domnarvet_27', 'Stockholm Domnarvet 27', 'Fagerstagatan 19 b', 'Spånga', 'Sthlm Norra'),
  createProperty('sthlm_domnarvet_28', 'Stockholm Domnarvet 28', 'Fagerstagatan 19 C', 'Spånga', 'Sthlm Norra'),
  createProperty('sthlm_domnarvet_39', 'Stockholm Domnarvet 39', 'Gunnebogatan 24', 'Spånga', 'Sthlm Norra'),
  createProperty('sthlm_domnarvet_4', 'Stockholm Domnarvet 4', 'Domnarvsgatan 27', 'Spånga', 'Sthlm Norra'),
  createProperty('sthlm_faroarna_3', 'Stockholm Färöarna 3', 'Jan Stenbecks Torg 17', 'Kista', 'Sthlm Norra'),
  createProperty('ume_laven_6', 'Umeå Laven 6', 'Illervägen 3', 'Umeå', 'Sthlm Norra'),
  createProperty('ost_arken_7', 'Östersund Arken 7', 'Kyrkogatan 53', 'Östersund', 'Sthlm Norra'),

  // Sthlm Södra
  createProperty('han_jordbro_6_14', 'Haninge Jordbromalm 6:14', 'Lagervägen 11', 'Haninge', 'Sthlm Södra'),
  createProperty('hud_myren_9', 'Huddinge Myren 9', 'Smista Allé 37', 'Segeltorp', 'Sthlm Södra'),
  createProperty('hud_palissaden_4', 'Huddinge Palissaden 4', 'Smista Allé 28', 'Segeltorp', 'Sthlm Södra'),
  createProperty('hud_spejaren_4', 'Huddinge Spejaren 4', 'Smista Allé 15', 'Segeltorp', 'Sthlm Södra'),
  createProperty('hud_varpen_11', 'Huddinge Varpen 11', 'Smista Allé 34', 'Segeltorp', 'Sthlm Södra'),
  createProperty('sthlm_betong_10', 'Stockholm Betongblandaren 10', 'Gårdsfogdevägen 8-10', 'Bromma', 'Sthlm Södra'),
  createProperty('sthlm_chark_1', 'Stockholm Charkuteristen 1', 'Hallvägen 25', 'Johanneshov', 'Sthlm Södra'),
  createProperty('sthlm_dagskiftet_3', 'Stockholm Dagskiftet 3', 'Elektravägen 18', 'Hägersten', 'Sthlm Södra'),
  createProperty('sthlm_dikesrenen_2', 'Stockholm Dikesrenen 2', 'Vretensborgsvägen 21', 'Hägersten', 'Sthlm Södra'),
  createProperty('sthlm_rosteriet_5', 'Stockholm Rosteriet 5', 'Lövholmsvägen 9', 'Stockholm', 'Sthlm Södra'),
  createProperty('sod_enen_10', 'Södertälje Enen 10', 'Järnagatan 12', 'Södertälje', 'Sthlm Södra'),
];

export const mockInstallations: TechnicalInstallation[] = [
  { id: 'klimatskalet', title: 'Klimatskalet', category: 'Byggnad', description: 'Isolering, U-värde, termografering.', detailedContent: 'Fastighetens klimatskal är dess yttre gräns mot omgivningen. Det omfattar tak, ytterväggar, fönster, dörrar och bottenplatta. Ett tätt och välisolerat klimatskal är avgörande för byggnadens energiprestanda och inomhusklimat.' },
  { id: 'varmesystem', title: 'Värmesystem', category: 'Värme', description: 'Fjärrvärme, värmepumpar, radiatorer/golvvärme.', detailedContent: 'Värmesystemet säkerställer en behaglig temperatur i lokalerna. De flesta av våra fastigheter i Stockholm är anslutna till fjärrvärme, men vi använder även bergvärme och luft/vatten-värmepumpar.' },
  { id: 'kylsystem', title: 'Kylsystem', category: 'Kyla', description: 'Komfortkyla, processkyla, frikyla, distribution.', detailedContent: 'Kylsystemet används för att transportera bort överskottsvärme från lokaler, serverrum och teknisk utrustning. Vi arbetar ofta med kylbafflar eller fläktkonvektorer för distribution.' },
  { id: 'ventilation', title: 'Ventilation', category: 'Ventilation', description: 'FTX, flöden för olika verksamheter, CO₂-hantering.', detailedContent: 'Ventilationens huvuduppgift är att tillföra frisk luft och föra bort förorenad luft. FTX-system (Frånluft-Tillluft med värmeväxling) är standard för hög energieffektivitet.' },
  { id: 'el-system', title: 'El-system', category: 'El', description: 'Abonnemang, ansvar, gemensam vs eget.', detailedContent: 'Hantering av fastighets-el och hyresgäst-el. Vi fokuserar på energieffektiv belysning (LED) och smart styrning.' },
  { id: 'styrning', title: 'Styrning och automation', category: 'Automation', description: 'Tidstyrning, närvarostyrning, AI-stöd.', detailedContent: 'Modern fastighetsautomation knyter ihop alla tekniska system för att optimera drift och komfort.' },
  { id: 'sakerhet', title: 'Säkerhet och brandskydd', category: 'Säkerhet', description: 'Brandlarm, sprinklers, rökventilation, reservkraft.', detailedContent: 'System som skyddar liv och egendom. Innefattar både passivt brandskydd och aktiva system som sprinklers.' },
];

export const mockQuizzes: Quiz[] = [
  {
    id: 'q_brand',
    installationId: 'sakerhet',
    title: 'Brandsäkerhet',
    description: 'Testa kunskaperna om SBA och tekniska brandsystem.',
    questions: [
      { id: '1', question: 'Hur ofta kontrolleras nödbelysning i en kommersiell fastighet?', options: ['Varje månad', 'Varje kvartal', 'Varje halvår'], correctAnswerIndex: 0, explanation: 'Enligt SBA-rutiner ska nödbelysning kontrolleras månadsvis för att säkerställa funktion.' },
      { id: '2', question: 'Vilken är den vanligaste orsaken till att ett sprinklersystem löser ut?', options: ['Rökutveckling', 'Värmeökning (sprinklerhuvudet brister)', 'Manuellt tryck'], correctAnswerIndex: 1, explanation: 'Sprinklersystemet är värmeaktiverat. När temperaturen når en viss nivå brister glaskroppen i sprinklerhuvudet.' }
    ]
  },
  {
    id: 'q_vent',
    installationId: 'ventilation',
    title: 'Ventilation & FTX',
    description: 'Frågor om luftflöden och energiåtervinning.',
    questions: [
      { id: '1', question: 'Vad står förkortningen FTX för?', options: ['Frånluft-Tillluft med växlare', 'Full-Teknisk-X-ventilation', 'Flödesstyrd-Termostatisk-X-värme'], correctAnswerIndex: 0, explanation: 'FTX betyder mekanisk frånluft och tillluft med värmeåtervinning.' }
    ]
  }
];
