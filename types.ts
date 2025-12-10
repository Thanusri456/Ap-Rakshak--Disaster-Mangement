export interface Coordinates {
  lat: number;
  lng: number;
}

export enum AlertLevel {
  NORMAL = 'Normal',
  WARNING = 'Warning',
  CRITICAL = 'Critical',
}

export interface District {
  id: string;
  name: string;
  coords: Coordinates;
  population: number;
  alertLevel: AlertLevel;
  weather: {
    temp: number;
    rainfall: number; // mm
    windSpeed: number; // km/h
  };
}

export interface SOSAlert {
  id: string;
  timestamp: number;
  coords: Coordinates;
  userId: string;
  status: 'PENDING' | 'RESCUED';
  details?: string;
}

export interface Resource {
  id: string;
  type: 'Medical' | 'Food' | 'Rescue Team' | 'Vehicle';
  quantity: number;
  districtId: string;
  status: 'Available' | 'Deployed';
}

export interface AnalysisReport {
  id: string;
  districtId: string;
  imageUrl: string;
  damageScore: number; // 0-100
  summary: string;
  hazards: string[];
  recommendedActions: string[];
}
