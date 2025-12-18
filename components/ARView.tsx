
import React from 'react';
import { LandmarkInfo } from '../types';

interface Props {
  image: string;
  landmark: LandmarkInfo | null;
  status: string;
  onOpenInfo: () => void;
}

const ARView: React.FC<Props> = ({ image, landmark, status, onOpenInfo }) => {
  return (
    <div className="relative w-full h-full overflow-hidden bg-black">
      <img src={image} className="w-full h-full object-cover" alt="Captured scene" />
      
      {landmark && status === 'ready' && (
        <>
          {/* Main Hotspot */}
          <div 
            className="ar-dot" 
            style={{ top: '40%', left: '50%' }}
            onClick={onOpenInfo}
          >
             <div className="absolute bottom-full mb-4 left-1/2 -translate-x-1/2 min-w-[200px] pointer-events-none">
                <div className="bg-blue-600/90 backdrop-blur-md p-3 rounded-xl shadow-2xl border border-white/20 transform animate-in slide-in-from-bottom-4 duration-500">
                  <div className="flex items-start justify-between">
                    <div>
                      <h3 className="text-sm font-bold leading-tight">{landmark.name}</h3>
                      <p className="text-[10px] text-blue-100 uppercase tracking-widest mt-0.5">Landmark Detected</p>
                    </div>
                    <i className="fas fa-chevron-right text-xs mt-1 text-white/50"></i>
                  </div>
                </div>
                <div className="w-0.5 h-4 bg-gradient-to-b from-blue-600 to-transparent mx-auto"></div>
             </div>
          </div>

          {/* Secondary Fact Dots */}
          <div 
            className="absolute p-1 bg-white/20 backdrop-blur-sm rounded-full cursor-pointer hover:bg-white/40 transition-all border border-white/20"
            style={{ top: '60%', left: '30%' }}
            onClick={onOpenInfo}
          >
            <div className="w-2 h-2 bg-white rounded-full shadow-lg"></div>
          </div>
          
          <div 
            className="absolute p-1 bg-white/20 backdrop-blur-sm rounded-full cursor-pointer hover:bg-white/40 transition-all border border-white/20"
            style={{ top: '30%', left: '70%' }}
            onClick={onOpenInfo}
          >
            <div className="w-2 h-2 bg-white rounded-full shadow-lg"></div>
          </div>
        </>
      )}

      {/* Grid Overlay for AR feel */}
      <div className="absolute inset-0 pointer-events-none opacity-20 bg-[linear-gradient(rgba(255,255,255,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.05)_1px,transparent_1px)] bg-[size:40px_40px]"></div>
    </div>
  );
};

export default ARView;
