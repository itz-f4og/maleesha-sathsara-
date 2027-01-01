import {
  WorkoutSession,
  Routine,
  Meal,
  DailyNutritionTarget,
  BodyMeasurement,
  UserSettings,
  ScheduleItem
} from '../types';
import { PRESET_ROUTINES } from '../data/presetRoutines';
import { INITIAL_MEAL_PLAN, DEFAULT_NUTRITION_TARGETS } from '../data/presetMealPlans';

const STORAGE_KEYS = {
  WORKOUT_HISTORY: 'apexfit_workout_history',
  ACTIVE_WORKOUT: 'apexfit_active_workout',
  ROUTINES: 'apexfit_routines',
  MEALS: 'apexfit_meals',
  NUTRITION_TARGETS: 'apexfit_nutrition_targets',
  MEASUREMENTS: 'apexfit_measurements',
  SETTINGS: 'apexfit_settings',
  DAILY_SCHEDULE: 'apexfit_daily_schedule',
  WATER_INTAKE: 'apexfit_water_intake_ml'
};

export const DEFAULT_SETTINGS: UserSettings = {
  unit: 'kg',
  defaultRestSeconds: 90,
  soundEnabled: true,
  barWeight: 20,
  availablePlates: [25, 20, 15, 10, 5, 2.5, 1.25],
  gymOpenHour: 6, // 6:00 AM
  gymCloseHour: 23, // 11:00 PM
  defaultWorkoutTime: '07:00 AM'
};

