import { useState, useEffect, useCallback } from 'react';
import { Volume2, X } from 'lucide-react';
import type { WeatherAlert } from '../types/weather';

interface VoiceAssistantProps {
  temperature: number;
  cropRecommendation: string;
  alerts: WeatherAlert[];
}

export default function VoiceAssistant({ temperature, cropRecommendation, alerts }: VoiceAssistantProps) {
  const isSupported = typeof window !== 'undefined' && !!window.speechSynthesis;
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!isSupported) return;
    const id = setInterval(() => setIsSpeaking(window.speechSynthesis.speaking), 200);
    return () => clearInterval(id);
  }, [isSupported]);

  const handleSpeak = useCallback(() => {
    if (!isSupported) return;
    window.speechSynthesis.cancel();
    const text =
      `Temperature in Chennai is ${temperature} degrees. ` +
      `Recommended crop: ${cropRecommendation}. ` +
      (alerts.length > 0
        ? `Active alerts: ${alerts.map((a) => a.title).join(', ')}.`
        : 'No active weather alerts.');
    window.speechSynthesis.speak(new SpeechSynthesisUtterance(text));
  }, [isSupported, temperature, cropRecommendation, alerts]);

  if (!visible) return null;

  return (
    /* Sits just above the bottom nav (bottom-16 = 64px) */
    <div className="fixed bottom-16 left-3 right-3 z-40">
      <div className="glass-dark border border-slate-700/50 rounded-2xl px-4 py-3 flex items-center gap-3 shadow-xl">
        <Volume2 className="w-5 h-5 text-cyan-400 shrink-0" />
        <span className="text-xs text-slate-300 flex-1 leading-tight">
          {isSpeaking ? 'Speaking…' : `${temperature}°C · ${cropRecommendation}`}
        </span>

        {/* Speak button */}
        {isSupported && (
          <button
            onClick={handleSpeak}
            aria-label="Speak weather summary"
            className="flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-cyan-500/25 active:bg-cyan-500/40 text-cyan-300 text-xs font-medium min-h-[44px] min-w-[44px] shrink-0"
          >
            {isSpeaking ? (
              <span className="flex items-end gap-0.5 h-4">
                <span className="wave-bar" /><span className="wave-bar" /><span className="wave-bar" />
              </span>
            ) : (
              'Speak'
            )}
          </button>
        )}

        {/* Dismiss */}
        <button
          onClick={() => setVisible(false)}
          aria-label="Close voice assistant"
          className="p-1.5 rounded-lg text-slate-500 active:text-slate-300 min-h-[44px] min-w-[44px] flex items-center justify-center"
        >
          <X className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}
