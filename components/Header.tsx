
import React from 'react';

interface Props {
  onReset: () => void;
}

const Header: React.FC<Props> = ({ onReset }) => {
  return (
    <header className="absolute top-0 left-0 right-0 z-50 p-4 flex justify-between items-center bg-gradient-to-b from-black/60 to-transparent">
      <div className="flex items-center space-x-2">
        <div className="w-10 h-10 bg-blue-600 rounded-full flex items-center justify-center shadow-lg shadow-blue-500/20">
          <i className="fas fa-camera-rotate text-white"></i>
        </div>
        <h1 className="text-xl font-bold tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-blue-300">
          CityLens <span className="text-sm font-light">AI</span>
        </h1>
      </div>
      <button 
        onClick={onReset}
        className="w-10 h-10 rounded-full bg-white/10 backdrop-blur-md flex items-center justify-center hover:bg-white/20 transition-all"
        title="Start over"
      >
        <i className="fas fa-rotate-left"></i>
      </button>
    </header>
  );
};

export default Header;