// Seed realistic workout history so charts and PRs are rich immediately
function getSeedWorkouts(): WorkoutSession[] {
  const now = Date.now();
  const dayMs = 24 * 60 * 60 * 1000;

  return [
    {
      id: 'session_1',
      name: 'Push Day (Chest, Shoulders, Triceps)',
      routineId: 'push_hypertrophy_a',
      routineName: 'Push Day',
      startTime: now - dayMs * 14,
      endTime: now - dayMs * 14 + 55 * 60 * 1000,
      durationSeconds: 3300,
      totalVolume: 5840,
      totalSets: 18,
      totalReps: 162,
      prCount: 1,
      feeling: 'good',
      scheduledTime: '07:00 AM',
      exercises: [
        {
          id: 'we1',
          exerciseId: 'barbell_bench_press',
          exerciseName: 'Barbell Bench Press',
          category: 'Chest',
          equipment: 'Barbell',
          sets: [
            { id: 's1', type: 'warmup', weight: 60, reps: 10, completed: true },
            { id: 's2', type: 'normal', weight: 80, reps: 8, completed: true, rpe: 8 },
            { id: 's3', type: 'normal', weight: 85, reps: 8, completed: true, rpe: 8 },
            { id: 's4', type: 'normal', weight: 85, reps: 7, completed: true, rpe: 8.5 }
          ]
        },
        {
          id: 'we2',
          exerciseId: 'incline_dumbbell_press',
          exerciseName: 'Incline Dumbbell Press',
          category: 'Chest',
          equipment: 'Dumbbell',
          sets: [
            { id: 's5', type: 'normal', weight: 28, reps: 10, completed: true, rpe: 8 },
            { id: 's6', type: 'normal', weight: 28, reps: 10, completed: true, rpe: 8.5 },
            { id: 's7', type: 'normal', weight: 30, reps: 8, completed: true, rpe: 9, isPR: true }
          ]
        },
        {
          id: 'we3',
          exerciseId: 'dumbbell_lateral_raise',
          exerciseName: 'Dumbbell Lateral Raise',
          category: 'Shoulders',
          equipment: 'Dumbbell',
          sets: [
            { id: 's8', type: 'normal', weight: 12, reps: 15, completed: true, rpe: 8 },
            { id: 's9', type: 'normal', weight: 12, reps: 15, completed: true, rpe: 8.5 },
            { id: 's10', type: 'normal', weight: 12, reps: 14, completed: true, rpe: 9 }
          ]
        },
        {
          id: 'we4',
          exerciseId: 'tricep_rope_pushdown',
          exerciseName: 'Tricep Rope Pushdown',
          category: 'Triceps',
          equipment: 'Cable',
          sets: [
            { id: 's11', type: 'normal', weight: 27.5, reps: 12, completed: true, rpe: 8 },
            { id: 's12', type: 'normal', weight: 30, reps: 12, completed: true, rpe: 9 },
            { id: 's13', type: 'drop', weight: 22.5, reps: 15, completed: true, rpe: 9.5 }
          ]
        }
      ]
    },
    {
      id: 'session_2',
      name: 'Pull Day (Back & Biceps)',
      routineId: 'pull_hypertrophy_b',
      routineName: 'Pull Day',
      startTime: now - dayMs * 12,
      endTime: now - dayMs * 12 + 62 * 60 * 1000,
      durationSeconds: 3720,
      totalVolume: 7420,
      totalSets: 19,
      totalReps: 150,
      prCount: 2,
      feeling: 'amazing',
      scheduledTime: '06:30 PM',
      exercises: [
        {
          id: 'we5',
          exerciseId: 'barbell_deadlift',
          exerciseName: 'Conventional Barbell Deadlift',
          category: 'Back',
          equipment: 'Barbell',
          sets: [
            { id: 's14', type: 'warmup', weight: 90, reps: 8, completed: true },
            { id: 's15', type: 'normal', weight: 130, reps: 5, completed: true, rpe: 8 },
            { id: 's16', type: 'normal', weight: 140, reps: 5, completed: true, rpe: 8.5 },
            { id: 's17', type: 'normal', weight: 145, reps: 4, completed: true, rpe: 9, isPR: true }
          ]
        },
        {
          id: 'we6',
          exerciseId: 'barbell_bent_over_row',
          exerciseName: 'Barbell Bent Over Row',
          category: 'Back',
          equipment: 'Barbell',
          sets: [
            { id: 's18', type: 'normal', weight: 70, reps: 8, completed: true, rpe: 8 },
            { id: 's19', type: 'normal', weight: 75, reps: 8, completed: true, rpe: 8.5 },
            { id: 's20', type: 'normal', weight: 75, reps: 8, completed: true, rpe: 9 }
          ]
        },
        {
          id: 'we7',
          exerciseId: 'barbell_bicep_curl',
          exerciseName: 'Barbell Bicep Curl',
          category: 'Biceps',
          equipment: 'Barbell',
          sets: [
            { id: 's21', type: 'normal', weight: 32.5, reps: 10, completed: true, rpe: 8 },
            { id: 's22', type: 'normal', weight: 35, reps: 9, completed: true, rpe: 9, isPR: true }
          ]
        }
      ]
    },
    {
      id: 'session_3',
      name: 'Leg Day (Quads & Hamstrings)',
      routineId: 'legs_quads_focus_c',
      routineName: 'Leg Day',
      startTime: now - dayMs * 10,
      endTime: now - dayMs * 10 + 68 * 60 * 1000,
      durationSeconds: 4080,
      totalVolume: 8900,
      totalSets: 20,
      totalReps: 180,
      prCount: 1,
      feeling: 'good',
      scheduledTime: '08:00 AM',
      exercises: [
        {
          id: 'we8',
          exerciseId: 'barbell_back_squat',
          exerciseName: 'Barbell Back Squat',
          category: 'Quads',
          equipment: 'Barbell',
          sets: [
            { id: 's23', type: 'warmup', weight: 70, reps: 8, completed: true },
            { id: 's24', type: 'normal', weight: 110, reps: 6, completed: true, rpe: 8 },
            { id: 's25', type: 'normal', weight: 115, reps: 6, completed: true, rpe: 8.5 },
            { id: 's26', type: 'normal', weight: 120, reps: 5, completed: true, rpe: 9, isPR: true }
          ]
        },
        {
          id: 'we9',
          exerciseId: 'romanian_deadlift',
          exerciseName: 'Romanian Deadlift (RDL)',
          category: 'Hamstrings',
          equipment: 'Barbell',
          sets: [
            { id: 's27', type: 'normal', weight: 85, reps: 8, completed: true, rpe: 8 },
            { id: 's28', type: 'normal', weight: 90, reps: 8, completed: true, rpe: 8.5 }
          ]
        }
      ]
    },
    {
      id: 'session_4',
      name: 'Push Day (Chest & Shoulders Focus)',
      routineId: 'push_hypertrophy_a',
      routineName: 'Push Day',
      startTime: now - dayMs * 7,
      endTime: now - dayMs * 7 + 58 * 60 * 1000,
      durationSeconds: 3480,
      totalVolume: 6420,
      totalSets: 19,
      totalReps: 165,
      prCount: 2,
      feeling: 'amazing',
      scheduledTime: '07:00 AM',
      exercises: [
        {
          id: 'we10',
          exerciseId: 'barbell_bench_press',
          exerciseName: 'Barbell Bench Press',
          category: 'Chest',
          equipment: 'Barbell',
          sets: [
            { id: 's29', type: 'warmup', weight: 60, reps: 10, completed: true },
            { id: 's30', type: 'normal', weight: 85, reps: 8, completed: true, rpe: 8 },
            { id: 's31', type: 'normal', weight: 90, reps: 7, completed: true, rpe: 8.5, isPR: true },
            { id: 's32', type: 'normal', weight: 90, reps: 6, completed: true, rpe: 9 }
          ]
        },
        {
          id: 'we11',
          exerciseId: 'incline_dumbbell_press',
          exerciseName: 'Incline Dumbbell Press',
          category: 'Chest',
          equipment: 'Dumbbell',
          sets: [
            { id: 's33', type: 'normal', weight: 30, reps: 10, completed: true, rpe: 8 },
            { id: 's34', type: 'normal', weight: 32, reps: 8, completed: true, rpe: 9, isPR: true }
          ]
        }
      ]
    },
    {
      id: 'session_5',
      name: 'Pull Day (Heavy Deadlifts & Rows)',
      routineId: 'pull_hypertrophy_b',
      routineName: 'Pull Day',
      startTime: now - dayMs * 4,
      endTime: now - dayMs * 4 + 60 * 60 * 1000,
      durationSeconds: 3600,
      totalVolume: 7850,
      totalSets: 18,
      totalReps: 145,
      prCount: 1,
      feeling: 'good',
      scheduledTime: '06:30 PM',
      exercises: [
        {
          id: 'we12',
          exerciseId: 'barbell_deadlift',
          exerciseName: 'Conventional Barbell Deadlift',
          category: 'Back',
          equipment: 'Barbell',
          sets: [
            { id: 's35', type: 'warmup', weight: 100, reps: 6, completed: true },
            { id: 's36', type: 'normal', weight: 140, reps: 5, completed: true, rpe: 8 },
            { id: 's37', type: 'normal', weight: 150, reps: 5, completed: true, rpe: 9, isPR: true }
          ]
        }
      ]
    },
    {
      id: 'session_6',
      name: 'Leg Day (Deep Squats & Glutes)',
      routineId: 'legs_quads_focus_c',
      routineName: 'Leg Day',
      startTime: now - dayMs * 1,
      endTime: now - dayMs * 1 + 65 * 60 * 1000,
      durationSeconds: 3900,
      totalVolume: 9400,
      totalSets: 20,
      totalReps: 175,
      prCount: 2,
      feeling: 'amazing',
      scheduledTime: '08:00 AM',
      exercises: [
        {
          id: 'we13',
          exerciseId: 'barbell_back_squat',
          exerciseName: 'Barbell Back Squat',
          category: 'Quads',
          equipment: 'Barbell',
          sets: [
            { id: 's38', type: 'warmup', weight: 80, reps: 8, completed: true },
            { id: 's39', type: 'normal', weight: 120, reps: 6, completed: true, rpe: 8 },
            { id: 's40', type: 'normal', weight: 125, reps: 6, completed: true, rpe: 8.5, isPR: true },
            { id: 's41', type: 'normal', weight: 125, reps: 5, completed: true, rpe: 9 }
          ]
        }
      ]
    }
  ];
}

