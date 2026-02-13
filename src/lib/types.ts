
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
  x: number; // Percentage 0-100
  y: number; // Percentage 0-100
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
}

export interface TechnicalDocumentation {
  id: string;
  title: string;
  content: string; // Markdown
  category: string;
}
