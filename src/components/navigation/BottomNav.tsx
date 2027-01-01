import React from 'react';
import { Dumbbell, Calendar, Utensils, TrendingUp, Clock } from 'lucide-react';

interface BottomNavProps {
  activeTab: 'schedule' | 'workout' | 'routines' | 'meals' | 'analytics' | 'history';
  setActiveTab: (tab: 'schedule' | 'workout' | 'routines' | 'meals' | 'analytics' | 'history') => void;
  hasActiveWorkout: boolean;
}

export const BottomNav: React.FC<BottomNavProps> = ({
  activeTab,
  setActiveTab,
  hasActiveWorkout
}) => {
  return (
    <div className="md:hidden fixed bottom-0 left-0 right-0 z-40 bg-slate-950/95 backdrop-blur-md border-t border-slate-800 pb-safe">
      <div className="grid grid-cols-5 items-center h-16 max-w-lg mx-auto px-2">
        <button
          onClick={() => setActiveTab('schedule')}
          className={`flex flex-col items-center justify-center h-full min-h-[44px] min-w-[44px] cursor-pointer transition-colors ${
            activeTab === 'schedule' ? 'text-lime-400 font-semibold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Clock className="w-5 h-5" />
          <span className="text-[10px] mt-1 tracking-tight">Schedule</span>
        </button>

        <button
          onClick={() => setActiveTab('workout')}
          className={`flex flex-col items-center justify-center h-full min-h-[44px] min-w-[44px] cursor-pointer relative transition-colors ${
            activeTab === 'workout' ? 'text-lime-400 font-semibold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Dumbbell className="w-5 h-5" />
          {hasActiveWorkout && (
            <span className="absolute top-2.5 right-4 w-2 h-2 rounded-full bg-lime-400 ring-2 ring-slate-950" />
          )}
          <span className="text-[10px] mt-1 tracking-tight">Workout</span>
        </button>

        <button
          onClick={() => setActiveTab('routines')}
          className={`flex flex-col items-center justify-center h-full min-h-[44px] min-w-[44px] cursor-pointer transition-colors ${
            activeTab === 'routines' ? 'text-lime-400 font-semibold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Calendar className="w-5 h-5" />
          <span className="text-[10px] mt-1 tracking-tight">Routines</span>
        </button>

        <button
          onClick={() => setActiveTab('meals')}
          className={`flex flex-col items-center justify-center h-full min-h-[44px] min-w-[44px] cursor-pointer transition-colors ${
            activeTab === 'meals' ? 'text-lime-400 font-semibold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <Utensils className="w-5 h-5" />
          <span className="text-[10px] mt-1 tracking-tight">Meals</span>
        </button>

        <button
          onClick={() => setActiveTab('analytics')}
          className={`flex flex-col items-center justify-center h-full min-h-[44px] min-w-[44px] cursor-pointer transition-colors ${
            activeTab === 'analytics' ? 'text-lime-400 font-semibold' : 'text-slate-400 hover:text-slate-200'
          }`}
        >
          <TrendingUp className="w-5 h-5" />
          <span className="text-[10px] mt-1 tracking-tight">Progress</span>
        </button>
      </div>
    </div>
  );
};
