import React, { useState, useEffect } from 'react';
import {
  WorkoutSession,
  Routine,
  Meal,
  DailyNutritionTarget,
  BodyMeasurement,
  UserSettings,
  ScheduleItem,
  Exercise,
  WorkoutExercise
} from './types';
import { StorageManager } from './utils/storage';
import { TopBar } from './components/navigation/TopBar';
import { BottomNav } from './components/navigation/BottomNav';
import { DailyScheduleView } from './components/schedule/DailyScheduleView';
import { ActiveWorkoutModal } from './components/workout/ActiveWorkoutModal';
import { RoutineBuilderView } from './components/routines/RoutineBuilderView';
import { MealPlannerView } from './components/nutrition/MealPlannerView';
import { ProgressAnalyticsView } from './components/analytics/ProgressAnalyticsView';
import { WorkoutHistoryView } from './components/history/WorkoutHistoryView';
import { EXERCISE_DATABASE } from './data/exercises';
import { StartupSplash } from './components/startup/StartupSplash';
import { AnimatePresence } from 'motion/react';
import { Dumbbell, Calendar, Play } from 'lucide-react';

export default function App() {
  const [showSplash, setShowSplash] = useState(true);
  const [activeTab, setActiveTab] = useState<'schedule' | 'workout' | 'routines' | 'meals' | 'analytics' | 'history'>('schedule');

  // Core application state
  const [workoutHistory, setWorkoutHistory] = useState<WorkoutSession[]>([]);
  const [activeWorkout, setActiveWorkout] = useState<WorkoutSession | null>(null);
  const [routines, setRoutines] = useState<Routine[]>([]);
  const [meals, setMeals] = useState<Meal[]>([]);
  const [nutritionTarget, setNutritionTarget] = useState<DailyNutritionTarget>(StorageManager.getNutritionTargets());
  const [measurements, setMeasurements] = useState<BodyMeasurement[]>([]);
  const [schedule, setSchedule] = useState<ScheduleItem[]>([]);
  const [waterMl, setWaterMl] = useState<number>(1750);
  const [settings, setSettings] = useState<UserSettings>(StorageManager.getSettings());
  const [customExercises, setCustomExercises] = useState<Exercise[]>([]);

  // Initial load from storage
  useEffect(() => {
    loadAllData();
  }, []);

  const loadAllData = () => {
    setWorkoutHistory(StorageManager.getWorkoutHistory());
    setActiveWorkout(StorageManager.getActiveWorkout());
    setRoutines(StorageManager.getRoutines());
    setMeals(StorageManager.getMeals());
    setNutritionTarget(StorageManager.getNutritionTargets());
    setMeasurements(StorageManager.getMeasurements());
    setSchedule(StorageManager.getDailySchedule());
    setWaterMl(StorageManager.getWaterIntake());
    setSettings(StorageManager.getSettings());
  };

  // Workout state handlers
  const handleStartBlankWorkout = () => {
    const defaultEx = EXERCISE_DATABASE[0];
    const newSession: WorkoutSession = {
      id: `session_${Date.now()}`,
      name: 'Freestyle Gym Session',
      startTime: Date.now(),
      durationSeconds: 0,
      totalVolume: 0,
      totalSets: 0,
      totalReps: 0,
      prCount: 0,
      exercises: [
        {
          id: `we_${Date.now()}`,
          exerciseId: defaultEx.id,
          exerciseName: defaultEx.name,
          category: defaultEx.category,
          equipment: defaultEx.equipment,
          restSeconds: settings.defaultRestSeconds,
          sets: [
            { id: `s1_${Date.now()}`, type: 'warmup', weight: 40, reps: 10, completed: false },
            { id: `s2_${Date.now()}`, type: 'normal', weight: 60, reps: 8, completed: false, rpe: 8 },
            { id: `s3_${Date.now()}`, type: 'normal', weight: 60, reps: 8, completed: false, rpe: 8 }
          ]
        }
      ]
    };

    setActiveWorkout(newSession);
    StorageManager.saveActiveWorkout(newSession);
    setActiveTab('workout');
  };

  const handleStartRoutine = (routine: Routine) => {
    const routineExercises: WorkoutExercise[] = routine.exercises.map((cfg, idx) => {
      const match = [...EXERCISE_DATABASE, ...customExercises].find((e) => e.id === cfg.exerciseId);
      const exName = match ? match.name : cfg.exerciseId;
      const exCategory = match ? match.category : 'Chest';
      const exEquip = match ? match.equipment : 'Barbell';

      const sets = Array.from({ length: cfg.defaultSets }).map((_, sIdx) => ({
        id: `s_${Date.now()}_${idx}_${sIdx}`,
        type: (sIdx === 0 ? 'warmup' : 'normal') as any,
        weight: sIdx === 0 ? 40 : 60,
        reps: cfg.defaultReps,
        rpe: cfg.targetRpe || 8,
        completed: false
      }));

      return {
        id: `we_${Date.now()}_${idx}`,
        exerciseId: cfg.exerciseId,
        exerciseName: exName,
        category: exCategory,
        equipment: exEquip,
        restSeconds: cfg.defaultRestSeconds || settings.defaultRestSeconds,
        sets
      };
    });

    const newSession: WorkoutSession = {
      id: `session_${Date.now()}`,
      routineId: routine.id,
      routineName: routine.name,
      name: routine.name,
      startTime: Date.now(),
      durationSeconds: 0,
      totalVolume: 0,
      totalSets: 0,
      totalReps: 0,
      prCount: 0,
      exercises: routineExercises
    };

    setActiveWorkout(newSession);
    StorageManager.saveActiveWorkout(newSession);
    setActiveTab('workout');
  };

  const handleRepeatWorkout = (session: WorkoutSession) => {
    const clonedExercises: WorkoutExercise[] = session.exercises.map((ex, idx) => ({
      ...ex,
      id: `we_repeat_${Date.now()}_${idx}`,
      sets: ex.sets.map((s, sIdx) => ({
        ...s,
        id: `s_repeat_${Date.now()}_${idx}_${sIdx}`,
        completed: false,
        isPR: false
      }))
    }));

    const newSession: WorkoutSession = {
      id: `session_${Date.now()}`,
      routineId: session.routineId,
      routineName: session.routineName,
      name: session.name,
      startTime: Date.now(),
      durationSeconds: 0,
      totalVolume: 0,
      totalSets: 0,
      totalReps: 0,
      prCount: 0,
      exercises: clonedExercises
    };

    setActiveWorkout(newSession);
    StorageManager.saveActiveWorkout(newSession);
    setActiveTab('workout');
  };

  const handleUpdateActiveWorkout = (updated: WorkoutSession) => {
    setActiveWorkout(updated);
    StorageManager.saveActiveWorkout(updated);
  };

  const handleFinishWorkout = (finishedSession: WorkoutSession) => {
    const updatedHistory = StorageManager.addWorkoutSession(finishedSession);
    setWorkoutHistory(updatedHistory);
    setActiveWorkout(null);
    StorageManager.saveActiveWorkout(null);

    // Also mark the workout in schedule as completed if found
    const updatedSchedule = schedule.map((item) => {
      if (item.type === 'workout') {
        return { ...item, completed: true };
      }
      return item;
    });
    setSchedule(updatedSchedule);
    StorageManager.saveDailySchedule(updatedSchedule);

    setActiveTab('analytics');
  };

  const handleCancelWorkout = () => {
    if (window.confirm('Are you sure you want to discard this active workout?')) {
      setActiveWorkout(null);
      StorageManager.saveActiveWorkout(null);
      setActiveTab('schedule');
    }
  };

  const handleDeleteWorkout = (sessionId: string) => {
    const updated = workoutHistory.filter((s) => s.id !== sessionId);
    setWorkoutHistory(updated);
    StorageManager.saveWorkoutHistory(updated);
  };

  // Routine Handlers
  const handleSaveRoutine = (routine: Routine) => {
    const exists = routines.some((r) => r.id === routine.id);
    let updated: Routine[];
    if (exists) {
      updated = routines.map((r) => (r.id === routine.id ? routine : r));
    } else {
      updated = [routine, ...routines];
    }
    setRoutines(updated);
    StorageManager.saveRoutines(updated);
  };

  const handleDeleteRoutine = (routineId: string) => {
    const updated = routines.filter((r) => r.id !== routineId);
    setRoutines(updated);
    StorageManager.saveRoutines(updated);
  };

  // Schedule & Nutrition Handlers
  const handleToggleScheduleItem = (id: string) => {
    const updated = schedule.map((item) => {
      if (item.id === id) {
        return { ...item, completed: !item.completed };
      }
      return item;
    });
    setSchedule(updated);
    StorageManager.saveDailySchedule(updated);
  };

  const handleAddScheduleItem = (newItem: Omit<ScheduleItem, 'id'>) => {
    const item: ScheduleItem = {
      ...newItem,
      id: `sch_${Date.now()}`
    };
    const updated = [...schedule, item];
    setSchedule(updated);
    StorageManager.saveDailySchedule(updated);
  };

  const handleUpdateMeals = (updatedMeals: Meal[]) => {
    setMeals(updatedMeals);
    StorageManager.saveMeals(updatedMeals);
  };

  const handleUpdateTarget = (target: DailyNutritionTarget) => {
    setNutritionTarget(target);
    StorageManager.saveNutritionTargets(target);
  };

  const handleAddWater = (ml: number) => {
    const nextVal = waterMl + ml;
    setWaterMl(nextVal);
    StorageManager.saveWaterIntake(nextVal);
  };

  const handleAddMeasurement = (m: BodyMeasurement) => {
    const updated = [...measurements, m];
    setMeasurements(updated);
    StorageManager.saveMeasurements(updated);
  };

  const handleUpdateSettings = (newSettings: UserSettings) => {
    setSettings(newSettings);
    StorageManager.saveSettings(newSettings);
  };

  const handleAddCustomExercise = (ex: Exercise) => {
    setCustomExercises((prev) => [...prev, ex]);
  };

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col font-sans selection:bg-lime-500/20 selection:text-lime-300">
      <AnimatePresence>
        {showSplash && <StartupSplash onComplete={() => setShowSplash(false)} />}
      </AnimatePresence>

      {/* Universal 3-Zone Top Bar */}
      <TopBar
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        hasActiveWorkout={Boolean(activeWorkout)}
        onOpenActiveWorkout={() => setActiveTab('workout')}
        onStartNewWorkout={handleStartBlankWorkout}
        settings={settings}
        onUpdateSettings={handleUpdateSettings}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        {/* Active Tab Router */}
        {activeTab === 'schedule' && (
          <DailyScheduleView
            schedule={schedule}
            onToggleScheduleItem={handleToggleScheduleItem}
            onAddScheduleItem={handleAddScheduleItem}
            routines={routines}
            meals={meals}
            waterMl={waterMl}
            onAddWater={handleAddWater}
            onStartRoutine={handleStartRoutine}
            onGoToMeals={() => setActiveTab('meals')}
            settings={settings}
          />
        )}

        {activeTab === 'workout' && (
          <div>
            {activeWorkout ? (
              <ActiveWorkoutModal
                workout={activeWorkout}
                onUpdateWorkout={handleUpdateActiveWorkout}
                onFinishWorkout={handleFinishWorkout}
                onCancelWorkout={handleCancelWorkout}
                settings={settings}
                pastWorkouts={workoutHistory}
                customExercises={customExercises}
                onAddCustomExercise={handleAddCustomExercise}
              />
            ) : (
              <div className="bg-slate-900 border border-slate-800 rounded-2xl p-8 sm:p-12 text-center max-w-lg mx-auto my-12 shadow-2xl">
                <div className="w-16 h-16 rounded-2xl bg-lime-400/20 text-lime-400 flex items-center justify-center mx-auto mb-4">
                  <Dumbbell className="w-8 h-8" />
                </div>
                <h2 className="text-xl sm:text-2xl font-extrabold text-white">
                  No Workout Currently in Progress
                </h2>
                <p className="text-xs sm:text-sm text-slate-400 mt-2 mb-6">
                  Ready to train? Start an empty workout or launch directly from one of your personalized routines.
                </p>

                <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
                  <button
                    onClick={handleStartBlankWorkout}
                    className="w-full sm:w-auto px-5 py-3 bg-lime-400 hover:bg-lime-300 text-slate-950 font-extrabold text-xs rounded-xl shadow-lg shadow-lime-500/20 cursor-pointer transition-all active:scale-95"
                  >
                    Start Empty Workout
                  </button>
                  <button
                    onClick={() => setActiveTab('routines')}
                    className="w-full sm:w-auto px-5 py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold text-xs rounded-xl border border-slate-700 cursor-pointer transition-colors"
                  >
                    Select Routine
                  </button>
                </div>
              </div>
            )}
          </div>
        )}

        {activeTab === 'routines' && (
          <RoutineBuilderView
            routines={routines}
            onSaveRoutine={handleSaveRoutine}
            onDeleteRoutine={handleDeleteRoutine}
            onStartRoutine={handleStartRoutine}
            customExercises={customExercises}
            onAddCustomExercise={handleAddCustomExercise}
          />
        )}

        {activeTab === 'meals' && (
          <MealPlannerView
            meals={meals}
            onUpdateMeals={handleUpdateMeals}
            nutritionTarget={nutritionTarget}
            onUpdateTarget={handleUpdateTarget}
            waterMl={waterMl}
            onUpdateWater={setWaterMl}
            settings={settings}
          />
        )}

        {activeTab === 'analytics' && (
          <ProgressAnalyticsView
            workoutHistory={workoutHistory}
            measurements={measurements}
            onAddMeasurement={handleAddMeasurement}
            settings={settings}
          />
        )}

        {activeTab === 'history' && (
          <WorkoutHistoryView
            workoutHistory={workoutHistory}
            onRepeatWorkout={handleRepeatWorkout}
            onDeleteWorkout={handleDeleteWorkout}
            settings={settings}
            onDataImported={loadAllData}
          />
        )}
      </main>

      {/* Ergonomic Mobile Bottom Navigation */}
      <BottomNav
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        hasActiveWorkout={Boolean(activeWorkout)}
      />
    </div>
  );
}
