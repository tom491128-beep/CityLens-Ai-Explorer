
import React, { useState, useRef, useCallback } from 'react';
import { AnalysisState, LandmarkInfo } from './types';
import { identifyLandmark, fetchLandmarkHistory, generateNarration } from './services/geminiService';
import { decode, decodeAudioData } from './utils/audioUtils';

// Components
import CameraView from './components/CameraView';
import ARView from './components/ARView';
import InfoPanel from './components/InfoPanel';
import Header from './components/Header';
import LoadingOverlay from './components/LoadingOverlay';

const App: React.FC = () => {
  const [state, setState] = useState<AnalysisState>({
    status: 'idle',
    image: null,
    landmark: null
  });

  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [audioBase64, setAudioBase64] = useState<string | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);
  const audioContextRef = useRef<AudioContext | null>(null);
  const sourceNodeRef = useRef<AudioBufferSourceNode | null>(null);

  const stopAudio = useCallback(() => {
    if (sourceNodeRef.current) {
      sourceNodeRef.current.stop();
      sourceNodeRef.current = null;
    }
    setIsPlaying(false);
  }, []);

  const playNarration = async (base64: string) => {
    try {
      if (!audioContextRef.current) {
        audioContextRef.current = new (window.AudioContext || (window as any).webkitAudioContext)({ sampleRate: 24000 });
      }
      
      stopAudio();

      const ctx = audioContextRef.current;
      const audioData = decode(base64);
      const buffer = await decodeAudioData(audioData, ctx, 24000, 1);
      
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.onended = () => setIsPlaying(false);
      
      source.start();
      sourceNodeRef.current = source;
      setIsPlaying(true);
    } catch (err) {
      console.error("Audio playback error", err);
    }
  };

  const handleCapture = async (imageData: string) => {
    setState(prev => ({ ...prev, image: imageData, status: 'identifying' }));
    stopAudio();
    setAudioBase64(null);

    try {
      // 1. Identify Landmark
      const name = await identifyLandmark(imageData);
      if (name.toLowerCase().includes('unknown')) {
        setState(prev => ({ ...prev, status: 'error', error: "Could not identify a clear landmark. Try another angle!" }));
        return;
      }

      // 2. Fetch History (Search Grounding)
      setState(prev => ({ ...prev, status: 'searching' }));
      const info = await fetchLandmarkHistory(name);

      // 3. Generate Narration
      setState(prev => ({ ...prev, status: 'narrating', landmark: info }));
      const audio = await generateNarration(info.description);
      setAudioBase64(audio);

      setState(prev => ({ ...prev, status: 'ready' }));
      playNarration(audio);
      setIsPanelOpen(true);
    } catch (error: any) {
      console.error(error);
      setState(prev => ({ ...prev, status: 'error', error: error.message || "An error occurred during analysis." }));
    }
  };

  const reset = () => {
    stopAudio();
    setState({ status: 'idle', image: null, landmark: null });
    setIsPanelOpen(false);
    setAudioBase64(null);
  };

  return (
    <div className="relative h-screen w-full bg-black flex flex-col overflow-hidden font-sans">
      <Header onReset={reset} />

      <main className="flex-1 relative">
        {state.status === 'idle' && (
          <CameraView onCapture={handleCapture} />
        )}

        {(state.status === 'ready' || state.status === 'error' || state.image) && (
          <ARView 
            image={state.image!} 
            landmark={state.landmark} 
            status={state.status}
            onOpenInfo={() => setIsPanelOpen(true)}
          />
        )}

        <LoadingOverlay status={state.status} />
      </main>

      {state.landmark && (
        <InfoPanel 
          isOpen={isPanelOpen} 
          onClose={() => setIsPanelOpen(false)} 
          landmark={state.landmark}
          isPlaying={isPlaying}
          onToggleAudio={() => isPlaying ? stopAudio() : audioBase64 && playNarration(audioBase64)}
          hasAudio={!!audioBase64}
        />
      )}

      {state.status === 'error' && (
        <div className="absolute bottom-20 left-4 right-4 bg-red-500/80 backdrop-blur-md p-4 rounded-xl text-center z-50">
          <p className="font-bold mb-2">{state.error}</p>
          <button 
            onClick={reset}
            className="px-4 py-2 bg-white text-red-600 rounded-lg font-semibold"
          >
            Try Again
          </button>
        </div>
      )}
    </div>
  );
};

export default App;
