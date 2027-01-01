import React, { useState } from 'react';
import {
  Calendar,
  Sparkles,
  Plus,
  Play,
  Edit2,
  Trash2,
  Copy,
  Clock,
  Dumbbell,
  Check,
  ChevronRight,
  Flame,
  ArrowRight,
  Layers
} from 'lucide-react';
import { Routine, RoutineExerciseConfig, Exercise, MuscleGroup, EquipmentType } from '../../types';
import { EXERCISE_DATABASE } from '../../data/exercises';
import { ExerciseLibraryModal } from '../exercises/ExerciseLibraryModal';

interface RoutineBuilderViewProps {
  routines: Routine[];
  onSaveRoutine: (routine: Routine) => void;
  onDeleteRoutine: (routineId: string) => void;
  onStartRoutine: (routine: Routine) => void;
  customExercises: Exercise[];
  onAddCustomExercise: (exercise: Exercise) => void;
}

export const RoutineBuilderView: React.FC<RoutineBuilderViewProps> = ({
  routines,
  onSaveRoutine,
  onDeleteRoutine,
  onStartRoutine,
  customExercises,
  onAddCustomExercise
}) => {
  const [activeTab, setActiveTab] = useState<'all' | 'custom' | 'wizard'>('all');
  const [editingRoutine, setEditingRoutine] = useState<Routine | null>(null);
  const [showExerciseSelector, setShowExerciseSelector] = useState<boolean>(false);

  // Smart Routine Generator Wizard state
  const [wizardGoal, setWizardGoal] = useState<'hypertrophy' | 'strength' | 'fat_loss' | 'athletic'>('hypertrophy');
  const [wizardDays, setWizardDays] = useState<number>(4);
  const [wizardEquipment, setWizardEquipment] = useState<'full_gym' | 'dumbbells' | 'barbell'>('full_gym');
  const [wizardTime, setWizardTime] = useState<string>('07:00 AM');
  const [wizardGeneratedRoutine, setWizardGeneratedRoutine] = useState<Routine | null>(null);

  const allExercises = [...EXERCISE_DATABASE, ...customExercises];

  const getExerciseName = (id: string) => {
    const found = allExercises.find((e) => e.id === id);
    return found ? found.name : id;
  };

  const getExerciseCategory = (id: string): MuscleGroup => {
    const found = allExercises.find((e) => e.id === id);
    return found ? found.category : 'Chest';
  };

  const handleStartBlankRoutine = () => {
    const newRoutine: Routine = {
      id: `routine_${Date.now()}`,
      name: 'Custom Workout Routine',
      description: 'Personalized training split customized to my targets.',
      splitType: 'custom',
      targetDaysPerWeek: 4,
      preferredTime: '07:00 AM',
      color: '#84cc16',
      exercises: [
        { exerciseId: 'barbell_bench_press', defaultSets: 4, defaultReps: 8, defaultRestSeconds: 90, targetRpe: 8 },
        { exerciseId: 'barbell_bent_over_row', defaultSets: 4, defaultReps: 8, defaultRestSeconds: 90, targetRpe: 8 }
      ],
      isPreset: false
    };
    setEditingRoutine(newRoutine);
  };

  const handleEditRoutine = (routine: Routine) => {
    setEditingRoutine({ ...routine });
  };

  const handleDuplicateRoutine = (routine: Routine) => {
    const cloned: Routine = {
      ...routine,
      id: `routine_${Date.now()}`,
      name: `${routine.name} (Copy)`,
      isPreset: false
    };
    onSaveRoutine(cloned);
  };

  const handleSaveEditedRoutine = (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingRoutine) return;
    onSaveRoutine(editingRoutine);
    setEditingRoutine(null);
  };

  const handleAddExerciseToRoutine = (exercise: Exercise) => {
    if (!editingRoutine) return;
    const newConfig: RoutineExerciseConfig = {
      exerciseId: exercise.id,
      defaultSets: 3,
      defaultReps: 10,
      defaultRestSeconds: 60,
      targetRpe: 8
    };
    setEditingRoutine({
      ...editingRoutine,
      exercises: [...editingRoutine.exercises, newConfig]
    });
    setShowExerciseSelector(false);
  };

  const handleRemoveExerciseFromRoutine = (index: number) => {
    if (!editingRoutine) return;
    const updated = editingRoutine.exercises.filter((_, idx) => idx !== index);
    setEditingRoutine({ ...editingRoutine, exercises: updated });
  };

  const handleUpdateExerciseConfig = (index: number, fields: Partial<RoutineExerciseConfig>) => {
    if (!editingRoutine) return;
    const updated = [...editingRoutine.exercises];
    updated[index] = { ...updated[index], ...fields };
    setEditingRoutine({ ...editingRoutine, exercises: updated });
  };

  // Run Smart Generator
  const handleGenerateSmartRoutine = () => {
    let routineName = '';
    let description = '';
    let splitType: Routine['splitType'] = 'custom';
    let exercises: RoutineExerciseConfig[] = [];
    let color = '#84cc16';

    if (wizardGoal === 'hypertrophy') {
      routineName = 'Hypertrophy Mass Builder Split';
      description = `Optimized muscle-building program with high-volume compounds and isolation for ${wizardDays} days/week.`;
      splitType = wizardDays >= 5 ? 'push_pull_legs' : 'upper_lower';
      color = '#84cc16';
      exercises = [
        { exerciseId: 'barbell_bench_press', defaultSets: 4, defaultReps: 8, defaultRestSeconds: 90, targetRpe: 8 },
        { exerciseId: 'incline_dumbbell_press', defaultSets: 3, defaultReps: 10, defaultRestSeconds: 75, targetRpe: 8 },
        { exerciseId: 'barbell_bent_over_row', defaultSets: 4, defaultReps: 8, defaultRestSeconds: 90, targetRpe: 8 },
        { exerciseId: 'lat_pulldown', defaultSets: 3, defaultReps: 10, defaultRestSeconds: 60, targetRpe: 8 },
        { exerciseId: 'dumbbell_lateral_raise', defaultSets: 4, defaultReps: 15, defaultRestSeconds: 45, targetRpe: 9 },
        { exerciseId: 'barbell_bicep_curl', defaultSets: 3, defaultReps: 10, defaultRestSeconds: 60, targetRpe: 9 },
        { exerciseId: 'tricep_rope_pushdown', defaultSets: 3, defaultReps: 12, defaultRestSeconds: 60, targetRpe: 9 }
      ];
    } else if (wizardGoal === 'strength') {
      routineName = 'Heavy Barbell Strength Protocol';
      description = `Low-rep linear strength periodization focusing on maximum neuro-muscular recruitment and 1RM progression.`;
      splitType = 'full_body';
      color = '#f97316';
      exercises = [
        { exerciseId: 'barbell_back_squat', defaultSets: 5, defaultReps: 5, defaultRestSeconds: 150, targetRpe: 8.5 },
        { exerciseId: 'barbell_bench_press', defaultSets: 5, defaultReps: 5, defaultRestSeconds: 120, targetRpe: 8.5 },
        { exerciseId: 'barbell_deadlift', defaultSets: 4, defaultReps: 3, defaultRestSeconds: 180, targetRpe: 9 },
        { exerciseId: 'overhead_barbell_press', defaultSets: 4, defaultReps: 6, defaultRestSeconds: 90, targetRpe: 8 }
      ];
    } else if (wizardGoal === 'fat_loss') {
      routineName = 'Metabolic Lean & Shred Circuit';
      description = `High-density resistance routine maintaining lean muscle while accelerating calorie burn within the 6am-11pm gym window.`;
      splitType = 'upper_lower';
      color = '#06b6d4';
      exercises = [
        { exerciseId: 'barbell_back_squat', defaultSets: 4, defaultReps: 12, defaultRestSeconds: 60, targetRpe: 8 },
        { exerciseId: 'romanian_deadlift', defaultSets: 3, defaultReps: 12, defaultRestSeconds: 60, targetRpe: 8 },
        { exerciseId: 'chest_dips', defaultSets: 3, defaultReps: 12, defaultRestSeconds: 45, targetRpe: 8.5 },
        { exerciseId: 'pull_ups', defaultSets: 3, defaultReps: 10, defaultRestSeconds: 60, targetRpe: 8.5 },
        { exerciseId: 'hanging_leg_raise', defaultSets: 4, defaultReps: 15, defaultRestSeconds: 30, targetRpe: 9 },
        { exerciseId: 'stairmaster_intervals', defaultSets: 1, defaultReps: 20, defaultRestSeconds: 60, targetRpe: 8 }
      ];
    } else {
      routineName = 'Functional Athlete Power Routine';
      description = `Explosive hip drive, core rotation, and structural resilience for athletic performance.`;
      splitType = 'full_body';
      color = '#a855f7';
      exercises = [
        { exerciseId: 'barbell_deadlift', defaultSets: 4, defaultReps: 5, defaultRestSeconds: 120, targetRpe: 8 },
        { exerciseId: 'overhead_barbell_press', defaultSets: 4, defaultReps: 6, defaultRestSeconds: 90, targetRpe: 8 },
        { exerciseId: 'bulgarian_split_squat', defaultSets: 3, defaultReps: 8, defaultRestSeconds: 60, targetRpe: 8.5 },
        { exerciseId: 'cable_woodchopper', defaultSets: 3, defaultReps: 12, defaultRestSeconds: 45, targetRpe: 8 },
        { exerciseId: 'rowing_machine_erg', defaultSets: 1, defaultReps: 15, defaultRestSeconds: 60, targetRpe: 8 }
      ];
    }

    const generated: Routine = {
      id: `smart_routine_${Date.now()}`,
      name: routineName,
      description,
      splitType,
      targetDaysPerWeek: wizardDays,
      preferredTime: wizardTime,
      color,
      exercises,
      isPreset: false
    };

    setWizardGeneratedRoutine(generated);
  };

  const handleAcceptGeneratedRoutine = () => {
    if (!wizardGeneratedRoutine) return;
    onSaveRoutine(wizardGeneratedRoutine);
    setWizardGeneratedRoutine(null);
    setActiveTab('all');
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-lime-400">
              <Sparkles className="w-4 h-4 text-lime-400" />
              <span>PERSONALIZED PROGRAMMING</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
              Routine Builder & Splits
            </h1>
            <p className="text-sm text-slate-400 mt-1 max-w-xl">
              Design tailored workout templates, schedule target time slots between 6:00 AM and 11:00 PM, or generate an AI-optimized split in seconds.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setActiveTab('wizard')}
              className="px-4 py-2.5 bg-gradient-to-r from-lime-400 to-lime-500 hover:from-lime-300 hover:to-lime-400 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-lime-500/20 flex items-center gap-1.5 cursor-pointer active:scale-95 transition-all"
            >
              <Sparkles className="w-4 h-4 fill-current" />
              <span>Smart Routine Wizard</span>
            </button>

            <button
              onClick={handleStartBlankRoutine}
              className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-white font-semibold text-xs rounded-xl border border-slate-700 flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Plus className="w-4 h-4 text-lime-400" />
              <span>Create Custom</span>
            </button>
          </div>
        </div>

        {/* Tab Controls */}
        <div className="flex items-center gap-2 mt-6 pt-4 border-t border-slate-800">
          <button
            onClick={() => setActiveTab('all')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              activeTab === 'all'
                ? 'bg-lime-400 text-slate-950 shadow-sm'
                : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            All Routines ({routines.length})
          </button>
          <button
            onClick={() => setActiveTab('custom')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors ${
              activeTab === 'custom'
                ? 'bg-lime-400 text-slate-950 shadow-sm'
                : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            My Custom ({routines.filter((r) => !r.isPreset).length})
          </button>
          <button
            onClick={() => setActiveTab('wizard')}
            className={`px-3.5 py-1.5 rounded-lg text-xs font-semibold cursor-pointer transition-colors flex items-center gap-1 ${
              activeTab === 'wizard'
                ? 'bg-lime-400 text-slate-950 shadow-sm'
                : 'bg-slate-800 text-slate-300 hover:text-white'
            }`}
          >
            <Sparkles className="w-3.5 h-3.5" />
            <span>Generator</span>
          </button>
        </div>
      </div>

      {/* Routine Wizard View */}
      {activeTab === 'wizard' && (
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-xl font-bold text-white flex items-center gap-2">
                <Sparkles className="w-5 h-5 text-lime-400" />
                <span>Personalized Routine Generator</span>
              </h2>
              <p className="text-xs text-slate-400 mt-1">
                Answer 4 quick preferences to generate a tailored workout routine mapped to your gym window.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-2">
            {/* Step 1: Goal */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                1. Primary Fitness Target
              </label>
              <div className="grid grid-cols-2 gap-2">
                {[
                  { key: 'hypertrophy', label: 'Hypertrophy', desc: 'Maximum Muscle Growth' },
                  { key: 'strength', label: 'Raw Strength', desc: 'Heavy Compound 1RMs' },
                  { key: 'fat_loss', label: 'Shred & Tone', desc: 'High Calorie Burn' },
                  { key: 'athletic', label: 'Athletic Power', desc: 'Speed, Power & Resilience' }
                ].map((g) => (
                  <button
                    key={g.key}
                    type="button"
                    onClick={() => setWizardGoal(g.key as any)}
                    className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                      wizardGoal === g.key
                        ? 'bg-lime-400/10 border-lime-400 text-white'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="font-bold text-sm text-white">{g.label}</div>
                    <div className="text-[11px] text-slate-400 mt-0.5">{g.desc}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 2: Days per week */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                2. Frequency (Days / Week)
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[3, 4, 5, 6].map((days) => (
                  <button
                    key={days}
                    type="button"
                    onClick={() => setWizardDays(days)}
                    className={`p-3 rounded-xl border text-center cursor-pointer transition-all ${
                      wizardDays === days
                        ? 'bg-lime-400/10 border-lime-400 text-white font-bold'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="text-xl font-mono">{days}</div>
                    <div className="text-[10px] mt-0.5">Days</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 3: Equipment */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                3. Equipment Available
              </label>
              <div className="grid grid-cols-3 gap-2">
                {[
                  { key: 'full_gym', label: 'Full Gym', sub: 'Barbells, Machines & Cables' },
                  { key: 'dumbbells', label: 'Dumbbell Only', sub: 'Free Weights & Bench' },
                  { key: 'barbell', label: 'Barbell & Rack', sub: 'Powerlifting setup' }
                ].map((eq) => (
                  <button
                    key={eq.key}
                    type="button"
                    onClick={() => setWizardEquipment(eq.key as any)}
                    className={`p-3 rounded-xl border text-left cursor-pointer transition-all ${
                      wizardEquipment === eq.key
                        ? 'bg-lime-400/10 border-lime-400 text-white'
                        : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                    }`}
                  >
                    <div className="font-bold text-xs text-white">{eq.label}</div>
                    <div className="text-[10px] text-slate-400 mt-0.5">{eq.sub}</div>
                  </button>
                ))}
              </div>
            </div>

            {/* Step 4: Preferred Time (6:00 AM - 11:00 PM) */}
            <div className="space-y-2">
              <label className="text-xs font-semibold text-slate-300 uppercase tracking-wider">
                4. Workout Window (6:00 AM – 11:00 PM)
              </label>
              <select
                value={wizardTime}
                onChange={(e) => setWizardTime(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2.5 text-sm text-white focus:outline-none focus:border-lime-400 font-mono"
              >
                <option value="06:00 AM">06:00 AM (Early Bird Opening)</option>
                <option value="06:30 AM">06:30 AM (Pre-work session)</option>
                <option value="07:00 AM">07:00 AM (Morning Peak)</option>
                <option value="08:00 AM">08:00 AM (Morning)</option>
                <option value="12:30 PM">12:30 PM (Midday Power Break)</option>
                <option value="04:30 PM">04:30 PM (Late Afternoon)</option>
                <option value="05:30 PM">05:30 PM (Post-Work)</option>
                <option value="07:00 PM">07:00 PM (Evening Session)</option>
                <option value="08:30 PM">08:30 PM (Night Lifter)</option>
                <option value="09:30 PM">09:30 PM (Late Night - Before 11pm)</option>
              </select>
            </div>
          </div>

          <div className="text-center pt-2">
            <button
              onClick={handleGenerateSmartRoutine}
              className="px-6 py-3 bg-lime-400 hover:bg-lime-300 text-slate-950 font-extrabold text-sm rounded-xl shadow-lg shadow-lime-500/20 flex items-center justify-center gap-2 mx-auto cursor-pointer"
            >
              <Sparkles className="w-4 h-4 fill-current" />
              <span>Generate My Tailored Split</span>
            </button>
          </div>

          {/* Generated Result Preview */}
          {wizardGeneratedRoutine && (
            <div className="mt-6 p-5 rounded-2xl bg-slate-950 border border-lime-500/40 space-y-4">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                <div>
                  <span className="text-xs font-mono text-lime-400 font-semibold">
                    GENERATED BLUEPRINT · {wizardGeneratedRoutine.preferredTime}
                  </span>
                  <h3 className="text-lg font-bold text-white mt-0.5">
                    {wizardGeneratedRoutine.name}
                  </h3>
                  <p className="text-xs text-slate-400 mt-1 max-w-xl">
                    {wizardGeneratedRoutine.description}
                  </p>
                </div>

                <button
                  onClick={handleAcceptGeneratedRoutine}
                  className="px-4 py-2 bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold text-xs rounded-xl shadow-md cursor-pointer flex items-center gap-1.5 self-start sm:self-center"
                >
                  <Check className="w-4 h-4" />
                  <span>Save to My Routines</span>
                </button>
              </div>

              {/* Exercise sequence */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 pt-2 border-t border-slate-800">
                {wizardGeneratedRoutine.exercises.map((ex, idx) => (
                  <div
                    key={idx}
                    className="p-2.5 rounded-lg bg-slate-900 border border-slate-800 flex items-center justify-between text-xs"
                  >
                    <div>
                      <span className="font-bold text-white block">
                        {getExerciseName(ex.exerciseId)}
                      </span>
                      <span className="text-slate-400 text-[11px] font-mono">
                        {ex.defaultSets} sets × {ex.defaultReps} reps · Rest {ex.defaultRestSeconds}s
                      </span>
                    </div>
                    <span className="text-lime-400 font-mono font-bold">
                      @RPE {ex.targetRpe}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      )}

      {/* Routine List Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
        {(activeTab === 'custom'
          ? routines.filter((r) => !r.isPreset)
          : routines
        ).map((routine) => (
          <div
            key={routine.id}
            className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-5 shadow-lg flex flex-col justify-between group transition-all"
          >
            <div>
              <div className="flex items-start justify-between gap-3 mb-2">
                <div>
                  <div className="flex items-center gap-2">
                    <span
                      className="w-2.5 h-2.5 rounded-full"
                      style={{ backgroundColor: routine.color || '#84cc16' }}
                    />
                    <span className="text-xs font-mono text-slate-400">
                      {routine.targetDaysPerWeek} Days/Wk
                    </span>
                    {routine.preferredTime && (
                      <>
                        <span className="text-slate-600">·</span>
                        <span className="text-xs font-mono text-lime-400 flex items-center gap-1">
                          <Clock className="w-3 h-3" />
                          {routine.preferredTime}
                        </span>
                      </>
                    )}
                  </div>
                  <h3 className="text-base font-bold text-white mt-1 group-hover:text-lime-400 transition-colors">
                    {routine.name}
                  </h3>
                </div>

                <div className="flex items-center gap-1 opacity-80 group-hover:opacity-100">
                  <button
                    onClick={() => handleDuplicateRoutine(routine)}
                    className="p-1.5 text-slate-400 hover:text-white rounded-md hover:bg-slate-800 transition-colors"
                    title="Duplicate"
                  >
                    <Copy className="w-3.5 h-3.5" />
                  </button>
                  <button
                    onClick={() => handleEditRoutine(routine)}
                    className="p-1.5 text-slate-400 hover:text-white rounded-md hover:bg-slate-800 transition-colors"
                    title="Edit Routine"
                  >
                    <Edit2 className="w-3.5 h-3.5" />
                  </button>
                  {!routine.isPreset && (
                    <button
                      onClick={() => onDeleteRoutine(routine.id)}
                      className="p-1.5 text-slate-400 hover:text-rose-400 rounded-md hover:bg-slate-800 transition-colors"
                      title="Delete"
                    >
                      <Trash2 className="w-3.5 h-3.5" />
                    </button>
                  )}
                </div>
              </div>

              <p className="text-xs text-slate-400 line-clamp-2 mb-4">
                {routine.description}
              </p>

              {/* Exercises summary chips */}
              <div className="space-y-1.5 mb-5">
                {routine.exercises.slice(0, 4).map((ex, idx) => (
                  <div
                    key={idx}
                    className="flex items-center justify-between text-xs py-1 px-2 rounded bg-slate-950/60 border border-slate-800/80"
                  >
                    <span className="text-slate-200 truncate pr-2">
                      {getExerciseName(ex.exerciseId)}
                    </span>
                    <span className="font-mono text-slate-400 text-[11px] shrink-0">
                      {ex.defaultSets}×{ex.defaultReps}
                    </span>
                  </div>
                ))}
                {routine.exercises.length > 4 && (
                  <div className="text-[11px] text-slate-500 font-mono px-1">
                    +{routine.exercises.length - 4} more exercises
                  </div>
                )}
              </div>
            </div>

            {/* Action CTA */}
            <div className="pt-3 border-t border-slate-800 flex items-center justify-between">
              <span className="text-xs text-slate-400 font-mono">
                {routine.exercises.length} Exercises Total
              </span>

              <button
                onClick={() => onStartRoutine(routine)}
                className="px-3.5 py-1.5 bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold text-xs rounded-lg flex items-center gap-1.5 transition-colors cursor-pointer"
              >
                <Play className="w-3.5 h-3.5 fill-current" />
                <span>Start Session</span>
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Routine Editor Modal */}
      {editingRoutine && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-800 flex items-center justify-between">
              <h2 className="text-lg font-bold text-white">
                {editingRoutine.isPreset ? 'Customize Preset Routine' : 'Edit Workout Routine'}
              </h2>
              <button
                onClick={() => setEditingRoutine(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg"
              >
                ✕
              </button>
            </div>

            <form onSubmit={handleSaveEditedRoutine} className="flex-1 overflow-y-auto p-5 space-y-4">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Routine Name</label>
                <input
                  type="text"
                  required
                  value={editingRoutine.name}
                  onChange={(e) => setEditingRoutine({ ...editingRoutine, name: e.target.value })}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-lime-400"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-3 gap-3">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Split Type</label>
                  <select
                    value={editingRoutine.splitType}
                    onChange={(e) =>
                      setEditingRoutine({ ...editingRoutine, splitType: e.target.value as any })
                    }
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-2 text-xs text-white focus:outline-none"
                  >
                    <option value="push_pull_legs">Push / Pull / Legs</option>
                    <option value="upper_lower">Upper / Lower</option>
                    <option value="full_body">Full Body</option>
                    <option value="bro_split">Bro Split (1-muscle)</option>
                    <option value="custom">Custom</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-slate-400 block mb-1">Days / Week</label>
                  <input
                    type="number"
                    min="1"
                    max="7"
                    value={editingRoutine.targetDaysPerWeek}
                    onChange={(e) =>
                      setEditingRoutine({
                        ...editingRoutine,
                        targetDaysPerWeek: parseInt(e.target.value, 10) || 4
                      })
                    }
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-2 text-xs text-white focus:outline-none font-mono"
                  />
                </div>

                <div>
                  <label className="text-xs text-slate-400 block mb-1">Preferred Time (6am-11pm)</label>
                  <select
                    value={editingRoutine.preferredTime || '07:00 AM'}
                    onChange={(e) =>
                      setEditingRoutine({ ...editingRoutine, preferredTime: e.target.value })
                    }
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-2 text-xs text-white focus:outline-none font-mono"
                  >
                    <option value="06:00 AM">06:00 AM</option>
                    <option value="06:30 AM">06:30 AM</option>
                    <option value="07:00 AM">07:00 AM</option>
                    <option value="08:00 AM">08:00 AM</option>
                    <option value="12:30 PM">12:30 PM</option>
                    <option value="05:30 PM">05:30 PM</option>
                    <option value="06:30 PM">06:30 PM</option>
                    <option value="07:30 PM">07:30 PM</option>
                    <option value="09:00 PM">09:00 PM</option>
                    <option value="10:00 PM">10:00 PM</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">Description</label>
                <textarea
                  rows={2}
                  value={editingRoutine.description}
                  onChange={(e) =>
                    setEditingRoutine({ ...editingRoutine, description: e.target.value })
                  }
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-xs text-white focus:outline-none resize-none"
                />
              </div>

              {/* Exercises list in routine */}
              <div className="pt-2">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-xs font-semibold text-slate-300">
                    Exercise Sequence ({editingRoutine.exercises.length})
                  </span>
                  <button
                    type="button"
                    onClick={() => setShowExerciseSelector(true)}
                    className="text-xs text-lime-400 hover:underline flex items-center gap-1 cursor-pointer"
                  >
                    <Plus className="w-3.5 h-3.5" />
                    <span>Add Exercise</span>
                  </button>
                </div>

                <div className="space-y-2">
                  {editingRoutine.exercises.map((ex, idx) => (
                    <div
                      key={idx}
                      className="p-3 bg-slate-950 border border-slate-800 rounded-xl flex items-center justify-between gap-3 text-xs"
                    >
                      <div className="min-w-0 flex-1">
                        <span className="font-bold text-white block truncate">
                          {idx + 1}. {getExerciseName(ex.exerciseId)}
                        </span>
                        <div className="flex items-center gap-3 mt-1.5">
                          <label className="flex items-center gap-1 text-slate-400 font-mono">
                            <span>Sets:</span>
                            <input
                              type="number"
                              min="1"
                              max="10"
                              value={ex.defaultSets}
                              onChange={(e) =>
                                handleUpdateExerciseConfig(idx, {
                                  defaultSets: parseInt(e.target.value, 10) || 3
                                })
                              }
                              className="w-10 bg-slate-900 border border-slate-700 rounded px-1 text-center text-white"
                            />
                          </label>

                          <label className="flex items-center gap-1 text-slate-400 font-mono">
                            <span>Reps:</span>
                            <input
                              type="number"
                              min="1"
                              max="50"
                              value={ex.defaultReps}
                              onChange={(e) =>
                                handleUpdateExerciseConfig(idx, {
                                  defaultReps: parseInt(e.target.value, 10) || 10
                                })
                              }
                              className="w-10 bg-slate-900 border border-slate-700 rounded px-1 text-center text-white"
                            />
                          </label>

                          <label className="flex items-center gap-1 text-slate-400 font-mono">
                            <span>Rest:</span>
                            <input
                              type="number"
                              min="15"
                              max="300"
                              step="15"
                              value={ex.defaultRestSeconds}
                              onChange={(e) =>
                                handleUpdateExerciseConfig(idx, {
                                  defaultRestSeconds: parseInt(e.target.value, 10) || 60
                                })
                              }
                              className="w-12 bg-slate-900 border border-slate-700 rounded px-1 text-center text-white"
                            />
                            <span>s</span>
                          </label>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleRemoveExerciseFromRoutine(idx)}
                        className="text-slate-500 hover:text-rose-400 p-1 rounded"
                      >
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  ))}
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-4 border-t border-slate-800">
                <button
                  type="button"
                  onClick={() => setEditingRoutine(null)}
                  className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold text-xs rounded-xl shadow-lg cursor-pointer"
                >
                  Save Routine
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Exercise library picker */}
      {showExerciseSelector && (
        <ExerciseLibraryModal
          onSelectExercise={handleAddExerciseToRoutine}
          onClose={() => setShowExerciseSelector(false)}
          selectedExerciseIds={editingRoutine?.exercises.map((e) => e.exerciseId) || []}
          customExercises={customExercises}
          onAddCustomExercise={onAddCustomExercise}
        />
      )}
    </div>
  );
};
