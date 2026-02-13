export type Role = 'Admin' | 'User';

export interface UserProfile {
  id: string;
  email: string;
  name: string;
  role: Role;
  assignedProperties: string[];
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
  hotspots: Hotspot[];
}

export interface Property {
  id: string;
  name: string;
  address: string;
  thumbnail: string;
  floorPlans: FloorPlan[];
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  correctAnswerIndex: number;
  explanation: string;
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
  guide: string;
}

export interface Contact {
  id: string;
  name: string;
  role: string;
  phone: string;
  email: string;
  propertyId?: string;
}
