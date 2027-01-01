import React, { useState } from 'react';
import { Dumbbell, Calendar, Utensils, TrendingUp, BookOpen, Clock } from 'lucide-react';
import { UserSettings } from '../../types';
import apexfitLogo from '../../assets/images/apexfit_logo_1798815686459.jpg';

interface TopBarProps {
  activeTab: 'schedule' | 'workout' | 'routines' | 'meals' | 'analytics' | 'history';
  setActiveTab: (tab: 'schedule' | 'workout' | 'routines' | 'meals' | 'analytics' | 'history') => void;
  hasActiveWorkout: boolean;
  onOpenActiveWorkout: () => void;
  onStartNewWorkout: () => void;
  settings: UserSettings;
  onUpdateSettings: (settings: UserSettings) => void;
}

export const TopBar: React.FC<TopBarProps> = ({
  activeTab,
  setActiveTab,
  hasActiveWorkout,
  onOpenActiveWorkout,
  onStartNewWorkout,
  settings,
  onUpdateSettings
}) => {
  const [logoError, setLogoError] = useState(false);

  // Check if gym is currently open (6:00 AM to 11:00 PM)
  const currentHour = new Date().getHours();
  const isGymOpen = currentHour >= settings.gymOpenHour && currentHour < settings.gymCloseHour;

  const toggleUnit = () => {
    const nextUnit = settings.unit === 'kg' ? 'lbs' : 'kg';
    onUpdateSettings({
      ...settings,
      unit: nextUnit,
      barWeight: nextUnit === 'kg' ? 20 : 45
    });
  };

  return (
    <header className="sticky top-0 z-40 bg-slate-950/90 backdrop-blur-md border-b border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            onClick={() => setActiveTab('schedule')}
            className="flex items-center gap-2.5 text-left group cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-lime-400 rounded-md"
          >
            <div className="w-9 h-9 rounded-lg bg-[#030504] border border-emerald-500/30 flex items-center justify-center overflow-hidden shadow-lg shadow-emerald-950/50 shrink-0">
              {!logoError ? (
                <img
                  src={apexfitLogo}
                  alt="ApexFit logo"
                  referrerPolicy="no-referrer"
                  onError={() => setLogoError(true)}
                  className="w-full h-full object-contain scale-110"
                />
              ) : (
                <Dumbbell className="w-5 h-5 stroke-[2.5] text-lime-400" />
              )}
            </div>
            <div>
              <span className="text-xl font-extrabold tracking-tight text-white group-hover:text-lime-400 transition-colors">
                Apex<span className="text-lime-400">Fit</span>
              </span>
              <span className="text-[11px] text-slate-400 font-mono tracking-tight block">
                6:00 AM – 11:00 PM
              </span>
            </div>
          </button>
        </div>

        {/* Zone 2: Single-line Text Navigation Links */}
        <nav className="hidden md:flex items-center gap-1 lg:gap-2 text-sm font-medium text-slate-300">
          <button
            onClick={() => setActiveTab('schedule')}
            className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'schedule'
                ? 'text-lime-400 bg-slate-900 font-semibold shadow-xs'
                : 'hover:text-white hover:bg-slate-900/60'
            }`}
          >
            <Clock className="w-4 h-4 text-slate-400" />
            <span>Daily Schedule</span>
          </button>

          <button
            onClick={() => setActiveTab('workout')}
            className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'workout'
                ? 'text-lime-400 bg-slate-900 font-semibold shadow-xs'
                : 'hover:text-white hover:bg-slate-900/60'
            }`}
          >
            <Dumbbell className="w-4 h-4 text-slate-400" />
            <span>Active Workout</span>
          </button>

          <button
            onClick={() => setActiveTab('routines')}
            className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'routines'
                ? 'text-lime-400 bg-slate-900 font-semibold shadow-xs'
                : 'hover:text-white hover:bg-slate-900/60'
            }`}
          >
            <Calendar className="w-4 h-4 text-slate-400" />
            <span>Routines</span>
          </button>

          <button
            onClick={() => setActiveTab('meals')}
            className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'meals'
                ? 'text-lime-400 bg-slate-900 font-semibold shadow-xs'
                : 'hover:text-white hover:bg-slate-900/60'
            }`}
          >
            <Utensils className="w-4 h-4 text-slate-400" />
            <span>Meal Plan</span>
          </button>

          <button
            onClick={() => setActiveTab('analytics')}
            className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'analytics'
                ? 'text-lime-400 bg-slate-900 font-semibold shadow-xs'
                : 'hover:text-white hover:bg-slate-900/60'
            }`}
          >
            <TrendingUp className="w-4 h-4 text-slate-400" />
            <span>Analytics</span>
          </button>

          <button
            onClick={() => setActiveTab('history')}
            className={`px-3 py-1.5 rounded-md transition-colors whitespace-nowrap shrink-0 flex items-center gap-1.5 cursor-pointer ${
              activeTab === 'history'
                ? 'text-lime-400 bg-slate-900 font-semibold shadow-xs'
                : 'hover:text-white hover:bg-slate-900/60'
            }`}
          >
            <BookOpen className="w-4 h-4 text-slate-400" />
            <span>History</span>
          </button>
        </nav>

        {/* Zone 3: Unit toggle & Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          {/* Gym Open Status */}
          <div className="hidden sm:flex items-center gap-2 text-xs text-slate-400 bg-slate-900/80 px-2.5 py-1.5 rounded-md border border-slate-800">
            <span
              className={`w-2 h-2 rounded-full ${isGymOpen ? 'bg-lime-400' : 'bg-amber-400'}`}
              title={isGymOpen ? 'Gym is currently open' : 'Gym is closed'}
            />
            <span className="font-mono">
              {isGymOpen ? 'Gym Open' : 'Gym Closed'}
            </span>
          </div>

          {/* Unit Toggle */}
          <button
            onClick={toggleUnit}
            title={`Switch to ${settings.unit === 'kg' ? 'lbs' : 'kg'}`}
            className="px-2.5 py-1 text-xs font-mono font-semibold rounded-md bg-slate-900 border border-slate-800 hover:border-slate-700 text-slate-300 hover:text-white transition-colors cursor-pointer"
          >
            {settings.unit.toUpperCase()}
          </button>

          {/* Primary Action CTA */}
          {hasActiveWorkout ? (
            <button
              onClick={onOpenActiveWorkout}
              className="px-4 py-2 text-xs font-bold text-slate-950 bg-lime-400 hover:bg-lime-300 rounded-lg shadow-md shadow-lime-500/20 transition-all flex items-center gap-2 whitespace-nowrap shrink-0 cursor-pointer active:scale-95"
            >
              <span className="w-2 h-2 rounded-full bg-slate-950 animate-pulse" />
              <span>Resume Workout</span>
            </button>
          ) : (
            <button
              onClick={onStartNewWorkout}
              className="px-4 py-2 text-xs font-bold text-slate-950 bg-lime-400 hover:bg-lime-300 rounded-lg shadow-md shadow-lime-500/20 transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 cursor-pointer active:scale-95"
            >
              <Dumbbell className="w-3.5 h-3.5" />
              <span>Start Workout</span>
            </button>
          )}
        </div>
      </div>
    </header>
  );
};
