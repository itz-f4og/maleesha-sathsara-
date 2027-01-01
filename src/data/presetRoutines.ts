import { Routine } from '../types';

export const PRESET_ROUTINES: Routine[] = [
  {
    id: 'push_hypertrophy_a',
    name: 'Push Day (Chest, Shoulders, Triceps)',
    description: 'High-intensity compound push session engineered for pectoral thickness, shoulder width, and triceps lockout strength.',
    splitType: 'push_pull_legs',
    targetDaysPerWeek: 5,
    preferredTime: '07:00 AM',
    isPreset: true,
    color: '#84cc16', // lime
    exercises: [
      { exerciseId: 'barbell_bench_press', defaultSets: 4, defaultReps: 8, defaultRestSeconds: 90, targetRpe: 8 },
      { exerciseId: 'incline_dumbbell_press', defaultSets: 3, defaultReps: 10, defaultRestSeconds: 75, targetRpe: 8 },
      { exerciseId: 'seated_dumbbell_shoulder_press', defaultSets: 3, defaultReps: 10, defaultRestSeconds: 60, targetRpe: 8 },
      { exerciseId: 'dumbbell_lateral_raise', defaultSets: 4, defaultReps: 15, defaultRestSeconds: 45, targetRpe: 9 },
      { exerciseId: 'tricep_rope_pushdown', defaultSets: 3, defaultReps: 12, defaultRestSeconds: 60, targetRpe: 9 },
      { exerciseId: 'chest_dips', defaultSets: 3, defaultReps: 10, defaultRestSeconds: 60, targetRpe: 8 }
    ]
  },
  {
    id: 'pull_hypertrophy_b',
    name: 'Pull Day (Back, Rear Delts, Biceps)',
    description: 'Heavy back recruitment with deadlifts, rows, lat pulldowns, and focused biceps isolation.',
    splitType: 'push_pull_legs',
    targetDaysPerWeek: 5,
    preferredTime: '06:30 PM',
    isPreset: true,
    color: '#06b6d4', // cyan
    exercises: [
      { exerciseId: 'barbell_deadlift', defaultSets: 4, defaultReps: 5, defaultRestSeconds: 120, targetRpe: 8 },
      { exerciseId: 'barbell_bent_over_row', defaultSets: 4, defaultReps: 8, defaultRestSeconds: 90, targetRpe: 8 },
      { exerciseId: 'lat_pulldown', defaultSets: 3, defaultReps: 10, defaultRestSeconds: 60, targetRpe: 8 },
      { exerciseId: 'cable_face_pull', defaultSets: 3, defaultReps: 15, defaultRestSeconds: 45, targetRpe: 8 },
      { exerciseId: 'barbell_bicep_curl', defaultSets: 3, defaultReps: 10, defaultRestSeconds: 60, targetRpe: 9 },
      { exerciseId: 'dumbbell_hammer_curl', defaultSets: 3, defaultReps: 12, defaultRestSeconds: 45, targetRpe: 9 }
    ]
  },
  {
    id: 'legs_quads_focus_c',
    name: 'Leg Day (Quads, Hamstrings & Calves)',
    description: 'Foundational lower body hypertrophy session centering on deep back squats and Romanian deadlifts.',
    splitType: 'push_pull_legs',
    targetDaysPerWeek: 5,
    preferredTime: '08:00 AM',
    isPreset: true,
    color: '#eab308', // amber
    exercises: [
      { exerciseId: 'barbell_back_squat', defaultSets: 4, defaultReps: 6, defaultRestSeconds: 120, targetRpe: 8.5 },
      { exerciseId: 'romanian_deadlift', defaultSets: 3, defaultReps: 8, defaultRestSeconds: 90, targetRpe: 8 },
      { exerciseId: 'leg_press', defaultSets: 3, defaultReps: 12, defaultRestSeconds: 75, targetRpe: 8.5 },
      { exerciseId: 'seated_leg_curl', defaultSets: 3, defaultReps: 12, defaultRestSeconds: 60, targetRpe: 9 },
      { exerciseId: 'standing_calf_raise', defaultSets: 4, defaultReps: 15, defaultRestSeconds: 45, targetRpe: 9 }
    ]
  },
  {
    id: 'upper_body_power',
    name: 'Upper Body Power Split',
    description: 'Balanced upper body development designed for 4-day Upper/Lower splits, combining chest and back antagonist supersets.',
    splitType: 'upper_lower',
    targetDaysPerWeek: 4,
    preferredTime: '05:30 PM',
    isPreset: true,
    color: '#ec4899', // pink
    exercises: [
      { exerciseId: 'barbell_bench_press', defaultSets: 4, defaultReps: 6, defaultRestSeconds: 90, targetRpe: 8.5 },
      { exerciseId: 'pull_ups', defaultSets: 4, defaultReps: 8, defaultRestSeconds: 90, targetRpe: 8.5 },
      { exerciseId: 'overhead_barbell_press', defaultSets: 3, defaultReps: 8, defaultRestSeconds: 75, targetRpe: 8 },
      { exerciseId: 'seated_cable_row', defaultSets: 3, defaultReps: 10, defaultRestSeconds: 60, targetRpe: 8 },
      { exerciseId: 'skull_crushers', defaultSets: 3, defaultReps: 10, defaultRestSeconds: 60, targetRpe: 8.5 },
      { exerciseId: 'incline_dumbbell_curl', defaultSets: 3, defaultReps: 12, defaultRestSeconds: 60, targetRpe: 8.5 }
    ]
  },
  {
    id: 'lower_body_hypertrophy',
    name: 'Lower Body & Core Builder',
    description: 'Quad building, hamstring lengthening, glute power, and deep abdominal bracing.',
    splitType: 'upper_lower',
    targetDaysPerWeek: 4,
    preferredTime: '07:30 AM',
    isPreset: true,
    color: '#a855f7', // purple
    exercises: [
      { exerciseId: 'barbell_back_squat', defaultSets: 4, defaultReps: 8, defaultRestSeconds: 90, targetRpe: 8 },
      { exerciseId: 'barbell_hip_thrust', defaultSets: 3, defaultReps: 10, defaultRestSeconds: 90, targetRpe: 8.5 },
      { exerciseId: 'bulgarian_split_squat', defaultSets: 3, defaultReps: 10, defaultRestSeconds: 60, targetRpe: 9 },
      { exerciseId: 'hanging_leg_raise', defaultSets: 3, defaultReps: 15, defaultRestSeconds: 45, targetRpe: 8.5 },
      { exerciseId: 'ab_wheel_rollout', defaultSets: 3, defaultReps: 12, defaultRestSeconds: 45, targetRpe: 9 }
    ]
  },
  {
    id: 'strength_foundation_5x5',
    name: '5×5 Pure Strength Protocol',
    description: 'Old-school heavy barbell linear progression program focusing on three foundational multi-joint lifts.',
    splitType: 'full_body',
    targetDaysPerWeek: 3,
    preferredTime: '06:00 AM',
    isPreset: true,
    color: '#f97316', // orange
    exercises: [
      { exerciseId: 'barbell_back_squat', defaultSets: 5, defaultReps: 5, defaultRestSeconds: 120, targetRpe: 8.5 },
      { exerciseId: 'barbell_bench_press', defaultSets: 5, defaultReps: 5, defaultRestSeconds: 120, targetRpe: 8.5 },
      { exerciseId: 'barbell_bent_over_row', defaultSets: 5, defaultReps: 5, defaultRestSeconds: 90, targetRpe: 8.5 }
    ]
  }
];
