import React, { useEffect, useState } from 'react';
import { Play, Pause, SkipForward, Plus, Bell, BellOff, Minimize2, Maximize2 } from 'lucide-react';
import { playTimerTick, playTimerComplete } from '../../utils/audio';

interface RestTimerWidgetProps {
  initialSeconds: number;
  isActive: boolean;
  onFinish: () => void;
  onCancel: () => void;
  soundEnabled: boolean;
  onToggleSound: () => void;
}

export const RestTimerWidget: React.FC<RestTimerWidgetProps> = ({
  initialSeconds,
  isActive,
  onFinish,
  onCancel,
  soundEnabled,
  onToggleSound
}) => {
  const [secondsLeft, setSecondsLeft] = useState(initialSeconds);
  const [totalSeconds, setTotalSeconds] = useState(initialSeconds);
  const [isPaused, setIsPaused] = useState(false);
  const [isMinimized, setIsMinimized] = useState(false);

  useEffect(() => {
    setSecondsLeft(initialSeconds);
    setTotalSeconds(initialSeconds);
    setIsPaused(false);
  }, [initialSeconds]);

  useEffect(() => {
    if (!isActive || isPaused) return;

    if (secondsLeft <= 0) {
      if (soundEnabled) {
        playTimerComplete();
      }
      onFinish();
      return;
    }

    const timer = setInterval(() => {
      setSecondsLeft((prev) => {
        const next = prev - 1;
        if (soundEnabled && next > 0 && next <= 3) {
          playTimerTick();
        }
        return next;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isActive, isPaused, secondsLeft, soundEnabled, onFinish]);

  if (!isActive) return null;

  const minutes = Math.floor(secondsLeft / 60);
  const seconds = secondsLeft % 60;
  const formattedTime = `${minutes}:${seconds < 10 ? '0' : ''}${seconds}`;
  const progressPercent = totalSeconds > 0 ? ((totalSeconds - secondsLeft) / totalSeconds) * 100 : 100;

  const addTime = (sec: number) => {
    setSecondsLeft((prev) => prev + sec);
    setTotalSeconds((prev) => prev + sec);
  };

  if (isMinimized) {
    return (
      <div className="fixed bottom-20 md:bottom-6 right-4 z-50 bg-slate-900 border border-lime-500/40 shadow-xl rounded-full px-4 py-2 flex items-center gap-3">
        <span className="w-2.5 h-2.5 rounded-full bg-lime-400 animate-ping" />
        <span className="font-mono font-bold text-white tabular-nums text-sm">
          Rest: {formattedTime}
        </span>
        <button
          onClick={() => setIsMinimized(false)}
          className="text-slate-400 hover:text-white p-1"
          title="Expand Rest Timer"
        >
          <Maximize2 className="w-3.5 h-3.5" />
        </button>
      </div>
    );
  }

  return (
    <div className="fixed bottom-20 md:bottom-6 right-4 sm:right-6 z-50 bg-slate-900/95 backdrop-blur-md border border-slate-700/80 rounded-2xl p-4 shadow-2xl w-72 sm:w-80">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-lime-400 animate-pulse" />
          <span className="text-xs font-semibold text-slate-300">Rest Timer</span>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={onToggleSound}
            className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            title={soundEnabled ? 'Mute sound' : 'Unmute sound'}
          >
            {soundEnabled ? (
              <Bell className="w-3.5 h-3.5 text-lime-400" />
            ) : (
              <BellOff className="w-3.5 h-3.5 text-slate-500" />
            )}
          </button>
          <button
            onClick={() => setIsMinimized(true)}
            className="p-1.5 rounded-md text-slate-400 hover:text-white hover:bg-slate-800 transition-colors cursor-pointer"
            title="Minimize"
          >
            <Minimize2 className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Progress Bar */}
      <div className="w-full bg-slate-800 h-1.5 rounded-full overflow-hidden mb-3">
        <div
          className="bg-lime-400 h-full transition-all duration-1000 ease-linear"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="text-center py-1">
        <div className="text-3xl sm:text-4xl font-extrabold font-mono text-white tracking-wider tabular-nums">
          {formattedTime}
        </div>
        <div className="text-[11px] text-slate-400 mt-0.5">
          {isPaused ? 'Paused' : 'Resting before next set'}
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-2 mt-3 pt-2 border-t border-slate-800">
        <button
          onClick={() => addTime(30)}
          className="px-2.5 py-1 text-xs font-mono font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
        >
          +30s
        </button>
        <button
          onClick={() => addTime(60)}
          className="px-2.5 py-1 text-xs font-mono font-medium rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-300 transition-colors cursor-pointer"
        >
          +60s
        </button>

        <button
          onClick={() => setIsPaused(!isPaused)}
          className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white transition-colors cursor-pointer"
          title={isPaused ? 'Resume' : 'Pause'}
        >
          {isPaused ? <Play className="w-4 h-4 fill-current" /> : <Pause className="w-4 h-4" />}
        </button>

        <button
          onClick={onCancel}
          className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white transition-colors cursor-pointer"
          title="Skip Rest"
        >
          <SkipForward className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
