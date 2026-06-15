import { useState, useEffect, useCallback } from 'react';
import { Volume2, ChevronDown, ChevronUp } from 'lucide-react';
import type { WeatherAlert } from '../types/weather';

interface VoiceAssistantProps {
  temperature: number;
  cropRecommendation: string;
  alerts: WeatherAlert[];
}

export default function VoiceAssistant({ temperature, cropRecommendation, alerts }: VoiceAssistantProps) {
  const isSupported = typeof window !== 'undefined' && !!window.speechSynthesis;
  const [isSpeaking, setIsSpeaking] = useState(false);
  const [isCollapsed, setIsCollapsed] = useState(false);

  // Poll speechSynthesis.speaking to keep isSpeaking in sync
  useEffect(() => {
    if (!isSupported) return;

    const interval = setInterval(() => {
      setIsSpeaking(window.speechSynthesis.speaking);
    }, 100);

    return () => clearInterval(interval);
  }, [isSupported]);

  const handleSpeak = useCallback(() => {
    if (!isSupported) return;

    // Cancel any ongoing speech before starting new
    window.speechSynthesis.cancel();

    const text =
      `Current temperature in Chennai is ${temperature} degrees Celsius. ` +
      `Recommended crop: ${cropRecommendation}. ` +
      (alerts.length > 0
        ? `Active alerts: ${alerts.map((a) => a.title).join(', ')}.`
        : 'No active weather alerts.');

    const utterance = new SpeechSynthesisUtterance(text);
    window.speechSynthesis.speak(utterance);
  }, [isSupported, temperature, cropRecommendation, alerts]);

  return (
    <div className="fixed bottom-4 left-1/2 -translate-x-1/2 w-full max-w-lg px-4 z-30">
      <div className="glass-card !p-3">
        {/* Header row — always visible */}
        <div className="flex items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <Volume2 className="w-5 h-5 text-cyan-400 shrink-0" />
            <span className="text-sm font-semibold text-slate-200">Voice Assistant</span>
          </div>

          <div className="flex items-center gap-2 ml-auto">
            {/* Speak button */}
            {isSupported ? (
              <button
                onClick={handleSpeak}
                aria-label="Speak weather summary"
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 text-sm font-medium transition-colors min-h-[44px] min-w-[44px]"
              >
                <Volume2 className="w-4 h-4" />
                {isSpeaking ? (
                  <span className="flex items-end gap-0.5 text-cyan-300 h-5">
                    <span className="wave-bar" />
                    <span className="wave-bar" />
                    <span className="wave-bar" />
                    <span className="wave-bar" />
                    <span className="wave-bar" />
                  </span>
                ) : (
                  <span>Speak</span>
                )}
              </button>
            ) : (
              <button
                disabled
                aria-label="Speak weather summary"
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg bg-slate-500/20 text-slate-500 text-sm font-medium cursor-not-allowed min-h-[44px] min-w-[44px]"
              >
                <Volume2 className="w-4 h-4" />
                <span>Speak</span>
              </button>
            )}

            {/* Collapse toggle */}
            <button
              onClick={() => setIsCollapsed((prev) => !prev)}
              aria-label={isCollapsed ? 'Expand voice assistant' : 'Collapse voice assistant'}
              className="p-2 rounded-lg hover:bg-white/10 text-slate-400 hover:text-slate-200 transition-colors min-h-[44px] min-w-[44px] flex items-center justify-center"
            >
              {isCollapsed ? <ChevronUp className="w-4 h-4" /> : <ChevronDown className="w-4 h-4" />}
            </button>
          </div>
        </div>

        {/* Expanded content */}
        {!isCollapsed && (
          <div className="mt-3 pt-3 border-t border-white/10">
            {isSupported ? (
              <div className="space-y-1.5">
                <div className="flex items-start gap-2">
                  <span className="text-xs text-slate-500 w-20 shrink-0">Temperature</span>
                  <span className="text-xs text-slate-300">{temperature}°C</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-xs text-slate-500 w-20 shrink-0">Crop</span>
                  <span className="text-xs text-slate-300">{cropRecommendation}</span>
                </div>
                <div className="flex items-start gap-2">
                  <span className="text-xs text-slate-500 w-20 shrink-0">Alerts</span>
                  <span className="text-xs text-slate-300">
                    {alerts.length > 0
                      ? alerts.map((a) => a.title).join(', ')
                      : 'No active alerts'}
                  </span>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-400">
                Voice output is not supported in this browser.
              </p>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
