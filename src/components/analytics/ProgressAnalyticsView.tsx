import React, { useState } from 'react';
import {
  TrendingUp,
  Award,
  Calendar,
  Flame,
  Dumbbell,
  Scale,
  Plus,
  ChevronDown,
  Layers
} from 'lucide-react';
import { WorkoutSession, BodyMeasurement, UserSettings, MuscleGroup } from '../../types';
import { EXERCISE_DATABASE } from '../../data/exercises';
import { calculateEstimated1RM } from '../../utils/fitnessMath';

interface ProgressAnalyticsViewProps {
  workoutHistory: WorkoutSession[];
  measurements: BodyMeasurement[];
  onAddMeasurement: (measurement: BodyMeasurement) => void;
  settings: UserSettings;
}

export const ProgressAnalyticsView: React.FC<ProgressAnalyticsViewProps> = ({
  workoutHistory,
  measurements,
  onAddMeasurement,
  settings
}) => {
  const [selectedExerciseId, setSelectedExerciseId] = useState<string>('barbell_bench_press');
  const [activeChartTab, setActiveChartTab] = useState<'volume' | '1rm' | 'muscles' | 'weight'>('volume');
  const [hoveredPoint, setHoveredPoint] = useState<{ x: number; y: number; label: string; value: string } | null>(null);

  // Weigh-in modal
  const [showWeighInModal, setShowWeighInModal] = useState(false);
  const [newWeight, setNewWeight] = useState<number>(78.5);
  const [newBodyFat, setNewBodyFat] = useState<number>(15.0);
  const [newNotes, setNewNotes] = useState<string>('');

  // Chronologically sorted sessions (oldest to newest for plotting)
  const sortedSessions = [...workoutHistory].sort((a, b) => a.startTime - b.startTime);

  // Extract volume data
  const volumeData = sortedSessions.map((s) => ({
    date: new Date(s.startTime).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
    name: s.name,
    volume: s.totalVolume
  }));

  // Extract 1RM progression data for selected exercise
  const exercise1RMData = sortedSessions
    .map((s) => {
      const match = s.exercises.find((e) => e.exerciseId === selectedExerciseId);
      if (!match) return null;

      let highest1RM = 0;
      let highestWeight = 0;
      let repsAtHighest = 0;

      match.sets.forEach((set) => {
        if (set.completed && set.weight > 0 && set.reps > 0) {
          const e1rm = calculateEstimated1RM(set.weight, set.reps);
          if (e1rm > highest1RM) {
            highest1RM = e1rm;
            highestWeight = set.weight;
            repsAtHighest = set.reps;
          }
        }
      });

      if (highest1RM === 0) return null;

      return {
        date: new Date(s.startTime).toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
        estimated1RM: highest1RM,
        weight: highestWeight,
        reps: repsAtHighest
      };
    })
    .filter(Boolean) as { date: string; estimated1RM: number; weight: number; reps: number }[];

  // Muscle group set distribution
  const muscleDistribution: Record<string, number> = {};
  workoutHistory.forEach((s) => {
    s.exercises.forEach((e) => {
      const cat = e.category;
      const completedSets = e.sets.filter((st) => st.completed).length;
      muscleDistribution[cat] = (muscleDistribution[cat] || 0) + completedSets;
    });
  });

  const totalMuscleSets = Object.values(muscleDistribution).reduce((a, b) => a + b, 0) || 1;

  // PR Hall of Fame - Top lifts across history
  const majorLifts = [
    { id: 'barbell_bench_press', label: 'Barbell Bench Press', defaultGoal: 100 },
    { id: 'barbell_back_squat', label: 'Barbell Back Squat', defaultGoal: 140 },
    { id: 'barbell_deadlift', label: 'Conventional Deadlift', defaultGoal: 180 },
    { id: 'incline_dumbbell_press', label: 'Incline Dumbbell Press', defaultGoal: 36 },
    { id: 'overhead_barbell_press', label: 'Overhead Press', defaultGoal: 65 }
  ];

  const hallOfFame = majorLifts.map((lift) => {
    let bestWeight = 0;
    let bestReps = 0;
    let best1RM = 0;

    workoutHistory.forEach((s) => {
      const match = s.exercises.find((e) => e.exerciseId === lift.id);
      if (match) {
        match.sets.forEach((set) => {
          if (set.completed && set.weight > 0 && set.reps > 0) {
            const e1rm = calculateEstimated1RM(set.weight, set.reps);
            if (e1rm > best1RM) {
              best1RM = e1rm;
              bestWeight = set.weight;
              bestReps = set.reps;
            }
          }
        });
      }
    });

    return {
      ...lift,
      bestWeight,
      bestReps,
      best1RM
    };
  });

  // SVG Chart Helper
  const renderLineChart = (
    data: { label: string; value: number; secondary?: string }[],
    strokeColor: string,
    unitStr: string
  ) => {
    if (data.length < 2) {
      return (
        <div className="h-64 flex flex-col items-center justify-center text-slate-400 text-sm">
          <Dumbbell className="w-8 h-8 mb-2 text-slate-600" />
          <span>Need at least 2 logged sessions for this exercise to plot progression.</span>
        </div>
      );
    }

    const width = 640;
    const height = 240;
    const paddingX = 40;
    const paddingY = 30;

    const values = data.map((d) => d.value);
    const minVal = Math.floor(Math.min(...values) * 0.9);
    const maxVal = Math.ceil(Math.max(...values) * 1.05) || 100;

    const points = data.map((d, i) => {
      const x = paddingX + (i / (data.length - 1)) * (width - paddingX * 2);
      const y = height - paddingY - ((d.value - minVal) / (maxVal - minVal || 1)) * (height - paddingY * 2);
      return { x, y, data: d };
    });

    const pathString = points.reduce((acc, p, idx) => {
      return idx === 0 ? `M ${p.x} ${p.y}` : `${acc} L ${p.x} ${p.y}`;
    }, '');

    // Area fill path
    const areaString = `${pathString} L ${points[points.length - 1].x} ${height - paddingY} L ${points[0].x} ${height - paddingY} Z`;

    return (
      <div className="relative w-full overflow-hidden">
        <svg
          viewBox={`0 0 ${width} ${height}`}
          className="w-full h-auto overflow-visible select-none"
        >
          {/* Subtle Grid Lines */}
          {[0, 0.25, 0.5, 0.75, 1].map((ratio, i) => {
            const y = height - paddingY - ratio * (height - paddingY * 2);
            const val = Math.round(minVal + ratio * (maxVal - minVal));
            return (
              <g key={i}>
                <line
                  x1={paddingX}
                  y1={y}
                  x2={width - paddingX}
                  y2={y}
                  stroke="#1e293b"
                  strokeDasharray="4 4"
                  strokeWidth="1"
                />
                <text
                  x={paddingX - 6}
                  y={y + 3}
                  textAnchor="end"
                  className="fill-slate-500 font-mono text-[9px]"
                >
                  {val}
                </text>
              </g>
            );
          })}

          {/* Area Gradient Fill */}
          <defs>
            <linearGradient id="chartGradient" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={strokeColor} stopOpacity="0.35" />
              <stop offset="100%" stopColor={strokeColor} stopOpacity="0.0" />
            </linearGradient>
          </defs>
          <path d={areaString} fill="url(#chartGradient)" />

          {/* Line Stroke */}
          <path
            d={pathString}
            fill="none"
            stroke={strokeColor}
            strokeWidth="3"
            strokeLinecap="round"
            strokeLinejoin="round"
          />

          {/* Interactive Data Dots */}
          {points.map((p, idx) => (
            <g key={idx}>
              <circle
                cx={p.x}
                cy={p.y}
                r="5"
                fill="#020617"
                stroke={strokeColor}
                strokeWidth="2.5"
                className="cursor-pointer hover:r-7 transition-all"
                onMouseEnter={() =>
                  setHoveredPoint({
                    x: p.x,
                    y: p.y,
                    label: p.data.label,
                    value: `${p.data.value} ${unitStr} ${p.data.secondary ? `(${p.data.secondary})` : ''}`
                  })
                }
                onMouseLeave={() => setHoveredPoint(null)}
              />
              <text
                x={p.x}
                y={height - 10}
                textAnchor="middle"
                className="fill-slate-500 font-mono text-[9px]"
              >
                {p.data.label}
              </text>
            </g>
          ))}
        </svg>

        {/* Floating Tooltip */}
        {hoveredPoint && (
          <div
            className="absolute z-20 pointer-events-none bg-slate-900 border border-slate-700 px-2.5 py-1.5 rounded-lg shadow-xl font-mono text-xs transform -translate-x-1/2 -translate-y-12"
            style={{
              left: `${(hoveredPoint.x / 640) * 100}%`,
              top: `${(hoveredPoint.y / 240) * 100}%`
            }}
          >
            <div className="text-slate-400 text-[10px]">{hoveredPoint.label}</div>
            <div className="font-bold text-white">{hoveredPoint.value}</div>
          </div>
        )}
      </div>
    );
  };

  const handleSaveWeighIn = (e: React.FormEvent) => {
    e.preventDefault();
    const entry: BodyMeasurement = {
      id: `m_${Date.now()}`,
      date: new Date().toISOString().split('T')[0],
      weight: newWeight,
      bodyFatPercent: newBodyFat,
      notes: newNotes.trim()
    };
    onAddMeasurement(entry);
    setShowWeighInModal(false);
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-lime-400">
              <TrendingUp className="w-4 h-4 text-lime-400" />
              <span>PERFORMANCE & PROGRESSION ANALYTICS</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
              Strength & Volume Metrics
            </h1>
            <p className="text-sm text-slate-400 mt-1 max-w-xl">
              Track 1RM maximums, aggregate volume curves, muscle recruitment balance, and body composition.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowWeighInModal(true)}
              className="px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs rounded-xl border border-slate-700 flex items-center gap-1.5 cursor-pointer"
            >
              <Scale className="w-4 h-4 text-cyan-400" />
              <span>Log Weigh-In</span>
            </button>
          </div>
        </div>

        {/* Tab Switcher */}
        <div className="flex items-center gap-2 mt-6 pt-4 border-t border-slate-800 overflow-x-auto text-xs">
          {[
            { key: 'volume', label: 'Workout Volume Over Time' },
            { key: '1rm', label: 'Estimated 1RM Progression' },
            { key: 'muscles', label: 'Muscle Group Frequency' },
            { key: 'weight', label: 'Bodyweight Tracking' }
          ].map((tab) => (
            <button
              key={tab.key}
              onClick={() => setActiveChartTab(tab.key as any)}
              className={`px-3.5 py-1.5 rounded-lg font-semibold whitespace-nowrap cursor-pointer transition-colors ${
                activeChartTab === tab.key
                  ? 'bg-lime-400 text-slate-950 shadow-sm'
                  : 'bg-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              {tab.label}
            </button>
          ))}
        </div>
      </div>

      {/* Main Interactive Chart Section */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl">
        {/* Chart 1: Workout Volume */}
        {activeChartTab === 'volume' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-white">
                  Total Volume Lifted Per Session ({settings.unit})
                </h3>
                <p className="text-xs text-slate-400">
                  Calculated as: Σ (Weight × Completed Reps) for each workout session.
                </p>
              </div>
              <span className="text-xs font-mono text-lime-400 font-semibold self-start sm:self-center">
                Latest: {volumeData[volumeData.length - 1]?.volume.toLocaleString() || 0} {settings.unit}
              </span>
            </div>

            {renderLineChart(
              volumeData.map((d) => ({
                label: d.date,
                value: d.volume,
                secondary: d.name
              })),
              '#84cc16',
              settings.unit
            )}
          </div>
        )}

        {/* Chart 2: 1RM Progression */}
        {activeChartTab === '1rm' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
              <div>
                <h3 className="text-base font-bold text-white">
                  Estimated 1 Rep Max Progression ({settings.unit})
                </h3>
                <p className="text-xs text-slate-400">
                  Standardized using the Epley formula: Weight × (1 + Reps/30).
                </p>
              </div>

              {/* Exercise Selector */}
              <select
                value={selectedExerciseId}
                onChange={(e) => setSelectedExerciseId(e.target.value)}
                className="bg-slate-950 border border-slate-700 text-xs text-white rounded-lg px-3 py-2 focus:outline-none focus:border-lime-400 font-mono"
              >
                {EXERCISE_DATABASE.map((ex) => (
                  <option key={ex.id} value={ex.id}>
                    {ex.name} ({ex.category})
                  </option>
                ))}
              </select>
            </div>

            {renderLineChart(
              exercise1RMData.map((d) => ({
                label: d.date,
                value: d.estimated1RM,
                secondary: `${d.weight} ${settings.unit} × ${d.reps}`
              })),
              '#06b6d4',
              settings.unit
            )}
          </div>
        )}

        {/* Chart 3: Muscle Group Frequency */}
        {activeChartTab === 'muscles' && (
          <div className="space-y-4">
            <div>
              <h3 className="text-base font-bold text-white">
                Muscle Group Training Balance
              </h3>
              <p className="text-xs text-slate-400">
                Distribution of total completed sets across major muscle targets.
              </p>
            </div>

            <div className="space-y-3 pt-2">
              {Object.entries(muscleDistribution).map(([muscle, count]) => {
                const pct = Math.round((count / totalMuscleSets) * 100);
                return (
                  <div key={muscle} className="space-y-1">
                    <div className="flex items-center justify-between text-xs font-mono">
                      <span className="text-white font-medium">{muscle}</span>
                      <span className="text-slate-400">
                        {count} Sets ({pct}%)
                      </span>
                    </div>
                    <div className="w-full bg-slate-950 h-2.5 rounded-full overflow-hidden border border-slate-800">
                      <div
                        className="bg-lime-400 h-full rounded-full transition-all duration-500"
                        style={{ width: `${pct}%` }}
                      />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        )}

        {/* Chart 4: Bodyweight Tracking */}
        {activeChartTab === 'weight' && (
          <div className="space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h3 className="text-base font-bold text-white">
                  Morning Bodyweight Progression ({settings.unit})
                </h3>
                <p className="text-xs text-slate-400">
                  Track dry weigh-in trend alongside body fat percentage.
                </p>
              </div>

              <span className="text-xs font-mono text-cyan-400 font-semibold self-start sm:self-center">
                Current: {measurements[measurements.length - 1]?.weight || 0} {settings.unit}
              </span>
            </div>

            {renderLineChart(
              measurements.map((m) => ({
                label: m.date.slice(5),
                value: m.weight,
                secondary: m.bodyFatPercent ? `${m.bodyFatPercent}% BF` : undefined
              })),
              '#38bdf8',
              settings.unit
            )}
          </div>
        )}
      </div>

      {/* PR Hall of Fame */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl">
        <div className="flex items-center gap-2 mb-4">
          <Award className="w-5 h-5 text-amber-400" />
          <h2 className="text-base font-bold text-white">
            Personal Records (PR) Hall of Fame
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
          {hallOfFame.map((item) => (
            <div
              key={item.id}
              className="p-4 rounded-xl bg-slate-950 border border-slate-800 flex flex-col justify-between"
            >
              <div>
                <span className="text-xs font-mono text-amber-400 flex items-center gap-1 font-semibold">
                  <Award className="w-3.5 h-3.5" />
                  <span>ALL-TIME RECORD</span>
                </span>
                <h4 className="text-sm font-bold text-white mt-1">{item.label}</h4>
              </div>

              <div className="mt-4 pt-3 border-t border-slate-800/80 flex items-baseline justify-between font-mono">
                <div>
                  <span className="text-xl font-black text-white tabular-nums">
                    {item.bestWeight > 0 ? `${item.bestWeight} ${settings.unit}` : '—'}
                  </span>
                  {item.bestReps > 0 && (
                    <span className="text-xs text-slate-400 ml-1.5">
                      × {item.bestReps} reps
                    </span>
                  )}
                </div>

                {item.best1RM > 0 && (
                  <span className="text-xs text-lime-400 font-semibold tabular-nums">
                    Est: {item.best1RM} {settings.unit}
                  </span>
                )}
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Add Weigh-In Modal */}
      {showWeighInModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Scale className="w-5 h-5 text-cyan-400" />
              <span>Log Morning Bodyweight</span>
            </h3>

            <form onSubmit={handleSaveWeighIn} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">
                    Weight ({settings.unit})
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    required
                    value={newWeight}
                    onChange={(e) => setNewWeight(parseFloat(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-400 font-mono"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-400 block mb-1">
                    Body Fat % (optional)
                  </label>
                  <input
                    type="number"
                    step="0.1"
                    value={newBodyFat}
                    onChange={(e) => setNewBodyFat(parseFloat(e.target.value) || 0)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-400 font-mono"
                  />
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">Notes</label>
                <input
                  type="text"
                  placeholder="e.g. Fasted morning weight, good sleep"
                  value={newNotes}
                  onChange={(e) => setNewNotes(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-cyan-400"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowWeighInModal(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-cyan-400 hover:bg-cyan-300 text-slate-950 font-bold text-xs rounded-xl shadow-lg cursor-pointer"
                >
                  Save Entry
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