function getSeedMeasurements(): BodyMeasurement[] {
  const now = new Date();
  return [
    { id: 'm1', date: new Date(now.getTime() - 21 * 86400000).toISOString().split('T')[0], weight: 78.4, bodyFatPercent: 15.2, chest: 104, waist: 82, arms: 37.5 },
    { id: 'm2', date: new Date(now.getTime() - 14 * 86400000).toISOString().split('T')[0], weight: 78.8, bodyFatPercent: 15.0, chest: 104.5, waist: 81.8, arms: 37.8 },
    { id: 'm3', date: new Date(now.getTime() - 7 * 86400000).toISOString().split('T')[0], weight: 79.2, bodyFatPercent: 14.8, chest: 105.2, waist: 81.5, arms: 38.2 },
    { id: 'm4', date: new Date().toISOString().split('T')[0], weight: 79.6, bodyFatPercent: 14.7, chest: 105.8, waist: 81.2, arms: 38.5, notes: 'Peak morning weigh-in, feeling energetic!' }
  ];
}

function getSeedSchedule(): ScheduleItem[] {
  return [
    {
      id: 'sch_1',
      time: '06:00 AM',
      type: 'water',
      title: 'Hydration & Wakeup',
      description: '500ml cold water + electrolytes before gym opens at 6:00 AM',
      completed: true
    },
    {
      id: 'sch_2',
      time: '06:30 AM',
      type: 'meal',
      title: 'Pre-Workout Meal',
      description: 'Instant Rolled Oats + Whey Protein + Banana',
      completed: true,
      mealId: 'meal_pre_workout_630'
    },
    {
      id: 'sch_3',
      time: '07:00 AM',
      type: 'workout',
      title: 'Morning Gym Session: Push Day',
      description: 'Bench press, dumbbell incline, lateral raises, triceps',
      completed: false,
      routineId: 'push_hypertrophy_a'
    },
    {
      id: 'sch_4',
      time: '09:00 AM',
      type: 'meal',
      title: 'Post-Workout Fuel',
      description: 'Eggs, sourdough toast, Greek yogurt',
      completed: false,
      mealId: 'meal_post_workout_900'
    },
    {
      id: 'sch_5',
      time: '01:00 PM',
      type: 'meal',
      title: 'High-Protein Lunch',
      description: 'Grilled chicken breast with jasmine rice & broccoli',
      completed: false,
      mealId: 'meal_lunch_1300'
    },
    {
      id: 'sch_6',
      time: '04:30 PM',
      type: 'meal',
      title: 'Afternoon Energy Snack',
      description: 'Apple with almond butter + protein shake',
      completed: false,
      mealId: 'meal_afternoon_snack_1630'
    },
    {
      id: 'sch_7',
      time: '07:30 PM',
      type: 'meal',
      title: 'Recovery Dinner',
      description: 'Atlantic salmon, sweet potato, charred asparagus',
      completed: false,
      mealId: 'meal_dinner_1930'
    },
    {
      id: 'sch_8',
      time: '10:15 PM',
      type: 'meal',
      title: 'Night Protein (Casein)',
      description: 'Cottage cheese / casein with crushed walnuts before 11:00 PM',
      completed: false,
      mealId: 'meal_pre_bed_2215'
    },
    {
      id: 'sch_9',
      time: '11:00 PM',
      type: 'rest',
      title: 'Gym Closes & Night Rest',
      description: 'Target 7.5 - 8.5 hours quality sleep for muscle recovery',
      completed: false
    }
  ];
}

