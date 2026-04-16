export type UserRole = 'Founder' | 'Engineer' | 'Sustainability Lead';

export interface MicroAction {
  id: string;
  title: string;
  status: 'Pending' | 'Executed' | 'Failed';
  impact: string;
  category: string;
}

export interface SustainabilityGoal {
  id: string;
  title: string;
  targetYear: number;
  currentProgress: number;
  targetValue: number;
  unit: string;
  category: 'Carbon' | 'Energy' | 'Water' | 'Waste';
  actions: MicroAction[];
  userId: string;
  createdAt: any;
}

export interface Anomaly {
  id: string;
  location: string;
  type: string;
  severity: 'Low' | 'Medium' | 'High';
  description: string;
  timestamp: string;
  detectedBy: string;
}

export interface SimulationBlock {
  id: string;
  name: string;
  impactTypeColor: string;
  carbonReduction: number;
  costSaving: number;
}

export interface GeoNode {
  id: string;
  name: string;
  type: 'Office' | 'Data Center' | 'Supply Chain';
  coordinates: [number, number];
  emissions: number;
  efficiency: number;
}
