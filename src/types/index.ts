export type MuscleGroup = 
  | 'Chest' 
  | 'Back' 
  | 'Shoulders' 
  | 'Biceps' 
  | 'Triceps' 
  | 'Forearms'
  | 'Arms'
  | 'Quads' 
  | 'Hamstrings' 
  | 'Glutes' 
  | 'Calves' 
  | 'Core' 
  | 'Cardio'
  | 'Full Body';

export type EquipmentType = 
  | 'Barbell' 
  | 'Dumbbell' 
  | 'Machine' 
  | 'Cable' 
  | 'Bodyweight' 
  | 'Kettlebell' 
  | 'Smith Machine'
  | 'Bands';

export type SetType = 'warmup' | 'normal' | 'drop' | 'failure';

export interface Exercise {
  id: string;
  name: string;
  category: MuscleGroup;
  secondaryMuscles?: MuscleGroup[];
  equipment: EquipmentType;
  instructions: string;
  tips: string[];
  isCustom?: boolean;
}

export interface WorkoutSet {
  id: string;
  type: SetType;
  weight: number;
  reps: number;
  rpe?: number; // 6 to 10
  completed: boolean;
  isPR?: boolean;
  notes?: string;
}

export interface WorkoutExercise {
  id: string;
  exerciseId: string;
  exerciseName: string;
  category: MuscleGroup;
  equipment: EquipmentType;
  sets: WorkoutSet[];
  notes?: string;
  restSeconds?: number;
}

export interface WorkoutSession {
  id: string;
  routineId?: string;
  routineName?: string;
  name: string;
  startTime: number;
  endTime?: number;
  durationSeconds: number;
  exercises: WorkoutExercise[];
  totalVolume: number; // in kg or lbs
  totalSets: number;
  totalReps: number;
  prCount: number;
  notes?: string;
  feeling?: 'amazing' | 'good' | 'tired' | 'struggled';
  scheduledTime?: string; // e.g. "07:00 AM" or "06:30 PM"
}

export interface RoutineExerciseConfig {
  exerciseId: string;
  defaultSets: number;
  defaultReps: number;
  defaultRestSeconds: number;
  targetRpe?: number;
}

export interface Routine {
  id: string;
  name: string;
  description: string;
  splitType: 'push_pull_legs' | 'upper_lower' | 'full_body' | 'bro_split' | 'custom';
  targetDaysPerWeek: number;
  preferredTime?: string; // between 06:00 and 23:00
  exercises: RoutineExerciseConfig[];
  isPreset?: boolean;
  color?: string;
}

// Daily Schedule (6:00 AM - 11:00 PM)
export interface ScheduleItem {
  id: string;
  time: string; // "06:00", "07:30", "18:00", etc.
  type: 'workout' | 'meal' | 'water' | 'rest';
  title: string;
  description: string;
  completed: boolean;
  routineId?: string;
  mealId?: string;
}

// Meal Planning & Nutrition
export type MealType = 'pre_workout' | 'breakfast' | 'post_workout' | 'lunch' | 'snack' | 'dinner' | 'pre_bed';

export interface FoodItem {
  id: string;
  name: string;
  portion: string;
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
}

export interface Meal {
  id: string;
  title: string;
  type: MealType;
  scheduledTime: string; // e.g. "06:30 AM", "12:30 PM", "09:00 PM"
  timeHour: number; // 6 to 23
  items: FoodItem[];
  totalCalories: number;
  totalProtein: number;
  totalCarbs: number;
  totalFats: number;
  completed: boolean;
  notes?: string;
}

export interface DailyNutritionTarget {
  calories: number;
  protein: number;
  carbs: number;
  fats: number;
  waterLiters: number;
  goal: 'muscle_gain' | 'fat_loss' | 'maintenance' | 'strength';
}

export interface BodyMeasurement {
  id: string;
  date: string;
  weight: number; // kg or lbs based on setting
  bodyFatPercent?: number;
  chest?: number;
  waist?: number;
  arms?: number;
  notes?: string;
}

export interface UserSettings {
  unit: 'kg' | 'lbs';
  defaultRestSeconds: number;
  soundEnabled: boolean;
  barWeight: number; // 20kg or 45lbs
  availablePlates: number[];
  gymOpenHour: number; // 6 (6:00 AM)
  gymCloseHour: number; // 23 (11:00 PM)
  defaultWorkoutTime: string; // "07:00 AM"
}