// STORAGE GETTERS & SETTERS
export const StorageManager = {
  getWorkoutHistory(): WorkoutSession[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.WORKOUT_HISTORY);
      if (data) return JSON.parse(data);
      const seed = getSeedWorkouts();
      this.saveWorkoutHistory(seed);
      return seed;
    } catch {
      return getSeedWorkouts();
    }
  },

  saveWorkoutHistory(sessions: WorkoutSession[]) {
    try {
      localStorage.setItem(STORAGE_KEYS.WORKOUT_HISTORY, JSON.stringify(sessions));
    } catch (e) {
      console.error('Failed to save workout history', e);
    }
  },

  addWorkoutSession(session: WorkoutSession) {
    const list = this.getWorkoutHistory();
    const updated = [session, ...list];
    this.saveWorkoutHistory(updated);
    return updated;
  },

  getActiveWorkout(): WorkoutSession | null {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.ACTIVE_WORKOUT);
      return data ? JSON.parse(data) : null;
    } catch {
      return null;
    }
  },

  saveActiveWorkout(session: WorkoutSession | null) {
    try {
      if (!session) {
        localStorage.removeItem(STORAGE_KEYS.ACTIVE_WORKOUT);
      } else {
        localStorage.setItem(STORAGE_KEYS.ACTIVE_WORKOUT, JSON.stringify(session));
      }
    } catch (e) {
      console.error('Failed to save active workout', e);
    }
  },

  getRoutines(): Routine[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.ROUTINES);
      if (data) return JSON.parse(data);
      this.saveRoutines(PRESET_ROUTINES);
      return PRESET_ROUTINES;
    } catch {
      return PRESET_ROUTINES;
    }
  },

  saveRoutines(routines: Routine[]) {
    try {
      localStorage.setItem(STORAGE_KEYS.ROUTINES, JSON.stringify(routines));
    } catch (e) {
      console.error('Failed to save routines', e);
    }
  },

  getMeals(): Meal[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.MEALS);
      if (data) return JSON.parse(data);
      this.saveMeals(INITIAL_MEAL_PLAN);
      return INITIAL_MEAL_PLAN;
    } catch {
      return INITIAL_MEAL_PLAN;
    }
  },

  saveMeals(meals: Meal[]) {
    try {
      localStorage.setItem(STORAGE_KEYS.MEALS, JSON.stringify(meals));
    } catch (e) {
      console.error('Failed to save meals', e);
    }
  },

  getNutritionTargets(): DailyNutritionTarget {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.NUTRITION_TARGETS);
      if (data) return JSON.parse(data);
      const def = DEFAULT_NUTRITION_TARGETS.muscle_gain;
      this.saveNutritionTargets(def);
      return def;
    } catch {
      return DEFAULT_NUTRITION_TARGETS.muscle_gain;
    }
  },

  saveNutritionTargets(target: DailyNutritionTarget) {
    try {
      localStorage.setItem(STORAGE_KEYS.NUTRITION_TARGETS, JSON.stringify(target));
    } catch (e) {
      console.error('Failed to save targets', e);
    }
  },

  getMeasurements(): BodyMeasurement[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.MEASUREMENTS);
      if (data) return JSON.parse(data);
      const seed = getSeedMeasurements();
      this.saveMeasurements(seed);
      return seed;
    } catch {
      return getSeedMeasurements();
    }
  },

  saveMeasurements(items: BodyMeasurement[]) {
    try {
      localStorage.setItem(STORAGE_KEYS.MEASUREMENTS, JSON.stringify(items));
    } catch (e) {
      console.error('Failed to save measurements', e);
    }
  },

  getDailySchedule(): ScheduleItem[] {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.DAILY_SCHEDULE);
      if (data) return JSON.parse(data);
      const seed = getSeedSchedule();
      this.saveDailySchedule(seed);
      return seed;
    } catch {
      return getSeedSchedule();
    }
  },

  saveDailySchedule(items: ScheduleItem[]) {
    try {
      localStorage.setItem(STORAGE_KEYS.DAILY_SCHEDULE, JSON.stringify(items));
    } catch (e) {
      console.error('Failed to save schedule', e);
    }
  },

  getWaterIntake(): number {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.WATER_INTAKE);
      return data ? parseInt(data, 10) : 1750; // 1.75L default logged so far
    } catch {
      return 1750;
    }
  },

  saveWaterIntake(ml: number) {
    try {
      localStorage.setItem(STORAGE_KEYS.WATER_INTAKE, ml.toString());
    } catch (e) {
      console.error('Failed to save water intake', e);
    }
  },

  getSettings(): UserSettings {
    try {
      const data = localStorage.getItem(STORAGE_KEYS.SETTINGS);
      if (data) return { ...DEFAULT_SETTINGS, ...JSON.parse(data) };
      return DEFAULT_SETTINGS;
    } catch {
      return DEFAULT_SETTINGS;
    }
  },

  saveSettings(settings: UserSettings) {
    try {
      localStorage.setItem(STORAGE_KEYS.SETTINGS, JSON.stringify(settings));
    } catch (e) {
      console.error('Failed to save settings', e);
    }
  },

  exportAllData(): string {
    const backup = {
      workoutHistory: this.getWorkoutHistory(),
      routines: this.getRoutines(),
      meals: this.getMeals(),
      nutritionTargets: this.getNutritionTargets(),
      measurements: this.getMeasurements(),
      schedule: this.getDailySchedule(),
      settings: this.getSettings(),
      waterIntake: this.getWaterIntake(),
      exportedAt: new Date().toISOString()
    };
    return JSON.stringify(backup, null, 2);
  },

  importData(jsonString: string): boolean {
    try {
      const parsed = JSON.parse(jsonString);
      if (parsed.workoutHistory) this.saveWorkoutHistory(parsed.workoutHistory);
      if (parsed.routines) this.saveRoutines(parsed.routines);
      if (parsed.meals) this.saveMeals(parsed.meals);
      if (parsed.nutritionTargets) this.saveNutritionTargets(parsed.nutritionTargets);
      if (parsed.measurements) this.saveMeasurements(parsed.measurements);
      if (parsed.schedule) this.saveDailySchedule(parsed.schedule);
      if (parsed.settings) this.saveSettings(parsed.settings);
      if (parsed.waterIntake) this.saveWaterIntake(parsed.waterIntake);
      return true;
    } catch {
      return false;
    }
  }
};
