import React, { useState, useEffect } from 'react';
import {
  Play,
  Check,
  Plus,
  Trash2,
  Clock,
  Dumbbell,
  Calculator,
  Flame,
  Award,
  ChevronDown,
  ChevronUp,
  X,
  AlertCircle
} from 'lucide-react';
import confetti from 'canvas-confetti';
import {
  WorkoutSession,
  WorkoutExercise,
  WorkoutSet,
  SetType,
  Exercise,
  UserSettings
} from '../../types';
import { calculateEstimated1RM, calculateVolume } from '../../utils/fitnessMath';
import { playPRCelebration } from '../../utils/audio';
import { RestTimerWidget } from './RestTimerWidget';
import { PlateCalculatorModal } from './PlateCalculatorModal';
import { ExerciseLibraryModal } from '../exercises/ExerciseLibraryModal';

interface ActiveWorkoutModalProps {
  workout: WorkoutSession;
  onUpdateWorkout: (workout: WorkoutSession) => void;
  onFinishWorkout: (workout: WorkoutSession) => void;
  onCancelWorkout: () => void;
  settings: UserSettings;
  pastWorkouts: WorkoutSession[];
  customExercises: Exercise[];
  onAddCustomExercise: (exercise: Exercise) => void;
}

export const ActiveWorkoutModal: React.FC<ActiveWorkoutModalProps> = ({
  workout,
  onUpdateWorkout,
  onFinishWorkout,
  onCancelWorkout,
  settings,
  pastWorkouts,
  customExercises,
  onAddCustomExercise
}) => {
  const [elapsedSeconds, setElapsedSeconds] = useState<number>(0);
  const [restTimerSeconds, setRestTimerSeconds] = useState<number>(settings.defaultRestSeconds);
  const [isRestTimerActive, setIsRestTimerActive] = useState<boolean>(false);
  const [soundEnabled, setSoundEnabled] = useState<boolean>(settings.soundEnabled);

  // Plate calculator modal state
  const [plateCalcWeight, setPlateCalcWeight] = useState<number | null>(null);
  const [activeSetForPlate, setActiveSetForPlate] = useState<{ exerciseIndex: number; setIndex: number } | null>(null);

  // Exercise selector modal state
  const [showExerciseSelector, setShowExerciseSelector] = useState<boolean>(false);

  // Finish confirmation modal
  const [showFinishModal, setShowFinishModal] = useState<boolean>(false);
  const [workoutFeeling, setWorkoutFeeling] = useState<'amazing' | 'good' | 'tired' | 'struggled'>('good');
  const [workoutNotes, setWorkoutNotes] = useState<string>('');

  // Live elapsed workout timer
  useEffect(() => {
    const start = workout.startTime || Date.now();
    const interval = setInterval(() => {
      const now = Date.now();
      setElapsedSeconds(Math.floor((now - start) / 1000));
    }, 1000);
    return () => clearInterval(interval);
  }, [workout.startTime]);

  const formatElapsed = (sec: number) => {
    const hrs = Math.floor(sec / 3600);
    const mins = Math.floor((sec % 3600) / 60);
    const secs = sec % 60;
    if (hrs > 0) {
      return `${hrs}:${mins < 10 ? '0' : ''}${mins}:${secs < 10 ? '0' : ''}${secs}`;
    }
    return `${mins}:${secs < 10 ? '0' : ''}${secs}`;
  };

  // Find previous best performance for an exercise
  const getPreviousBest = (exerciseId: string) => {
    let bestWeight = 0;
    let bestReps = 0;
    let best1RM = 0;

    for (const session of pastWorkouts) {
      const match = session.exercises.find((e) => e.exerciseId === exerciseId);
      if (match) {
        for (const s of match.sets) {
          if (s.completed && s.weight > 0 && s.reps > 0) {
            const e1rm = calculateEstimated1RM(s.weight, s.reps);
            if (e1rm > best1RM) {
              best1RM = e1rm;
              bestWeight = s.weight;
              bestReps = s.reps;
            }
          }
        }
      }
    }

    if (bestWeight > 0) {
      return { weight: bestWeight, reps: bestReps, e1RM: best1RM };
    }
    return null;
  };

  // Update Set details
  const updateSet = (exerciseIndex: number, setIndex: number, fields: Partial<WorkoutSet>) => {
    const updatedExercises = [...workout.exercises];
    const targetExercise = { ...updatedExercises[exerciseIndex] };
    const targetSets = [...targetExercise.sets];
    const prevSet = targetSets[setIndex];

    const newSet: WorkoutSet = {
      ...prevSet,
      ...fields
    };

    // Check if completing a set sets a new PR
    if (fields.completed === true && !prevSet.completed) {
      const prevBest = getPreviousBest(targetExercise.exerciseId);
      const current1RM = calculateEstimated1RM(newSet.weight, newSet.reps);

      if (prevBest && current1RM > prevBest.e1RM && newSet.weight > 0 && newSet.reps > 0) {
        newSet.isPR = true;
        if (soundEnabled) {
          playPRCelebration();
        }
        confetti({
          particleCount: 50,
          spread: 60,
          origin: { y: 0.7 }
        });
      }

      // Automatically trigger rest timer on set completion
      const restSec = targetExercise.restSeconds || settings.defaultRestSeconds;
      setRestTimerSeconds(restSec);
      setIsRestTimerActive(true);
    }

    targetSets[setIndex] = newSet;
    targetExercise.sets = targetSets;
    updatedExercises[exerciseIndex] = targetExercise;

    // Recalculate totals
    recalculateAndUpdate(updatedExercises);
  };

  const addSet = (exerciseIndex: number) => {
    const updatedExercises = [...workout.exercises];
    const targetExercise = { ...updatedExercises[exerciseIndex] };
    const prevSets = targetExercise.sets;
    const lastSet = prevSets[prevSets.length - 1];

    const newSet: WorkoutSet = {
      id: `s_${Date.now()}_${Math.random()}`,
      type: 'normal',
      weight: lastSet ? lastSet.weight : 40,
      reps: lastSet ? lastSet.reps : 10,
      completed: false,
      rpe: 8
    };

    targetExercise.sets = [...prevSets, newSet];
    updatedExercises[exerciseIndex] = targetExercise;
    recalculateAndUpdate(updatedExercises);
  };

  const removeSet = (exerciseIndex: number, setIndex: number) => {
    const updatedExercises = [...workout.exercises];
    const targetExercise = { ...updatedExercises[exerciseIndex] };
    targetExercise.sets = targetExercise.sets.filter((_, idx) => idx !== setIndex);
    updatedExercises[exerciseIndex] = targetExercise;
    recalculateAndUpdate(updatedExercises);
  };

  const removeExercise = (exerciseIndex: number) => {
    const updatedExercises = workout.exercises.filter((_, idx) => idx !== exerciseIndex);
    recalculateAndUpdate(updatedExercises);
  };

  const handleSelectExercise = (exercise: Exercise) => {
    const newWorkoutEx: WorkoutExercise = {
      id: `we_${Date.now()}`,
      exerciseId: exercise.id,
      exerciseName: exercise.name,
      category: exercise.category,
      equipment: exercise.equipment,
      restSeconds: settings.defaultRestSeconds,
      sets: [
        { id: `s1_${Date.now()}`, type: 'warmup', weight: 40, reps: 10, completed: false },
        { id: `s2_${Date.now()}`, type: 'normal', weight: 60, reps: 8, completed: false, rpe: 8 },
        { id: `s3_${Date.now()}`, type: 'normal', weight: 60, reps: 8, completed: false, rpe: 8 }
      ]
    };

    const updated = [...workout.exercises, newWorkoutEx];
    recalculateAndUpdate(updated);
    setShowExerciseSelector(false);
  };

  const recalculateAndUpdate = (exercises: WorkoutExercise[]) => {
    let totalVol = 0;
    let totalS = 0;
    let totalR = 0;
    let prs = 0;

    exercises.forEach((ex) => {
      ex.sets.forEach((s) => {
        if (s.completed && s.weight > 0 && s.reps > 0) {
          totalVol += s.weight * s.reps;
          totalS += 1;
          totalR += s.reps;
          if (s.isPR) prs += 1;
        }
      });
    });

    onUpdateWorkout({
      ...workout,
      exercises,
      totalVolume: Math.round(totalVol),
      totalSets: totalS,
      totalReps: totalR,
      prCount: prs
    });
  };

  const openPlateCalculator = (exerciseIndex: number, setIndex: number, currentWeight: number) => {
    setActiveSetForPlate({ exerciseIndex, setIndex });
    setPlateCalcWeight(currentWeight);
  };

  const handleApplyPlateWeight = (appliedWeight: number) => {
    if (activeSetForPlate) {
      updateSet(activeSetForPlate.exerciseIndex, activeSetForPlate.setIndex, { weight: appliedWeight });
    }
  };

  const handleFinalizeWorkout = () => {
    const finishedSession: WorkoutSession = {
      ...workout,
      endTime: Date.now(),
      durationSeconds: elapsedSeconds,
      feeling: workoutFeeling,
      notes: workoutNotes
    };

    if (finishedSession.prCount > 0) {
      confetti({
        particleCount: 100,
        spread: 90,
        origin: { y: 0.6 }
      });
    }

    onFinishWorkout(finishedSession);
  };

  return (
    <div className="space-y-6 pb-24 max-w-5xl mx-auto">
      {/* Active Workout Header Card */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 sm:p-6 shadow-xl sticky top-18 z-30 backdrop-blur-md bg-slate-900/95">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-lime-400">
              <span className="w-2.5 h-2.5 rounded-full bg-lime-400 animate-ping" />
              <span>LIVE LOGGING SESSION</span>
            </div>
            <input
              type="text"
              value={workout.name}
              onChange={(e) => onUpdateWorkout({ ...workout, name: e.target.value })}
              className="text-xl sm:text-2xl font-black text-white bg-transparent border-b border-transparent hover:border-slate-700 focus:border-lime-400 focus:outline-none mt-1 max-w-md"
            />
          </div>

          {/* Live Stopwatch & Action buttons */}
          <div className="flex items-center gap-3">
            <div className="bg-slate-950 px-3.5 py-1.5 rounded-xl border border-slate-800 flex items-center gap-2 font-mono text-lg font-bold text-white tabular-nums">
              <Clock className="w-4 h-4 text-lime-400 animate-pulse" />
              <span>{formatElapsed(elapsedSeconds)}</span>
            </div>

            <button
              onClick={() => setShowFinishModal(true)}
              className="px-4 py-2 bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-lime-500/20 transition-all cursor-pointer active:scale-95"
            >
              Finish Workout
            </button>

            <button
              onClick={onCancelWorkout}
              className="p-2 text-slate-400 hover:text-rose-400 rounded-xl hover:bg-slate-800 transition-colors cursor-pointer"
              title="Discard Workout"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Live Metrics Ribbon */}
        <div className="grid grid-cols-4 gap-2 mt-4 pt-3 border-t border-slate-800/80 text-center">
          <div>
            <span className="text-[11px] text-slate-400 block">Volume</span>
            <span className="text-sm sm:text-base font-extrabold text-white font-mono tabular-nums">
              {workout.totalVolume.toLocaleString()} {settings.unit}
            </span>
          </div>
          <div>
            <span className="text-[11px] text-slate-400 block">Sets Done</span>
            <span className="text-sm sm:text-base font-extrabold text-white font-mono tabular-nums">
              {workout.totalSets}
            </span>
          </div>
          <div>
            <span className="text-[11px] text-slate-400 block">Total Reps</span>
            <span className="text-sm sm:text-base font-extrabold text-white font-mono tabular-nums">
              {workout.totalReps}
            </span>
          </div>
          <div>
            <span className="text-[11px] text-slate-400 block">PRs Hit</span>
            <span className="text-sm sm:text-base font-extrabold text-lime-400 font-mono tabular-nums flex items-center justify-center gap-1">
              {workout.prCount > 0 && <Award className="w-3.5 h-3.5 text-lime-400" />}
              {workout.prCount}
            </span>
          </div>
        </div>
      </div>

      {/* Exercises Container */}
      <div className="space-y-5">
        {workout.exercises.map((exercise, eIdx) => {
          const prevBest = getPreviousBest(exercise.exerciseId);

          return (
            <div
              key={exercise.id}
              className="bg-slate-900/90 border border-slate-800 rounded-2xl p-4 sm:p-5 shadow-lg relative"
            >
              {/* Exercise Header */}
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-4 pb-3 border-b border-slate-800">
                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base sm:text-lg font-bold text-white">
                      {exercise.exerciseName}
                    </h3>
                    <span className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 text-lime-400 border border-slate-700">
                      {exercise.category}
                    </span>
                  </div>

                  {prevBest && (
                    <div className="text-xs text-slate-400 mt-1 flex items-center gap-1.5 font-mono">
                      <Award className="w-3.5 h-3.5 text-amber-400 shrink-0" />
                      <span>
                        Previous Best: {prevBest.weight} {settings.unit} × {prevBest.reps} reps (Est 1RM: {prevBest.e1RM} {settings.unit})
                      </span>
                    </div>
                  )}
                </div>

                <div className="flex items-center gap-2 self-end sm:self-center">
                  {exercise.equipment === 'Barbell' && (
                    <button
                      onClick={() => openPlateCalculator(eIdx, 0, exercise.sets[0]?.weight || 60)}
                      className="px-2.5 py-1 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg border border-slate-700 flex items-center gap-1 cursor-pointer"
                      title="Open Plate Calculator"
                    >
                      <Calculator className="w-3.5 h-3.5 text-lime-400" />
                      <span>Plates</span>
                    </button>
                  )}

                  <button
                    onClick={() => removeExercise(eIdx)}
                    className="p-1.5 text-slate-500 hover:text-rose-400 transition-colors rounded-lg"
                    title="Remove Exercise"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Set Table */}
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs sm:text-sm">
                  <thead>
                    <tr className="text-slate-400 border-b border-slate-800 text-[11px]">
                      <th className="py-2 px-2 w-12 text-center">SET</th>
                      <th className="py-2 px-2 w-20">TYPE</th>
                      <th className="py-2 px-2">WEIGHT ({settings.unit})</th>
                      <th className="py-2 px-2">REPS</th>
                      <th className="py-2 px-2 w-16 text-center">RPE</th>
                      <th className="py-2 px-2 w-20 text-center">EST 1RM</th>
                      <th className="py-2 px-2 w-12 text-center">DONE</th>
                      <th className="py-2 px-2 w-8"></th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {exercise.sets.map((set, sIdx) => {
                      const est1RM = calculateEstimated1RM(set.weight, set.reps);

                      return (
                        <tr
                          key={set.id}
                          className={`group transition-colors ${
                            set.completed ? 'bg-lime-500/5' : 'hover:bg-slate-800/30'
                          }`}
                        >
                          {/* Set number */}
                          <td className="py-2 px-2 text-center font-mono font-bold text-slate-400">
                            {sIdx + 1}
                          </td>

                          {/* Set type pill */}
                          <td className="py-2 px-2">
                            <select
                              value={set.type}
                              onChange={(e) => updateSet(eIdx, sIdx, { type: e.target.value as SetType })}
                              className="bg-slate-950 border border-slate-700 rounded text-xs px-1.5 py-1 text-slate-300 focus:outline-none focus:border-lime-400 font-mono"
                            >
                              <option value="normal">Normal</option>
                              <option value="warmup">Warmup</option>
                              <option value="drop">Drop</option>
                              <option value="failure">Failure</option>
                            </select>
                          </td>

                          {/* Weight input */}
                          <td className="py-2 px-2">
                            <div className="flex items-center gap-1">
                              <input
                                type="number"
                                step={settings.unit === 'kg' ? '1' : '2.5'}
                                value={set.weight || ''}
                                onChange={(e) =>
                                  updateSet(eIdx, sIdx, { weight: parseFloat(e.target.value) || 0 })
                                }
                                placeholder="0"
                                className="w-16 sm:w-20 bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 font-mono font-bold text-white text-center focus:outline-none focus:border-lime-400 tabular-nums"
                              />
                              {exercise.equipment === 'Barbell' && (
                                <button
                                  onClick={() => openPlateCalculator(eIdx, sIdx, set.weight)}
                                  className="text-slate-500 hover:text-lime-400 p-1"
                                  title="Calculate plates"
                                >
                                  <Calculator className="w-3.5 h-3.5" />
                                </button>
                              )}
                            </div>
                          </td>

                          {/* Reps input */}
                          <td className="py-2 px-2">
                            <input
                              type="number"
                              value={set.reps || ''}
                              onChange={(e) =>
                                updateSet(eIdx, sIdx, { reps: parseInt(e.target.value, 10) || 0 })
                              }
                              placeholder="0"
                              className="w-14 sm:w-16 bg-slate-950 border border-slate-700 rounded-lg px-2 py-1 font-mono font-bold text-white text-center focus:outline-none focus:border-lime-400 tabular-nums"
                            />
                          </td>

                          {/* RPE */}
                          <td className="py-2 px-2 text-center">
                            <select
                              value={set.rpe || 8}
                              onChange={(e) => updateSet(eIdx, sIdx, { rpe: parseFloat(e.target.value) })}
                              className="bg-slate-950 border border-slate-700 rounded text-xs px-1 py-1 text-slate-300 focus:outline-none font-mono"
                            >
                              <option value="6">@6</option>
                              <option value="7">@7</option>
                              <option value="7.5">@7.5</option>
                              <option value="8">@8</option>
                              <option value="8.5">@8.5</option>
                              <option value="9">@9</option>
                              <option value="9.5">@9.5</option>
                              <option value="10">@10 (Max)</option>
                            </select>
                          </td>

                          {/* Est 1RM & PR tag */}
                          <td className="py-2 px-2 text-center font-mono text-xs tabular-nums text-slate-300">
                            {est1RM > 0 ? `${est1RM}` : '—'}
                            {set.isPR && (
                              <span className="ml-1 text-[10px] text-lime-400 font-bold bg-lime-950/80 px-1 py-0.2 rounded border border-lime-700">
                                PR!
                              </span>
                            )}
                          </td>

                          {/* Completed Checkbox */}
                          <td className="py-2 px-2 text-center">
                            <button
                              onClick={() => updateSet(eIdx, sIdx, { completed: !set.completed })}
                              className={`w-7 h-7 rounded-lg flex items-center justify-center transition-all cursor-pointer ${
                                set.completed
                                  ? 'bg-lime-400 text-slate-950 font-bold shadow-md shadow-lime-500/20'
                                  : 'bg-slate-800 text-slate-500 hover:text-white border border-slate-700'
                              }`}
                              title={set.completed ? 'Mark incomplete' : 'Mark completed & start rest timer'}
                            >
                              <Check className="w-4 h-4 stroke-[3]" />
                            </button>
                          </td>

                          {/* Delete Set */}
                          <td className="py-2 px-1 text-center">
                            <button
                              onClick={() => removeSet(eIdx, sIdx)}
                              className="text-slate-600 hover:text-rose-400 p-1 opacity-40 group-hover:opacity-100 transition-opacity"
                              title="Delete set"
                            >
                              <X className="w-3.5 h-3.5" />
                            </button>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>
              </div>

              {/* Add Set Button */}
              <div className="mt-3 pt-2 flex items-center justify-between">
                <button
                  onClick={() => addSet(eIdx)}
                  className="px-3 py-1.5 text-xs font-semibold rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 flex items-center gap-1.5 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5 text-lime-400" />
                  <span>Add Set</span>
                </button>

                <div className="text-[11px] font-mono text-slate-400">
                  Subtotal: {calculateVolume(exercise.sets).toLocaleString()} {settings.unit}
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Exercise CTA */}
      <div className="text-center pt-2">
        <button
          onClick={() => setShowExerciseSelector(true)}
          className="w-full sm:w-auto px-6 py-3 bg-slate-800 hover:bg-slate-700 text-white font-bold text-sm rounded-xl border border-slate-700 flex items-center justify-center gap-2 shadow-lg transition-colors cursor-pointer"
        >
          <Plus className="w-4 h-4 text-lime-400" />
          <span>Add Exercise to Workout</span>
        </button>
      </div>

      {/* Floating Rest Timer */}
      <RestTimerWidget
        initialSeconds={restTimerSeconds}
        isActive={isRestTimerActive}
        onFinish={() => setIsRestTimerActive(false)}
        onCancel={() => setIsRestTimerActive(false)}
        soundEnabled={soundEnabled}
        onToggleSound={() => setSoundEnabled(!soundEnabled)}
      />

      {/* Plate Calculator Modal */}
      {plateCalcWeight !== null && (
        <PlateCalculatorModal
          initialWeight={plateCalcWeight}
          unit={settings.unit}
          barWeight={settings.barWeight}
          onClose={() => setPlateCalcWeight(null)}
          onApplyWeight={handleApplyPlateWeight}
        />
      )}

      {/* Exercise Catalog Selector Modal */}
      {showExerciseSelector && (
        <ExerciseLibraryModal
          onSelectExercise={handleSelectExercise}
          onClose={() => setShowExerciseSelector(false)}
          selectedExerciseIds={workout.exercises.map((e) => e.exerciseId)}
          customExercises={customExercises}
          onAddCustomExercise={onAddCustomExercise}
        />
      )}

      {/* Finish Workout Summary Modal */}
      {showFinishModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl space-y-4">
            <div className="text-center">
              <div className="w-12 h-12 rounded-full bg-lime-400/20 text-lime-400 flex items-center justify-center mx-auto mb-2">
                <Award className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-black text-white">Workout Complete!</h3>
              <p className="text-xs text-slate-400 mt-1">
                Outstanding work. Here is your session recap:
              </p>
            </div>

            <div className="grid grid-cols-2 gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800 text-center font-mono">
              <div>
                <span className="text-[10px] text-slate-400 block">Total Volume</span>
                <span className="text-base font-bold text-white tabular-nums">
                  {workout.totalVolume.toLocaleString()} {settings.unit}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">Duration</span>
                <span className="text-base font-bold text-white tabular-nums">
                  {formatElapsed(elapsedSeconds)}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">Sets Completed</span>
                <span className="text-base font-bold text-white tabular-nums">
                  {workout.totalSets}
                </span>
              </div>
              <div>
                <span className="text-[10px] text-slate-400 block">PRs Achieved</span>
                <span className="text-base font-bold text-lime-400 tabular-nums">
                  {workout.prCount}
                </span>
              </div>
            </div>

            {/* How did it feel? */}
            <div>
              <label className="text-xs text-slate-300 font-semibold block mb-2">
                How did the workout feel?
              </label>
              <div className="grid grid-cols-4 gap-2">
                {[
                  { key: 'amazing', label: 'Amazing', emoji: '🔥' },
                  { key: 'good', label: 'Good', emoji: '💪' },
                  { key: 'tired', label: 'Tired', emoji: '😴' },
                  { key: 'struggled', label: 'Hard', emoji: '🥵' }
                ].map((item) => (
                  <button
                    key={item.key}
                    type="button"
                    onClick={() => setWorkoutFeeling(item.key as 'amazing' | 'good' | 'tired' | 'struggled')}
                    className={`py-2 px-1 text-center rounded-xl border text-xs cursor-pointer transition-colors ${
                      workoutFeeling === item.key
                        ? 'bg-lime-400 text-slate-950 font-bold border-lime-400 shadow-md'
                        : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div className="text-base">{item.emoji}</div>
                    <div className="mt-1">{item.label}</div>
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="text-xs text-slate-300 font-semibold block mb-1">
                Workout Notes (optional)
              </label>
              <textarea
                rows={2}
                placeholder="Form cues, pump, energy levels, next week progression..."
                value={workoutNotes}
                onChange={(e) => setWorkoutNotes(e.target.value)}
                className="w-full bg-slate-950 border border-slate-700 rounded-xl px-3 py-2 text-xs text-white focus:outline-none focus:border-lime-400 resize-none"
              />
            </div>

            <div className="flex items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={() => setShowFinishModal(false)}
                className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white cursor-pointer"
              >
                Back
              </button>
              <button
                type="button"
                onClick={handleFinalizeWorkout}
                className="px-5 py-2.5 bg-lime-400 hover:bg-lime-300 text-slate-950 font-extrabold text-xs rounded-xl shadow-lg shadow-lime-500/20 cursor-pointer"
              >
                Save Workout
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
