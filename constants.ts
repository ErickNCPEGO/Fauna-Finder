
import { DangerLevel } from './types';

export const DANGER_LEVEL_CONFIG: Record<DangerLevel, { text: string; color: string; bgColor: string; iconColor: string }> = {
  [DangerLevel.None]: {
    text: 'Sem Perigo',
    color: 'text-green-800',
    bgColor: 'bg-green-100',
    iconColor: 'text-green-600',
  },
  [DangerLevel.Low]: {
    text: 'Perigo Baixo',
    color: 'text-blue-800',
    bgColor: 'bg-blue-100',
    iconColor: 'text-blue-600',
  },
  [DangerLevel.Medium]: {
    text: 'Perigo Médio',
    color: 'text-yellow-800',
    bgColor: 'bg-yellow-100',
    iconColor: 'text-yellow-600',
  },
  [DangerLevel.High]: {
    text: 'Perigo Alto',
    color: 'text-orange-800',
    bgColor: 'bg-orange-100',
    iconColor: 'text-orange-600',
  },
  [DangerLevel.Extreme]: {
    text: 'Extremamente Perigoso',
    color: 'text-red-800',
    bgColor: 'bg-red-100',
    iconColor: 'text-red-600',
  },
};
