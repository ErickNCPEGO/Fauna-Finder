
import React, { useState } from 'react';
import { type AnimalData, DangerLevel, type UserLocation } from '../types';
import { DANGER_LEVEL_CONFIG } from '../constants';
import Button from './ui/Button';
import Badge from './ui/Badge';
import { AlertTriangleIcon } from './icons/AlertTriangleIcon';
import { ShieldIcon } from './icons/ShieldIcon';
import { BookOpenIcon } from './icons/BookOpenIcon';
import { getLocation } from '../services/locationService';

interface ResultScreenProps {
  animalData: AnimalData;
  image: string;
  onFindRescue: (location: UserLocation) => void;
  onNewScan: () => void;
}

type Tab = 'safety' | 'about' | 'legal';

const TabButton: React.FC<{ active: boolean; onClick: () => void; children: React.ReactNode; }> = ({ active, onClick, children }) => (
    <button onClick={onClick} className={`flex-1 py-3 px-2 text-sm font-medium border-b-2 transition-colors ${active ? 'border-green-600 text-green-700' : 'border-transparent text-gray-500 hover:text-gray-800'}`}>
        {children}
    </button>
);


const ResultScreen: React.FC<ResultScreenProps> = ({ animalData, image, onFindRescue, onNewScan }) => {
  const [activeTab, setActiveTab] = useState<Tab>('safety');
  const [isLocating, setIsLocating] = useState(false);
  const [locationError, setLocationError] = useState<string | null>(null);

  const dangerConfig = DANGER_LEVEL_CONFIG[animalData.danger.level] || DANGER_LEVEL_CONFIG[DangerLevel.None];

  const handleFindRescueClick = async () => {
    setIsLocating(true);
    setLocationError(null);
    try {
        const location = await getLocation();
        onFindRescue(location);
    } catch(error) {
        setLocationError("Não foi possível obter sua localização. Verifique se os serviços de localização estão ativados.");
        console.error(error);
    } finally {
        setIsLocating(false);
    }
  };

  const renderContent = () => {
    if (animalData.identification.confidence === 'none' || !animalData.identification.isBrazilianFauna) {
        return (
            <div className="p-6 text-center">
                <AlertTriangleIcon className="w-12 h-12 mx-auto text-yellow-500 mb-4" />
                <h2 className="text-xl font-bold text-gray-800">Identificação sem sucesso</h2>
                <p className="text-gray-600 mt-2">
                    {animalData.identification.isBrazilianFauna === false 
                        ? "O animal identificado não parece ser da fauna brasileira. Este aplicativo é especializado em espécies nativas." 
                        : "Não conseguimos identificar o animal na foto. Por favor, tente novamente com uma imagem mais nítida."
                    }
                </p>
            </div>
        )
    }

    switch (activeTab) {
      case 'safety':
        return (
          <div className="p-4 space-y-4">
            <div className={`p-4 rounded-lg ${dangerConfig.bgColor}`}>
              <h3 className={`font-bold text-lg ${dangerConfig.color}`}>{animalData.safetyInstructions.mainAlert}</h3>
              <p className={`text-sm mt-1 ${dangerConfig.color}`}>{animalData.danger.explanation}</p>
            </div>
            <ul className="space-y-3">
              {animalData.safetyInstructions.steps.map((step, index) => (
                <li key={index} className="flex items-start">
                  <ShieldIcon className="w-5 h-5 text-green-600 mt-1 mr-3 flex-shrink-0" />
                  <span className="text-gray-700">{step}</span>
                </li>
              ))}
            </ul>
          </div>
        );
      case 'about':
        return (
            <div className="p-4 space-y-4 text-gray-700">
                <p><strong>Habitat:</strong> {animalData.details.habitat}</p>
                <p><strong>Comportamento:</strong> {animalData.details.behavior}</p>
                <p><strong>Status de Conservação:</strong> <Badge>{animalData.details.conservationStatus}</Badge></p>
                <div className="grid grid-cols-2 gap-2 text-sm">
                    <Badge color={animalData.details.isVenomous ? 'red' : 'gray'}>
                        {animalData.details.isVenomous ? 'Peçonhento' : 'Não Peçonhento'}
                    </Badge>
                    <Badge color={animalData.details.isAggressive ? 'orange' : 'gray'}>
                        {animalData.details.isAggressive ? 'Pode ser Agressivo' : 'Geralmente Pacífico'}
                    </Badge>
                     <Badge color={animalData.details.isTerritorial ? 'yellow' : 'gray'}>
                        {animalData.details.isTerritorial ? 'Territorial' : 'Não Territorial'}
                    </Badge>
                </div>
            </div>
        );
      case 'legal':
        return (
            <div className="p-4 space-y-4">
                 <div className="flex items-start p-4 bg-blue-50 rounded-lg">
                    <BookOpenIcon className="w-8 h-8 text-blue-600 mr-4 flex-shrink-0" />
                    <div>
                        <h3 className="font-bold text-blue-800">
                            {animalData.legal.protectedByLaw ? 'Protegido pela Lei Brasileira' : 'Regulamentação da Vida Selvagem'}
                        </h3>
                        <p className="text-sm text-blue-700 mt-1">{animalData.legal.info}</p>
                    </div>
                </div>
            </div>
        );
    }
  };

  return (
    <div className="flex flex-col h-full bg-white">
      <div className="flex-shrink-0">
        <img src={image} alt={animalData.identification.commonName} className="w-full h-48 object-cover" />
        <div className="p-4 bg-gray-50 border-b">
          <div className="flex justify-between items-start">
            <div>
              <h1 className="text-2xl font-bold text-gray-900">{animalData.identification.commonName}</h1>
              <p className="text-sm text-gray-500 italic">{animalData.identification.scientificName}</p>
            </div>
            <div className={`px-3 py-1.5 rounded-full text-sm font-semibold flex items-center ${dangerConfig.bgColor} ${dangerConfig.color}`}>
              <AlertTriangleIcon className={`w-4 h-4 mr-1.5 ${dangerConfig.iconColor}`} />
              {dangerConfig.text}
            </div>
          </div>
        </div>
      </div>
      
      {animalData.identification.confidence !== 'none' && animalData.identification.isBrazilianFauna && (
        <div className="border-b border-gray-200 flex">
            <TabButton active={activeTab === 'safety'} onClick={() => setActiveTab('safety')}>Info de Segurança</TabButton>
            <TabButton active={activeTab === 'about'} onClick={() => setActiveTab('about')}>Sobre o Animal</TabButton>
            <TabButton active={activeTab === 'legal'} onClick={() => setActiveTab('legal')}>Info Legal</TabButton>
        </div>
      )}

      <div className="flex-grow overflow-y-auto">
        {renderContent()}
      </div>

      <footer className="p-4 bg-white border-t border-gray-200 space-y-3">
        {locationError && <p className="text-red-600 text-center text-sm">{locationError}</p>}
        <Button onClick={handleFindRescueClick} disabled={isLocating} className="w-full" variant="secondary">
          {isLocating ? 'Obtendo Localização...' : 'Animal em Perigo? Encontrar Resgate'}
        </Button>
        <Button onClick={onNewScan} className="w-full">
          Iniciar Nova Análise
        </Button>
      </footer>
    </div>
  );
};

export default ResultScreen;
