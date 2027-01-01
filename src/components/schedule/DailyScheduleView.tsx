import React, { useState } from 'react';
import {
  Clock,
  Dumbbell,
  Utensils,
  Droplets,
  CheckCircle2,
  Circle,
  Plus,
  Play,
  Moon,
  Sun,
  Flame,
  ArrowRight
} from 'lucide-react';
import { ScheduleItem, Routine, Meal, UserSettings } from '../../types';

interface DailyScheduleViewProps {
  schedule: ScheduleItem[];
  onToggleScheduleItem: (id: string) => void;
  onAddScheduleItem: (item: Omit<ScheduleItem, 'id'>) => void;
  routines: Routine[];
  meals: Meal[];
  waterMl: number;
  onAddWater: (ml: number) => void;
  onStartRoutine: (routine: Routine) => void;
  onGoToMeals: () => void;
  settings: UserSettings;
}

export const DailyScheduleView: React.FC<DailyScheduleViewProps> = ({
  schedule,
  onToggleScheduleItem,
  onAddScheduleItem,
  routines,
  meals,
  waterMl,
  onAddWater,
  onStartRoutine,
  onGoToMeals,
  settings
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState('');
  const [newTime, setNewTime] = useState('08:00 AM');
  const [newType, setNewType] = useState<'workout' | 'meal' | 'water' | 'rest'>('workout');
  const [newDesc, setNewDesc] = useState('');

  const currentHour = new Date().getHours();
  const isGymOpen = currentHour >= settings.gymOpenHour && currentHour < settings.gymCloseHour;
  const hoursRemaining = isGymOpen ? settings.gymCloseHour - currentHour : 0;

  const completedCount = schedule.filter((s) => s.completed).length;
  const completionPercentage = Math.round((completedCount / (schedule.length || 1)) * 100);

  // Suggested routine for today
  const todayRoutine = routines[0] || null;

  const handleCreateItem = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTitle.trim()) return;
    onAddScheduleItem({
      title: newTitle.trim(),
      time: newTime,
      type: newType,
      description: newDesc.trim(),
      completed: false
    });
    setNewTitle('');
    setNewDesc('');
    setShowAddModal(false);
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Top Banner: 6:00 AM - 11:00 PM Operating Arc */}
      <div className="rounded-2xl bg-gradient-to-br from-slate-900 to-slate-900/60 border border-slate-800 p-5 sm:p-6 shadow-xl">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-6">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-lime-400">
              <span className="flex h-2 w-2 rounded-full bg-lime-400 animate-pulse" />
              <span>ACTIVE GYM WINDOW · 6:00 AM – 11:00 PM</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
              Daily Workout & Nutrition Timeline
            </h1>
            <p className="text-sm text-slate-400 mt-1 max-w-2xl">
              Coordinated fitness schedule designed to optimize nutrient timing, peak training windows, and recovery between 6:00 AM and 11:00 PM.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            {todayRoutine && (
              <button
                onClick={() => onStartRoutine(todayRoutine)}
                className="px-4 py-2.5 bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-lime-500/20 flex items-center gap-2 transition-all cursor-pointer active:scale-95"
              >
                <Play className="w-4 h-4 fill-current" />
                <span>Start {todayRoutine.name.split('(')[0].trim()}</span>
              </button>
            )}
            <button
              onClick={() => setShowAddModal(true)}
              className="px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs rounded-xl border border-slate-700 flex items-center gap-1.5 transition-all cursor-pointer"
            >
              <Plus className="w-4 h-4 text-slate-400" />
              <span>Add Event</span>
            </button>
          </div>
        </div>

        {/* 4 Summary Stat Strip */}
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 mt-6 pt-5 border-t border-slate-800/80">
          <div className="bg-slate-950/60 rounded-xl p-3 border border-slate-800">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Gym Status</span>
              <Sun className="w-3.5 h-3.5 text-lime-400" />
            </div>
            <div className="text-base sm:text-lg font-bold text-white mt-1">
              {isGymOpen ? 'Open Now' : 'Closed'}
            </div>
            <div className="text-[11px] font-mono text-slate-400 mt-0.5">
              {isGymOpen ? `${hoursRemaining}h remaining today` : 'Opens 6:00 AM tomorrow'}
            </div>
          </div>

          <div className="bg-slate-950/60 rounded-xl p-3 border border-slate-800">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Timeline Progress</span>
              <CheckCircle2 className="w-3.5 h-3.5 text-lime-400" />
            </div>
            <div className="text-base sm:text-lg font-bold text-white mt-1 tabular-nums">
              {completedCount} / {schedule.length} Done
            </div>
            <div className="text-[11px] font-mono text-slate-400 mt-0.5">
              {completionPercentage}% completed
            </div>
          </div>

          <div className="bg-slate-950/60 rounded-xl p-3 border border-slate-800">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Hydration</span>
              <Droplets className="w-3.5 h-3.5 text-cyan-400" />
            </div>
            <div className="text-base sm:text-lg font-bold text-white mt-1 tabular-nums">
              {(waterMl / 1000).toFixed(1)} L / 3.8 L
            </div>
            <div className="flex items-center gap-1.5 mt-1">
              <button
                onClick={() => onAddWater(250)}
                className="text-[10px] px-2 py-0.5 rounded bg-cyan-950/80 text-cyan-300 border border-cyan-800 hover:bg-cyan-900 cursor-pointer"
              >
                +250ml
              </button>
              <button
                onClick={() => onAddWater(500)}
                className="text-[10px] px-2 py-0.5 rounded bg-cyan-950/80 text-cyan-300 border border-cyan-800 hover:bg-cyan-900 cursor-pointer"
              >
                +500ml
              </button>
            </div>
          </div>

          <div className="bg-slate-950/60 rounded-xl p-3 border border-slate-800">
            <div className="flex items-center justify-between text-xs text-slate-400">
              <span>Meals Scheduled</span>
              <Utensils className="w-3.5 h-3.5 text-amber-400" />
            </div>
            <div className="text-base sm:text-lg font-bold text-white mt-1 tabular-nums">
              {meals.filter((m) => m.completed).length} / {meals.length} Meals
            </div>
            <button
              onClick={onGoToMeals}
              className="text-[11px] text-lime-400 hover:underline flex items-center gap-1 mt-0.5 cursor-pointer"
            >
              <span>View Macros</span>
              <ArrowRight className="w-3 h-3" />
            </button>
          </div>
        </div>
      </div>

      {/* Interactive Timeline 6:00 AM to 11:00 PM */}
      <div className="bg-slate-900/40 rounded-2xl border border-slate-800/80 p-5 sm:p-6">
        <div className="flex items-center justify-between mb-5">
          <div className="flex items-center gap-2">
            <Clock className="w-4 h-4 text-lime-400" />
            <h2 className="text-base font-bold text-white">
              Today’s Chronological Routine (06:00 – 23:00)
            </h2>
          </div>
          <span className="text-xs font-mono text-slate-400">
            Window: 17 Hours Active
          </span>
        </div>

        <div className="relative pl-6 sm:pl-8 space-y-6 before:content-[''] before:absolute before:top-3 before:bottom-3 before:left-2.5 sm:before:left-3.5 before:w-0.5 before:bg-slate-800">
          {schedule.map((item) => {
            const isWorkout = item.type === 'workout';
            const isMeal = item.type === 'meal';
            const isWater = item.type === 'water';
            const isRest = item.type === 'rest';

            return (
              <div
                key={item.id}
                className={`relative group rounded-xl p-4 transition-all border ${
                  item.completed
                    ? 'bg-slate-950/40 border-slate-800/50 opacity-75'
                    : isWorkout
                    ? 'bg-slate-900/90 border-lime-500/30 shadow-md shadow-lime-500/5'
                    : 'bg-slate-900/60 border-slate-800 hover:border-slate-700'
                }`}
              >
                {/* Timeline node circle */}
                <div
                  className={`absolute -left-[30px] sm:-left-[38px] top-4 w-5 h-5 rounded-full border-2 flex items-center justify-center transition-colors ${
                    item.completed
                      ? 'bg-lime-500 border-lime-500 text-slate-950'
                      : isWorkout
                      ? 'bg-slate-950 border-lime-400 text-lime-400'
                      : 'bg-slate-950 border-slate-700 text-slate-500'
                  }`}
                >
                  {item.completed ? (
                    <CheckCircle2 className="w-3.5 h-3.5 stroke-[3]" />
                  ) : (
                    <div className="w-1.5 h-1.5 rounded-full bg-current" />
                  )}
                </div>

                <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() => onToggleScheduleItem(item.id)}
                      className="mt-0.5 cursor-pointer text-slate-400 hover:text-lime-400 transition-colors"
                      title={item.completed ? 'Mark incomplete' : 'Mark completed'}
                    >
                      {item.completed ? (
                        <CheckCircle2 className="w-5 h-5 text-lime-400" />
                      ) : (
                        <Circle className="w-5 h-5 text-slate-600 hover:text-slate-400" />
                      )}
                    </button>

                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-mono text-xs font-semibold px-2 py-0.5 rounded bg-slate-800 text-slate-300">
                          {item.time}
                        </span>
                        <span className="text-xs text-slate-400 font-medium">
                          {isWorkout && 'Workout Session'}
                          {isMeal && 'Nutrition & Fuel'}
                          {isWater && 'Hydration'}
                          {isRest && 'Recovery & Sleep'}
                        </span>
                      </div>

                      <h3
                        className={`text-sm sm:text-base font-bold mt-1 ${
                          item.completed ? 'line-through text-slate-400' : 'text-white'
                        }`}
                      >
                        {item.title}
                      </h3>

                      {item.description && (
                        <p className="text-xs text-slate-400 mt-0.5">
                          {item.description}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Contextual actions */}
                  <div className="flex items-center gap-2 self-end sm:self-center">
                    {isWorkout && item.routineId && !item.completed && (
                      <button
                        onClick={() => {
                          const routine = routines.find((r) => r.id === item.routineId);
                          if (routine) onStartRoutine(routine);
                        }}
                        className="px-3 py-1.5 rounded-lg bg-lime-400 text-slate-950 font-bold text-xs hover:bg-lime-300 flex items-center gap-1.5 shadow-sm transition-colors cursor-pointer"
                      >
                        <Play className="w-3.5 h-3.5 fill-current" />
                        <span>Start Routine</span>
                      </button>
                    )}

                    {isMeal && !item.completed && (
                      <button
                        onClick={onGoToMeals}
                        className="px-3 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 text-xs font-medium border border-slate-700 flex items-center gap-1 transition-colors cursor-pointer"
                      >
                        <Utensils className="w-3.5 h-3.5 text-amber-400" />
                        <span>Log Meal</span>
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Add Custom Event Modal */}
      {showAddModal && (
        <div className="fixed inset-0 z-50 bg-black/70 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-4">
              Add Event to Daily Schedule (06:00 – 23:00)
            </h3>
            <form onSubmit={handleCreateItem} className="space-y-4">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Event Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Evening Cardio Session"
                  value={newTitle}
                  onChange={(e) => setNewTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-lime-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Time (6am - 11pm)</label>
                  <select
                    value={newTime}
                    onChange={(e) => setNewTime(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-lime-400"
                  >
                    <option value="06:00 AM">06:00 AM (Gym Open)</option>
                    <option value="06:30 AM">06:30 AM</option>
                    <option value="07:00 AM">07:00 AM</option>
                    <option value="07:30 AM">07:30 AM</option>
                    <option value="08:00 AM">08:00 AM</option>
                    <option value="09:00 AM">09:00 AM</option>
                    <option value="10:00 AM">10:00 AM</option>
                    <option value="11:30 AM">11:30 AM</option>
                    <option value="01:00 PM">01:00 PM</option>
                    <option value="02:30 PM">02:30 PM</option>
                    <option value="04:00 PM">04:00 PM</option>
                    <option value="05:30 PM">05:30 PM</option>
                    <option value="06:30 PM">06:30 PM</option>
                    <option value="07:30 PM">07:30 PM</option>
                    <option value="08:30 PM">08:30 PM</option>
                    <option value="09:30 PM">09:30 PM</option>
                    <option value="10:15 PM">10:15 PM</option>
                    <option value="11:00 PM">11:00 PM (Gym Closes)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-slate-400 block mb-1">Category</label>
                  <select
                    value={newType}
                    onChange={(e) => setNewType(e.target.value as 'workout' | 'meal' | 'water' | 'rest')}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-lime-400"
                  >
                    <option value="workout">Workout</option>
                    <option value="meal">Meal / Nutrition</option>
                    <option value="water">Hydration</option>
                    <option value="rest">Recovery / Sleep</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">Notes / Description</label>
                <input
                  type="text"
                  placeholder="Optional details or target"
                  value={newDesc}
                  onChange={(e) => setNewDesc(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-lime-400"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-lime-400 text-slate-950 rounded-lg hover:bg-lime-300"
                >
                  Save Event
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
