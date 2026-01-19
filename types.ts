
export enum DangerLevel {
  None = 'none',
  Low = 'low',
  Medium = 'medium',
  High = 'high',
  Extreme = 'extreme',
}

export interface AnimalData {
  identification: {
    commonName: string;
    scientificName: string;
    isBrazilianFauna: boolean;
    confidence: 'high' | 'medium' | 'low' | 'none';
  };
  details: {
    habitat: string;
    behavior: string;
    conservationStatus: string;
    isVenomous: boolean;
    isAggressive: boolean;
    isTerritorial: boolean;
  };
  danger: {
    level: DangerLevel;
    explanation: string;
  };
  safetyInstructions: {
    mainAlert: string;
    steps: string[];
  };
  legal: {
    protectedByLaw: boolean;
    info: string;
  };
}

export interface RescueCenter {
    id: number;
    name: string;
    type: 'ONG' | 'CETAS' | 'IBAMA' | 'Polícia Ambiental';
    phone: string;
    services: string;
    coords: {
        lat: number;
        lon: number;
    };
}

export interface UserLocation {
    lat: number;
    lon: number;
}
