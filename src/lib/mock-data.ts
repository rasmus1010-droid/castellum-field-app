
import { Property, Quiz, TechnicalInstallation, UserProfile } from './types';

export const mockUser: UserProfile = {
  id: 'user_1',
  email: 'drifttekniker@castellum.se',
  name: 'Anders Andersson',
  role: 'User',
  position: 'Teknisk förvaltare',
  assignedProperties: ['stockholm_isotopen_1', 'stockholm_oskaret_1']
};

export const mockEmployees: UserProfile[] = [
  // Sthlm Södra
  { id: 'u_ozlem', name: 'Özlem Balevi', email: 'ozlem.balevi@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Södra', phone: '+4686023321', mobile: '+46738094321', assignedProperties: [] },
  { id: 'u_yasin', name: 'Yasin Karadag', email: 'yasin.karadag@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Södra', phone: '+4686023374', mobile: '+46738094374', assignedProperties: [] },
  { id: 'u_tove', name: 'Tove Govén', email: 'tove.goven@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Södra', phone: '+46812057393', mobile: '+46709704448', assignedProperties: [] },
  { id: 'u_philip', name: 'Philip Johansson', email: 'Philip.Johansson@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Södra', phone: '+4631607450', mobile: '+46708121366', assignedProperties: [] },
  { id: 'u_petra', name: 'Petra Caudwell', email: 'petra.caudwell@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Södra', phone: '+46855105369', mobile: '+46720902981', assignedProperties: [] },
  { id: 'u_niyazi', name: 'Niyazi Karadag', email: 'niyazi.karadag@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Södra', phone: '+4686023384', mobile: '+46706922324', assignedProperties: [] },
  { id: 'u_mikael', name: 'Mikael Karlsson', email: 'mikael.karlsson@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Södra', phone: '+46812013108', mobile: '+46721560218', assignedProperties: [] },
  { id: 'u_lukas_a', name: 'Lukas Ahlgren', email: 'lukas.ahlgren@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Södra', phone: '+4686023325', mobile: '+46738094325', assignedProperties: [] },
  { id: 'u_lucas_s', name: 'Lucas Sjölund Jurado', email: 'lucas.sjolund@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Södra', phone: '+4686023306', mobile: '+46738094306', assignedProperties: [] },
  { id: 'u_lars', name: 'Lars Eric Muth', email: 'larseric.muth@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Södra', phone: '+46850305214', mobile: '+46727422800', assignedProperties: [] },
  { id: 'u_lamin', name: 'Lamin Cham', email: 'lamin.cham@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Södra', mobile: '+46768843749', assignedProperties: [] },
  { id: 'u_kerstin', name: 'Kerstin Andersson', email: 'kerstin.andersson@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Södra', phone: '+46850305288', mobile: '+46706906579', assignedProperties: [] },
  { id: 'u_karin', name: 'Karin Jacobsson', email: 'karin.jacobsson@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Södra', phone: '+4686023340', mobile: '+46738094340', assignedProperties: [] },
  { id: 'u_jonas_e', name: 'Jonas Elander', email: 'jonas.elander@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Södra', phone: '+468137753', mobile: '+46704678810', assignedProperties: [] },
  { id: 'u_jonas_b', name: 'Jonas Brade', email: 'Jonas.Brade@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Södra', phone: '+46850305240', mobile: '+46706906163', assignedProperties: [] },
  { id: 'u_jari', name: 'Jari Kyhälä', email: 'jari.kyhala@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Södra', phone: '+4686023386', mobile: '+46738094386', assignedProperties: [] },
  { id: 'u_hakan', name: 'Håkan Persson', email: 'hakan.persson@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Södra', phone: '+46855105383', mobile: '+46706905982', assignedProperties: [] },
  { id: 'u_erwin', name: 'Erwin Marczak', email: 'erwin.marczak@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Södra', mobile: '+46708724768', assignedProperties: [] },
  { id: 'u_emilia', name: 'Emilia Eriksson', email: 'Emilia.Eriksson@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Södra', phone: '+46855105371', mobile: '+46709799099', assignedProperties: [] },
  { id: 'u_daniel', name: 'Daniel Lopez Gomez', email: 'daniel.lopezgomez@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Södra', mobile: '+46738094343', assignedProperties: [] },
  { id: 'u_amanda', name: 'Amanda Blomkvist', email: 'amanda.blomkvist@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Södra', phone: '+468-6023373', mobile: '+46738094373', assignedProperties: [] },
  
  // Sthlm Norra
  { id: 'u_aklys', name: 'Äklys Reimann', email: 'aklys.reimann@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', phone: '+46812057592', mobile: '+46768531408', assignedProperties: [] },
  { id: 'u_ulrika', name: 'Ulrika Fransson', email: 'ulrika.fransson@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', phone: '+46850305246', mobile: '+46733576730', assignedProperties: [] },
  { id: 'u_tobias', name: 'Tobias Westerholm', email: 'tobias.westerholm@lime.tech', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', assignedProperties: [] },
  { id: 'u_robin_g', name: 'Robin Gimströmer', email: 'Robin.Gimstromer@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', phone: '+468212551', mobile: '+46702690460', assignedProperties: [] },
  { id: 'u_robert', name: 'Robert de la Motte', email: 'robert.delamotte@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', phone: '+46850305202', mobile: '+46722201785', assignedProperties: [] },
  { id: 'u_pierre', name: 'Pierre Stråhle', email: 'pierre.strahle@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', phone: '+46812293381', mobile: '+46706815045', assignedProperties: [] },
  { id: 'u_petri', name: 'Petri Pirinen', email: 'petri.pirinen@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', phone: '+46855105375', mobile: '+46720902995', assignedProperties: [] },
  { id: 'u_pernilla', name: 'Pernilla Eriksson', email: 'pernilla.eriksson@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', phone: '+46850305238', mobile: '+46703487711', assignedProperties: [] },
  { id: 'u_pererik', name: 'Per-Erik Eriksson Frank', email: 'pererik.erikssonfrank@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', phone: '+4663100467', mobile: '+46768526944', assignedProperties: [] },
  { id: 'u_per', name: 'Per Englund', email: 'per.englund@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', phone: '+46635541692', mobile: '+46706742828', assignedProperties: [] },
  { id: 'u_micki', name: 'Micki Andelkovic', email: 'micki.andelkovic@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', phone: '+468252083', mobile: '+46768838808', assignedProperties: [] },
  { id: 'u_madeleine', name: 'Madeleine Grauers', email: 'madeleine.grauers@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', phone: '+46850305216', mobile: '+46701937019', assignedProperties: [] },
  { id: 'u_lukas_b', name: 'Lukas Berlin', email: 'lukas.berlin@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', phone: '+46855105378', mobile: '+46707199810', assignedProperties: [] },
  { id: 'u_jolina', name: 'Jolina Dahlberg', email: 'jolina.dahlberg@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', phone: '+468385888', mobile: '+46768527043', assignedProperties: [] },
  { id: 'u_joakim', name: 'Joakim Flood', email: 'joakim.flood@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', phone: '+46855105381', mobile: '+46720902997', assignedProperties: [] },
  { id: 'u_jeff_a', name: 'Jeff Allen', email: 'jeff.allen@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', phone: '+46855105358', mobile: '+46720902958', assignedProperties: [] },
  { id: 'u_jan', name: 'Jan Hellkvist', email: 'jan.hellkvist@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', phone: '+4636580115800', mobile: '+46709257718', assignedProperties: [] },
  { id: 'u_hussein', name: 'Hussein Rosstam', email: 'hussein.rosstam@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', phone: '+468237460', mobile: '+46708187376', assignedProperties: [] },
  { id: 'u_helen', name: 'Helen Juhansoo', email: 'helen.juhansoo@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', phone: '+46850305265', mobile: '+46706906557', assignedProperties: [] },
  { id: 'u_hampus', name: 'Hampus Bergström', email: 'hampus.bergstrom@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', phone: '+46855105365', mobile: '+46720902953', assignedProperties: [] },
  { id: 'u_gunnar_ax', name: 'Gunnar Axelsson', email: 'gunnar.axelsson@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', phone: '+46635541691', mobile: '+46706906571', assignedProperties: [] },
  { id: 'u_gunnar_av', name: 'Gunnar Avelin', email: 'gunnar.avelin@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', phone: '+4686023377', mobile: '+46738094377', assignedProperties: [] },
  { id: 'u_garmian', name: 'Garmian Zangana', email: 'garmian.zangana@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', phone: '+468235959', mobile: '+46760575219', assignedProperties: [] },
  { id: 'u_frida_e', name: 'Frida Eriksson', email: 'Frida.Eriksson@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', phone: '+468187872', mobile: '+46702088215', assignedProperties: [] },
  { id: 'u_franklin', name: 'Franklin Tejada Martinez', email: 'franklin.tejada@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', phone: '+46635541695', mobile: '+46706906570', assignedProperties: [] },
  { id: 'u_evalotta', name: 'Eva-Lotta Svensson', email: 'evalotta.svensson@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', phone: '+46850305270', mobile: '+46733576733', assignedProperties: [] },
  { id: 'u_eva', name: 'Eva Ekstrand', email: 'felanmalan@redab.nu', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', assignedProperties: [] },
  { id: 'u_dimitrios', name: 'Dimitrios Lapouridis', email: 'Dimitrios.Lapouridis@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', assignedProperties: [] },
  { id: 'u_adam_p', name: 'Adam Pöllä', email: 'adam.polla@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', phone: '+46705456922', mobile: '+46705456922', assignedProperties: [] },
  { id: 'u_anders_h', name: 'Anders Hellström', email: 'anders.hellstrom@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', phone: '+4663100546', mobile: '+46701430378', assignedProperties: [] },
  { id: 'u_andreas', name: 'Andreas Häggblad', email: 'andreas.haggblad@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', phone: '+468190141', mobile: '+4672155819', assignedProperties: [] },
  { id: 'u_carolina', name: 'Carolina Lindblad', email: 'carolina.lindblad@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', phone: '+46855105391', mobile: '+46706906724', assignedProperties: [] },
  { id: 'u_christer_n', name: 'Christer Nilsson', email: 'christer.nilsson@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Norra', phone: '+468179484', mobile: '+46703397163', assignedProperties: [] },

  // Sthlm Centralt
  { id: 'u_ake', name: 'Åke Coldenberg', email: 'ake.coldenberg@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Centralt', phone: '+4686023342', mobile: '+46738094342', assignedProperties: [] },
  { id: 'u_yakup', name: 'Yakup Karadag', email: 'yakup.karadag@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Centralt', phone: '+4608260026', mobile: '+46708401836', assignedProperties: [] },
  { id: 'u_robin_c', name: 'Robin Claesson', email: 'robin.claesson@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Centralt', phone: '+4686023360', mobile: '+46763221166', assignedProperties: [] },
  { id: 'u_rasmus', name: 'Rasmus Persson', email: 'rasmus.persson@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Centralt', phone: '+468153546', mobile: '+46706825991', assignedProperties: [] },
  { id: 'u_niklas', name: 'Niklas Götlind', email: 'niklas.gotlind@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Centralt', phone: '+4686023398', mobile: '+46738094398', assignedProperties: [] },
  { id: 'u_maria_a', name: 'Maria Aruste', email: 'maria.aruste@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Centralt', phone: '+46855105363', mobile: '+46720902983', assignedProperties: [] },
  { id: 'u_magnus', name: 'Magnus Björkquist', email: 'magnus.bjorkquist@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Centralt', phone: '+4686023338', mobile: '+46738094338', assignedProperties: [] },
  { id: 'u_lisa', name: 'Lisa Montin', email: 'lisa.montin@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Centralt', phone: '+4686023323', mobile: '+46738094323', assignedProperties: [] },
  { id: 'u_jim', name: 'Jim Henell', email: 'jim.henell@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Centralt', phone: '+4686023344', mobile: '+46738094344', assignedProperties: [] },
  { id: 'u_jesper', name: 'Jesper Jungstedt', email: 'jesper.jungstedt@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Centralt', phone: '+468261073', mobile: '+46701497243', assignedProperties: [] },
  { id: 'u_jeff_j', name: 'Jeff Jaffar', email: 'jeff.jaffar@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Centralt', phone: '+468254587', mobile: '+46703893105', assignedProperties: [] },
  { id: 'u_gunnar_w', name: 'Gunnar Wretström', email: 'gunnar.wretstrom@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Centralt', phone: '+4686023332', mobile: '+46738094332', assignedProperties: [] },
  { id: 'u_gunnar_r', name: 'Gunnar Rösund', email: 'gunnar.rosund@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Centralt', phone: '+46855105368', mobile: '+46720902978', assignedProperties: [] },
  { id: 'u_frida_h', name: 'Frida Heimer', email: 'frida.heimer@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Centralt', phone: '+46850305251', mobile: '+46702956079', assignedProperties: [] },
  { id: 'u_erik_t', name: 'Erik Tolf', email: 'erik.tolf@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Centralt', phone: '+4686023381', mobile: '+46738094381', assignedProperties: [] },
  { id: 'u_erik_r', name: 'Erik Rechlin', email: 'Erik.Rechlin@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Centralt', phone: '+4686023370', mobile: '+46768838837', assignedProperties: [] },
  { id: 'u_christer_h', name: 'Christer Holmberg', email: 'christer.holmberg@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Centralt', phone: '+4686023326', mobile: '+46738094326', assignedProperties: [] },
  { id: 'u_anna_s', name: 'Anna Spangenberg', email: 'anna.spangenberg@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Centralt', phone: '+46812013105', mobile: '+46729657719', assignedProperties: [] },
  { id: 'u_anna_g', name: 'Anna Gruneau', email: 'anna.gruneau@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Centralt', phone: '+468273611', mobile: '+46702805915', assignedProperties: [] },
  { id: 'u_anders_ha', name: 'Anders Hägglund', email: 'anders.hagglund@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Centralt', phone: '+4686023324', mobile: '+46738094324', assignedProperties: [] },
  { id: 'u_adam_k', name: 'Adam Kling', email: 'adam.kling@castellum.se', role: 'User', region: 'Region StockholmNorr', businessArea: 'Sthlm Centralt', phone: '+4686023394', mobile: '+46738094394', assignedProperties: [] },
];

const createProperty = (id: string, name: string, address: string, city: string, businessArea: string): Property => ({
  id,
  name,
  address,
  city,
  businessArea,
  district: city,
  thumbnail: `/properties/${id}.jpg`,
  personnel: {
    propertyManager: 'u_niyazi',
    technicalManager: 'u_rasmus',
    assistantTechnicalManager: '',
    commercialManager: 'u_anna_s',
    assistantCommercialManager: ''
  },
  floorPlans: []
});

export const mockProperties: Property[] = [
  // Sthlm Centralt
  createProperty('stockholm_aprikosen_3', 'Solna Aprikosen 3', 'Hemvärnsgatan 11-17', 'Solna', 'Sthlm Centralt'),
  createProperty('stockholm_bangarden_4', 'Solna Bangården 4', 'Huvudstagatan 5', 'Solna', 'Sthlm Centralt'),
  createProperty('stockholm_grasloken_1', 'Solna Gräslöken 1', 'Anderstorpsvägen 20-22', 'Solna', 'Sthlm Centralt'),
  createProperty('stockholm_herryarva_2', 'Solna Herrjärva 2', 'Slåttervägen 20', 'Solna', 'Sthlm Centralt'),
  createProperty('stockholm_sorbonne_1', 'Solna Sorbonne 1', 'Eugeniavägen 1', 'Solna', 'Sthlm Centralt'),
  createProperty('stockholm_sorbonne_2', 'Solna Sorbonne 2', 'Eugeniavägen 22', 'Stockholm', 'Sthlm Centralt'),
  createProperty('stockholm_blastern_14', 'Stockholm Blästern 14', 'Gävlegatan 16, 18 A-C', 'Stockholm', 'Sthlm Centralt'),
  createProperty('stockholm_gladan_4', 'Stockholm Gladan 4', 'Warfvinges väg 30', 'Stockholm', 'Sthlm Centralt'),
  createProperty('stockholm_gladan_5', 'Stockholm Gladan 5', 'Warfvinges väg 22', 'Stockholm', 'Sthlm Centralt'),
  createProperty('stockholm_gladan_6', 'Stockholm Gladan 6', 'Warfvinges väg 26', 'Stockholm', 'Sthlm Centralt'),
  createProperty('stockholm_gladan_7', 'Stockholm Gladan 7', 'Warfvinges väg 28', 'Stockholm', 'Sthlm Centralt'),
  createProperty('stockholm_godsvagnen_9', 'Stockholm Godsvagnen 9', 'Virkesvägen 21 B', 'Stockholm', 'Sthlm Centralt'),
  createProperty('stockholm_hornsberg_10', 'Stockholm Hornsberg 10', 'Lindhagensgatan 133', 'Stockholm', 'Sthlm Centralt'),
  createProperty('stockholm_isotopen_1', 'Stockholm Isotopen 1', 'Solnavägen 1E', 'Stockholm', 'Sthlm Centralt'),
  createProperty('stockholm_klassforest_3', 'Stockholm Klassföreståndaren 3', 'Torsgatan 11,13', 'Stockholm', 'Sthlm Centralt'),
  createProperty('stockholm_lustgarden_11', 'Stockholm Lustgården 11', 'Warfvinges väg 35', 'Stockholm', 'Sthlm Centralt'),
  createProperty('stockholm_lustgarden_12', 'Stockholm Lustgården 12', 'Warfvinges väg 29-33', 'Stockholm', 'Sthlm Centralt'),
  createProperty('stockholm_lakaren_10', 'Stockholm Läkaren 10', 'Torsgatan 12-20', 'Stockholm', 'Sthlm Centralt'),
  createProperty('stockholm_lakaren_11', 'Stockholm Läkaren 11', 'Dalagatan 7', 'Stockholm', 'Sthlm Centralt'),
  createProperty('stockholm_rotterdam_1', 'Stockholm Rotterdam 1', 'Hangövägen 20', 'Stockholm', 'Sthlm Centralt'),
  createProperty('stockholm_stettin_5', 'Stockholm Stettin 5', 'Tegeluddsvägen 82', 'Stockholm', 'Sthlm Centralt'),
  createProperty('stockholm_stettin_6', 'Stockholm Stettin 6', 'Tegeluddsvägen 96', 'Stockholm', 'Sthlm Centralt'),
  createProperty('stockholm_tegeludden_13', 'Stockholm Tegeludden 13', 'Tegeluddsvägen 78', 'Stockholm', 'Sthlm Centralt'),
  createProperty('stockholm_oskaret_1', 'Stockholm Öskaret 1', 'Torsgatan 22-30', 'Stockholm', 'Sthlm Centralt'),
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
