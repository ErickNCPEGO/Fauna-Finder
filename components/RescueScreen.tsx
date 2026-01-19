
import React, { useState, useEffect } from 'react';
import { type UserLocation, type RescueCenter } from '../types';
import { RESCUE_CENTERS } from '../data/rescueCenters';
import { calculateDistance } from '../services/locationService';
import { PhoneIcon } from './icons/PhoneIcon';
import { MapPinIcon } from './icons/MapPinIcon';

interface RescueScreenProps {
  userLocation: UserLocation;
  onBack: () => void;
}

const ArrowLeftIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>
  </svg>
);

const RescueScreen: React.FC<RescueScreenProps> = ({ userLocation, onBack }) => {
  const [nearbyCenters, setNearbyCenters] = useState<(RescueCenter & { distance: number })[]>([]);

  useEffect(() => {
    const centersWithDistance = RESCUE_CENTERS.map(center => ({
      ...center,
      distance: calculateDistance(userLocation.lat, userLocation.lon, center.coords.lat, center.coords.lon)
    }));
    
    centersWithDistance.sort((a, b) => a.distance - b.distance);
    
    setNearbyCenters(centersWithDistance);
  }, [userLocation]);

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <header className="flex items-center p-4 bg-white border-b border-gray-200 sticky top-0 z-10">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-gray-100">
          <ArrowLeftIcon className="w-6 h-6 text-gray-700"/>
        </button>
        <h1 className="text-lg font-semibold text-gray-800 ml-4">Centros de Resgate Próximos</h1>
      </header>

      <div className="flex-grow overflow-y-auto p-4 space-y-4">
        {nearbyCenters.length > 0 ? (
          nearbyCenters.map(center => (
            <div key={center.id} className="bg-white p-4 rounded-lg shadow-md border border-gray-200">
              <div className="flex justify-between items-start">
                <div>
                    <h2 className="text-lg font-bold text-green-800">{center.name}</h2>
                    <p className="text-sm text-gray-500">{center.type}</p>
                </div>
                <div className="flex items-center text-sm font-medium bg-green-100 text-green-800 px-2.5 py-1 rounded-full">
                    <MapPinIcon className="w-4 h-4 mr-1"/>
                    {center.distance.toFixed(1)} km
                </div>
              </div>

              <p className="text-gray-700 mt-2 text-sm">{center.services}</p>
              
              <a href={`tel:${center.phone}`} className="mt-4 inline-flex items-center justify-center w-full bg-green-600 text-white font-bold py-2 px-4 rounded-lg hover:bg-green-700 transition-colors">
                  <PhoneIcon className="w-5 h-5 mr-2" />
                  Ligar Agora: {center.phone}
              </a>
            </div>
          ))
        ) : (
          <div className="text-center py-10">
            <p className="text-gray-600">Nenhum centro de resgate encontrado em nosso banco de dados.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RescueScreen;
