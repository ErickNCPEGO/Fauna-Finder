
import React from 'react';
import Button from './ui/Button';

interface HomeScreenProps {
  onStartScan: () => void;
}

const CameraIcon = (props: React.SVGProps<SVGSVGElement>) => (
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" {...props}><path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z"></path><circle cx="12" cy="13" r="3"></circle></svg>
);

const HomeScreen: React.FC<HomeScreenProps> = ({ onStartScan }) => {
  return (
    <div className="flex flex-col h-full bg-green-800 text-white">
      <div className="flex-grow flex flex-col items-center justify-center p-8 text-center" style={{backgroundImage: `url('https://picsum.photos/800/1200?blur=2&grayscale')`, backgroundSize: 'cover', backgroundPosition: 'center'}}>
        <div className="bg-black bg-opacity-50 p-6 rounded-lg">
          <h1 className="text-4xl font-bold mb-2">Fauna Finder Brasil</h1>
          <p className="text-lg text-green-100 mb-8">
            Identifique a fauna brasileira, verifique os níveis de perigo e encontre ajuda. Tudo offline.
          </p>
        </div>
      </div>
      <div className="p-6 bg-green-900">
        <Button onClick={onStartScan} size="large" className="w-full">
          <CameraIcon className="mr-2" />
          Identificar um Animal
        </Button>
        <p className="text-xs text-green-300 mt-4 text-center">
            Sua segurança e a proteção da vida selvagem são nossas prioridades. Este aplicativo é uma ferramenta informativa. Sempre tenha cautela.
        </p>
      </div>
    </div>
  );
};

export default HomeScreen;
