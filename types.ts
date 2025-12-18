
export interface LandmarkInfo {
  name: string;
  description: string;
  history: string;
  sources: { title: string; uri: string }[];
  locations?: { lat: number; lng: number; label: string }[];
}

export interface AnalysisState {
  status: 'idle' | 'uploading' | 'identifying' | 'searching' | 'narrating' | 'ready' | 'error';
  image: string | null;
  landmark: LandmarkInfo | null;
  error?: string;
}
