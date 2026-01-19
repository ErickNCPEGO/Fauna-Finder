
import React, { useState } from 'react';
import HomeScreen from './components/HomeScreen';
import ScannerScreen from './components/ScannerScreen';
import ResultScreen from './components/ResultScreen';
import RescueScreen from './components/RescueScreen';
import { type AnimalData, type UserLocation } from './types';

type View = 'home' | 'scanning' | 'result' | 'rescue';

const App: React.FC = () => {
  const [view, setView] = useState<View>('home');
  const [animalData, setAnimalData] = useState<AnimalData | null>(null);
  const [userLocation, setUserLocation] = useState<UserLocation | null>(null);
  const [lastImage, setLastImage] = useState<string | null>(null);

  const handleScanComplete = (data: AnimalData, image: string) => {
    setAnimalData(data);
    setLastImage(image);
    setView('result');
  };

  const handleStartScan = () => {
    setView('scanning');
  };

  const handleShowRescue = (location: UserLocation) => {
    setUserLocation(location);
    setView('rescue');
  };

  const handleBackToResult = () => {
    setView('result');
  };

  const handleReset = () => {
    setAnimalData(null);
    setLastImage(null);
    setView('home');
  };
  
  const handleBackToHome = () => {
      setView('home');
  };

  const renderView = () => {
    switch (view) {
      case 'home':
        return <HomeScreen onStartScan={handleStartScan} />;
      case 'scanning':
        return <ScannerScreen onScanComplete={handleScanComplete} onBack={handleBackToHome} />;
      case 'result':
        return animalData && lastImage ? (
          <ResultScreen 
            animalData={animalData} 
            image={lastImage} 
            onFindRescue={handleShowRescue} 
            onNewScan={handleReset} 
          />
        ) : null;
      case 'rescue':
        return userLocation ? (
            <RescueScreen userLocation={userLocation} onBack={handleBackToResult} />
        ) : null;
      default:
        return <HomeScreen onStartScan={handleStartScan} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#F0F4F8] text-gray-800 font-sans">
      <div className="max-w-md mx-auto h-screen flex flex-col shadow-2xl bg-white">
        {renderView()}
      </div>
    </div>
  );
};

export default App;
