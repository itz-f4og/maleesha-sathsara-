import { Meal, DailyNutritionTarget } from '../types';

export const DEFAULT_NUTRITION_TARGETS: Record<string, DailyNutritionTarget> = {
  muscle_gain: {
    calories: 2850,
    protein: 190,
    carbs: 340,
    fats: 75,
    waterLiters: 3.8,
    goal: 'muscle_gain'
  },
  fat_loss: {
    calories: 2100,
    protein: 185,
    carbs: 180,
    fats: 60,
    waterLiters: 4.0,
    goal: 'fat_loss'
  },
  maintenance: {
    calories: 2450,
    protein: 165,
    carbs: 260,
    fats: 70,
    waterLiters: 3.5,
    goal: 'maintenance'
  },
  strength: {
    calories: 3050,
    protein: 200,
    carbs: 380,
    fats: 80,
    waterLiters: 4.0,
    goal: 'strength'
  }
};

export const INITIAL_MEAL_PLAN: Meal[] = [
  {
    id: 'meal_pre_workout_630',
    title: 'Pre-Workout Energy Kickstart',
    type: 'pre_workout',
    scheduledTime: '06:30 AM',
    timeHour: 6.5,
    completed: true,
    totalCalories: 360,
    totalProtein: 28,
    totalCarbs: 52,
    totalFats: 4,
    notes: 'Fast-digesting carbs and clean whey 30-45 mins before morning lifting.',
    items: [
      { id: 'f1', name: 'Instant Rolled Oats', portion: '50g', calories: 190, protein: 6, carbs: 34, fats: 3 },
      { id: 'f2', name: 'Whey Protein Isolate (Vanilla)', portion: '1 Scoop (30g)', calories: 120, protein: 25, carbs: 2, fats: 1 },
      { id: 'f3', name: 'Medium Banana', portion: '1 piece', calories: 105, protein: 1, carbs: 27, fats: 0 }
    ]
  },
  {
    id: 'meal_post_workout_900',
    title: 'Post-Workout Anabolic Breakfast',
    type: 'breakfast',
    scheduledTime: '09:00 AM',
    timeHour: 9,
    completed: true,
    totalCalories: 580,
    totalProtein: 42,
    totalCarbs: 64,
    totalFats: 16,
    notes: 'Replenish glycogen stores and stimulate muscle protein synthesis.',
    items: [
      { id: 'f4', name: 'Whole Eggs + Egg Whites', portion: '3 whole + 2 whites', calories: 280, protein: 28, carbs: 2, fats: 15 },
      { id: 'f5', name: 'Artisan Sourdough Toast', portion: '2 slices (80g)', calories: 190, protein: 7, carbs: 38, fats: 1 },
      { id: 'f6', name: 'Non-Fat Greek Yogurt with Berries', portion: '150g', calories: 110, protein: 15, carbs: 12, fats: 0 }
    ]
  },
  {
    id: 'meal_lunch_1300',
    title: 'High-Protein Performance Lunch',
    type: 'lunch',
    scheduledTime: '01:00 PM',
    timeHour: 13,
    completed: false,
    totalCalories: 690,
    totalProtein: 52,
    totalCarbs: 78,
    totalFats: 18,
    notes: 'Lean poultry with complex carbohydrates and micronutrient-dense greens.',
    items: [
      { id: 'f7', name: 'Grilled Herb Chicken Breast', portion: '200g cooked', calories: 330, protein: 48, carbs: 0, fats: 7 },
      { id: 'f8', name: 'Steamed Jasmine Rice', portion: '200g cooked', calories: 260, protein: 5, carbs: 56, fats: 0.5 },
      { id: 'f9', name: 'Steamed Broccoli with Extra Virgin Olive Oil', portion: '150g + 1 tsp oil', calories: 100, protein: 4, carbs: 8, fats: 5 }
    ]
  },
  {
    id: 'meal_afternoon_snack_1630',
    title: 'Afternoon Power Snack',
    type: 'snack',
    scheduledTime: '04:30 PM',
    timeHour: 16.5,
    completed: false,
    totalCalories: 380,
    totalProtein: 26,
    totalCarbs: 45,
    totalFats: 11,
    notes: 'Sustained energy bridge for evening schedule.',
    items: [
      { id: 'f10', name: 'Crisp Honeycrisp Apple', portion: '1 large', calories: 110, protein: 0.5, carbs: 28, fats: 0 },
      { id: 'f11', name: 'Natural Roasted Almond Butter', portion: '1 tbsp (16g)', calories: 100, protein: 4, carbs: 3, fats: 9 },
      { id: 'f12', name: 'Protein Shake or Bar', portion: '1 serving', calories: 170, protein: 21, carbs: 14, fats: 2 }
    ]
  },
  {
    id: 'meal_dinner_1930',
    title: 'Recovery Dinner',
    type: 'dinner',
    scheduledTime: '07:30 PM',
    timeHour: 19.5,
    completed: false,
    totalCalories: 620,
    totalProtein: 46,
    totalCarbs: 60,
    totalFats: 20,
    notes: 'Omega-3 fatty acids and slow-digesting complex carbs for overnight tissue repair.',
    items: [
      { id: 'f13', name: 'Pan-Seared Atlantic Salmon', portion: '180g fillet', calories: 350, protein: 38, carbs: 0, fats: 18 },
      { id: 'f14', name: 'Baked Sweet Potato with Cinnamon', portion: '220g', calories: 190, protein: 3, carbs: 44, fats: 0.5 },
      { id: 'f15', name: 'Charred Asparagus Spears', portion: '120g', calories: 45, protein: 3, carbs: 6, fats: 1 }
    ]
  },
  {
    id: 'meal_pre_bed_2215',
    title: 'Pre-Bed Night Protein (Before 11:00 PM)',
    type: 'pre_bed',
    scheduledTime: '10:15 PM',
    timeHour: 22.25,
    completed: false,
    totalCalories: 220,
    totalProtein: 28,
    totalCarbs: 8,
    totalFats: 7,
    notes: 'Slow-digesting micellar casein or low-fat cottage cheese to minimize nighttime catabolism.',
    items: [
      { id: 'f16', name: 'Low-Fat Cottage Cheese or Micellar Casein', portion: '200g', calories: 160, protein: 26, carbs: 6, fats: 3 },
      { id: 'f17', name: 'Raw Crushed Walnuts', portion: '10g', calories: 65, protein: 2, carbs: 1, fats: 6 }
    ]
  }
];
