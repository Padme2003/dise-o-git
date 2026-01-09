import { createContext, useContext, useState, ReactNode } from 'react';
import { toast } from 'sonner';

interface AudioContextType {
  speak: (text: string) => void;
  isPlaying: boolean;
}

const AudioContext = createContext<AudioContextType | undefined>(undefined);

export function AudioProvider({ children }: { children: ReactNode }) {
  const [isPlaying, setIsPlaying] = useState(false);

  const speak = (text: string) => {
    // Simular feedback de voz
    setIsPlaying(true);
    toast.success(`🔊 ${text}`);
    setTimeout(() => setIsPlaying(false), 1500);
  };

  return (
    <AudioContext.Provider value={{ speak, isPlaying }}>
      {children}
    </AudioContext.Provider>
  );
}

export function useAudio() {
  const context = useContext(AudioContext);
  if (context === undefined) {
    throw new Error('useAudio must be used within AudioProvider');
  }
  return context;
}
