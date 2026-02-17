
export type Role = 'Admin' | 'User' | 'Inaktiv';

export type PersonnelPosition = 
  | 'Fastighetsansvarig' 
  | 'Teknisk förvaltare' 
  | 'Biträdande teknisk förvaltare' 
  | 'Kommersiell förvaltare' 
  | 'Biträdande kommersiell förvaltare';

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  role: Role;
  password?: string;
  position?: PersonnelPosition;
  assignedProperties: string[];
  phone?: string;
  mobile?: string;
  businessArea?: string;
  region?: string;
  isSession?: boolean;
  masterId?: string;
}

export interface UEContact {
  id: string;
  service: string;
  company: string;
  phone: string;
  email: string;
}

export interface UEContactList {
  id: string;
  name: string;
  businessArea: string;
  district: string;
  contacts: UEContact[];
  assignedProperties?: string[];
}

export interface Hotspot {
  id: string;
  x: number;
  y: number;
  title: string;
  description: string;
  category: 'Klimatskalet' | 'El' | 'Värme' | 'Ventilation';
}

export interface FloorPlan {
  id: string;
  title: string;
  imageUrl: string;
  fileUrl?: string; // PDF link
  hotspots: Hotspot[];
}

export interface PropertyFile {
  name: string;
  url: string;
}

export interface Property {
  id: string;
  name: string; // Fastighetsbeteckning
  address: string;
  city: string;
  businessArea: string;
  district: string;
  thumbnail: string;
  notes?: string;
  personnel: {
    propertyManager?: string; // Fastighetsansvarig
    technicalManager?: string; // Teknisk förvaltare
    assistantTechnicalManager?: string;
    commercialManager?: string;
    assistantCommercialManager?: string;
  };
  ueContactListId?: string;
  emergencyInstructionsUrl?: string;
  floorPlans: FloorPlan[];
  floorPlanFiles?: PropertyFile[];
  otherDocsFiles?: PropertyFile[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
}

export interface Quiz {
  id: string;
  title: string;
  description: string;
  questions: QuizQuestion[];
  progress?: number;
  installationId?: string;
}

export interface TechnicalInstallation {
  id: string;
  title: string;
  category: string;
  description: string;
  detailedContent: string;
  image?: string;
  links?: { label: string; url: string }[];
}

export interface CommonFault {
  id: string;
  title: string;
  category: string;
  description: string;
  actions: string;
}

export interface Contact {
  id: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  propertyId?: string;
}
