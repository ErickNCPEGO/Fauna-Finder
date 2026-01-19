
import { type RescueCenter } from '../types';

export const RESCUE_CENTERS: RescueCenter[] = [
  {
    id: 1,
    name: 'IBAMA - Sede Nacional',
    type: 'IBAMA',
    phone: '(61) 3316-1000',
    services: 'Sede da autoridade ambiental nacional.',
    coords: { lat: -15.7997, lon: -47.8645 }
  },
  {
    id: 2,
    name: 'CETAS Rio de Janeiro',
    type: 'CETAS',
    phone: '(21) 2334-5853',
    services: 'Centro de Triagem de Animais Silvestres para receber, identificar e tratar animais.',
    coords: { lat: -22.9068, lon: -43.1729 }
  },
  {
    id: 3,
    name: 'SOS Fauna',
    type: 'ONG',
    phone: '(11) 99898-7303',
    services: 'ONG focada no resgate e reabilitação de animais selvagens.',
    coords: { lat: -23.5505, lon: -46.6333 }
  },
  {
    id: 4,
    name: 'Instituto Onça-Pintada',
    type: 'ONG',
    phone: '(62) 3921-9988',
    services: 'Dedicado à conservação da onça-pintada, oferece orientação.',
    coords: { lat: -16.6869, lon: -49.2648 }
  },
  {
    id: 5,
    name: 'Polícia Militar Ambiental SP',
    type: 'Polícia Ambiental',
    phone: '(11) 5067-2050',
    services: 'Polícia Militar Ambiental para resgate e fiscalização no estado de São Paulo.',
    coords: { lat: -23.5475, lon: -46.6361 }
  },
  {
    id: 6,
    name: 'Projeto Tamar - Praia do Forte',
    type: 'ONG',
    phone: '(71) 3676-1045',
    services: 'Projeto de conservação de tartarugas marinhas, presta resgate para animais marinhos.',
    coords: { lat: -12.5691, lon: -38.0069 }
  },
  {
    id: 7,
    name: 'CETAS Manaus',
    type: 'CETAS',
    phone: '(92) 3613-2005',
    services: 'Centro de Triagem de Animais Silvestres no coração da Amazônia.',
    coords: { lat: -3.1190, lon: -60.0217 }
  },
  {
    id: 8,
    name: 'IBAMA - Superintendência AM',
    type: 'IBAMA',
    phone: '(92) 2123-2600',
    services: 'Superintendência regional do IBAMA para o estado do Amazonas.',
    coords: { lat: -3.1072, lon: -60.0253 }
  },
  {
    id: 9,
    name: 'Polícia Ambiental de Barra Bonita e Região',
    type: 'Polícia Ambiental',
    phone: '(14) 3641-1190',
    services: 'Atendimento da Polícia Ambiental para a região de Barra Bonita, Jaú e Igaraçu do Tietê.',
    coords: { lat: -22.4947, lon: -48.5586 }
  },
  {
    id: 10,
    name: 'CETAS - Parque Ecológico do Tietê',
    type: 'CETAS',
    phone: '(11) 2997-5000',
    services: 'Centro de Recuperação de Animais Silvestres na Grande São Paulo.',
    coords: { lat: -23.4912, lon: -46.5050 }
  }
];
