
import React from 'react';
import { LandmarkInfo } from '../types';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  landmark: LandmarkInfo;
  isPlaying: boolean;
  onToggleAudio: () => void;
  hasAudio: boolean;
}

const InfoPanel: React.FC<Props> = ({ isOpen, onClose, landmark, isPlaying, onToggleAudio, hasAudio }) => {
  return (
    <div 
      className={`fixed inset-x-0 bottom-0 z-[60] transform transition-transform duration-500 ease-out ${
        isOpen ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      {/* Backdrop for closing */}
      {isOpen && (
        <div 
          className="fixed inset-0 bg-black/20 -z-10" 
          onClick={onClose}
        />
      )}

      <div className="bg-zinc-900 rounded-t-[2.5rem] border-t border-white/10 p-6 pb-12 max-h-[85vh] overflow-y-auto shadow-[0_-20px_50px_rgba(0,0,0,0.5)]">
        {/* Handle */}
        <div className="w-12 h-1 bg-white/20 rounded-full mx-auto mb-6"></div>

        <div className="flex justify-between items-start mb-6">
          <div className="flex-1 pr-4">
            <h2 className="text-3xl font-extrabold text-white mb-2">{landmark.name}</h2>
            <div className="flex items-center space-x-2">
               <span className="px-2 py-0.5 bg-blue-600/20 text-blue-400 text-xs font-bold rounded border border-blue-500/30 uppercase tracking-tighter">
                Identified
              </span>
              <span className="text-white/40 text-xs flex items-center">
                <i className="fas fa-magnifying-glass text-[10px] mr-1"></i> Search Verified
              </span>
            </div>
          </div>
          
          <button 
            disabled={!hasAudio}
            onClick={onToggleAudio}
            className={`w-14 h-14 rounded-full flex items-center justify-center transition-all ${
              isPlaying 
                ? 'bg-blue-600 text-white animate-pulse' 
                : hasAudio ? 'bg-white text-black hover:bg-blue-50' : 'bg-white/10 text-white/30'
            }`}
          >
            <i className={`fas ${isPlaying ? 'fa-pause' : 'fa-play'} text-xl`}></i>
          </button>
        </div>

        <div className="space-y-6">
          <section>
            <h3 className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-3">Quick Insight</h3>
            <p className="text-lg text-white/90 leading-relaxed font-medium">
              {landmark.description}
            </p>
          </section>

          <section className="bg-white/5 rounded-2xl p-4 border border-white/5">
            <h3 className="text-blue-400 text-xs font-bold uppercase tracking-widest mb-3">History & Significance</h3>
            <div className="text-white/70 leading-relaxed whitespace-pre-wrap text-sm">
              {landmark.history}
            </div>
          </section>

          {landmark.sources.length > 0 && (
            <section>
              <h3 className="text-white/40 text-xs font-bold uppercase tracking-widest mb-3 flex items-center">
                <i className="fab fa-google mr-2"></i> Verified Sources
              </h3>
              <div className="flex flex-wrap gap-2">
                {landmark.sources.map((source, i) => (
                  <a 
                    key={i} 
                    href={source.uri} 
                    target="_blank" 
                    rel="noopener noreferrer"
                    className="bg-white/10 hover:bg-white/20 px-3 py-1.5 rounded-lg text-xs text-white/60 transition-colors flex items-center"
                  >
                    {source.title.length > 20 ? source.title.substring(0, 20) + '...' : source.title}
                    <i className="fas fa-arrow-up-right-from-square ml-2 text-[8px]"></i>
                  </a>
                ))}
              </div>
            </section>
          )}
        </div>

        <button 
          onClick={onClose}
          className="w-full mt-8 py-4 bg-white/10 text-white font-bold rounded-2xl hover:bg-white/20 transition-all border border-white/5"
        >
          Return to AR View
        </button>
      </div>
    </div>
  );
};

export default InfoPanel;
