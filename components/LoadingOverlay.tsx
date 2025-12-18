
import React from 'react';
import { AnalysisState } from '../types';

interface Props {
  status: AnalysisState['status'];
}

const LoadingOverlay: React.FC<Props> = ({ status }) => {
  if (status === 'idle' || status === 'ready' || status === 'error') return null;

  const messages = {
    identifying: "Analyzing architecture...",
    searching: "Connecting to Google Search...",
    narrating: "Preparing audio guide...",
    uploading: "Uploading high-res snap..."
  };

  const message = messages[status as keyof typeof messages] || "Scanning...";

  return (
    <div className="absolute inset-0 z-[100] bg-black/60 backdrop-blur-xl flex flex-col items-center justify-center p-8 text-center animate-in fade-in duration-300">
      <div className="relative w-32 h-32 mb-8">
        <div className="absolute inset-0 rounded-full border-4 border-blue-500/20"></div>
        <div className="absolute inset-0 rounded-full border-4 border-t-blue-500 animate-spin"></div>
        <div className="absolute inset-0 flex items-center justify-center">
          <i className="fas fa-brain text-4xl text-blue-500 animate-pulse"></i>
        </div>
      </div>
      
      <h2 className="text-2xl font-bold text-white mb-2">{message}</h2>
      <p className="text-white/60 max-w-xs text-sm">
        Our AI is cross-referencing global databases to bring you the most accurate history of this location.
      </p>

      <div className="mt-12 flex space-x-2">
        <div className={`w-2 h-2 rounded-full ${status === 'identifying' ? 'bg-blue-500 scale-125' : 'bg-white/20'} transition-all duration-300`}></div>
        <div className={`w-2 h-2 rounded-full ${status === 'searching' ? 'bg-blue-500 scale-125' : 'bg-white/20'} transition-all duration-300`}></div>
        <div className={`w-2 h-2 rounded-full ${status === 'narrating' ? 'bg-blue-500 scale-125' : 'bg-white/20'} transition-all duration-300`}></div>
      </div>
    </div>
  );
};

export default LoadingOverlay;
