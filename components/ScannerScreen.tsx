
import React, { useState, useRef } from 'react';
import { identifyAnimal } from '../services/geminiService';
import { type AnimalData } from '../types';
import Button from './ui/Button';

interface ScannerScreenProps {
  onScanComplete: (data: AnimalData, image: string) => void;
  onBack: () => void;
}

const LoaderIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M21 12a9 9 0 1 1-6.219-8.56"/>
    </svg>
);

const UploadCloudIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
        <path d="M4 14.899A7 7 0 1 1 15.71 8h1.79a4.5 4.5 0 0 1 2.5 8.242"/><path d="M12 12v9"/><path d="m16 16-4-4-4 4"/>
    </svg>
);

const ArrowLeftIcon = (props: React.SVGProps<SVGSVGElement>) => (
  <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}>
    <path d="m12 19-7-7 7-7"/><path d="M19 12H5"/>
  </svg>
);


const ScannerScreen: React.FC<ScannerScreenProps> = ({ onScanComplete, onBack }) => {
  const [image, setImage] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onloadend = () => {
        setImage(reader.result as string);
        setError(null);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleAnalyze = async () => {
    if (!image) {
      setError('Por favor, selecione uma imagem primeiro.');
      return;
    }
    setIsLoading(true);
    setError(null);
    try {
      const base64Image = image.split(',')[1];
      const result = await identifyAnimal(base64Image);
      onScanComplete(result, image);
    } catch (err) {
      setError('Falha ao analisar a imagem. O modelo pode não ter conseguido identificá-la ou ocorreu um erro. Por favor, tente outra imagem.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  };
  
  const handleUploadClick = () => {
    fileInputRef.current?.click();
  }

  return (
    <div className="flex flex-col h-full bg-gray-50">
      <header className="flex items-center p-4 bg-white border-b border-gray-200">
        <button onClick={onBack} className="p-2 rounded-full hover:bg-gray-100">
          <ArrowLeftIcon className="w-6 h-6 text-gray-700"/>
        </button>
        <h1 className="text-lg font-semibold text-gray-800 ml-4">Identificar Animal</h1>
      </header>
      
      <div className="flex-grow flex flex-col p-6 space-y-6 overflow-y-auto">
        <div 
          className="flex-grow border-2 border-dashed border-gray-300 rounded-lg flex flex-col items-center justify-center text-center p-4 cursor-pointer hover:border-green-500 hover:bg-green-50 transition-colors"
          onClick={handleUploadClick}
        >
          <input
            type="file"
            accept="image/*"
            onChange={handleFileChange}
            ref={fileInputRef}
            className="hidden"
          />
          {image ? (
            <img src={image} alt="Animal selecionado" className="max-h-full max-w-full object-contain rounded-md"/>
          ) : (
            <div className="text-gray-500">
              <UploadCloudIcon className="w-12 h-12 mx-auto mb-2"/>
              <p className="font-semibold">Toque para enviar uma foto</p>
              <p className="text-sm">Certifique-se de que o animal esteja bem visível.</p>
            </div>
          )}
        </div>
        
        {error && <p className="text-red-600 bg-red-100 p-3 rounded-md text-sm">{error}</p>}
        
        {isLoading && (
          <div className="text-center p-4 bg-blue-50 rounded-lg">
            <LoaderIcon className="w-8 h-8 mx-auto text-green-600 animate-spin" />
            <p className="mt-2 text-green-700 font-semibold">Analisando imagem...</p>
            <p className="text-sm text-green-600">Isso pode levar um momento. Nossa IA especialista está no caso!</p>
          </div>
        )}
      </div>

      <footer className="p-4 bg-white border-t border-gray-200">
        <Button onClick={handleAnalyze} disabled={!image || isLoading} className="w-full">
          {isLoading ? 'Analisando...' : 'Analisar Imagem'}
        </Button>
      </footer>
    </div>
  );
};

export default ScannerScreen;
