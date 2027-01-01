export interface PlateBreakdown {
  plateWeight: number;
  countEachSide: number;
  totalWeightFromPlates: number;
  color: string;
}

export function calculateEstimated1RM(weight: number, reps: number): number {
  if (reps <= 0 || weight <= 0) return 0;
  if (reps === 1) return weight;
  // Epley formula: w * (1 + r / 30)
  const epley = weight * (1 + reps / 30);
  return Math.round(epley * 10) / 10;
}

export function calculateVolume(sets: { weight: number; reps: number; completed: boolean }[]): number {
  return sets
    .filter((s) => s.completed && s.weight > 0 && s.reps > 0)
    .reduce((acc, s) => acc + s.weight * s.reps, 0);
}

export function formatWeight(val: number, unit: 'kg' | 'lbs'): string {
  return `${val.toLocaleString()} ${unit}`;
}

export function kgToLbs(kg: number): number {
  return Math.round(kg * 2.20462 * 10) / 10;
}

export function lbsToKg(lbs: number): number {
  return Math.round((lbs / 2.20462) * 10) / 10;
}

export function calculateBarbellPlates(
  targetWeight: number,
  barWeight: number = 20,
  unit: 'kg' | 'lbs' = 'kg'
): {
  plates: PlateBreakdown[];
  remainder: number;
  exactMatch: boolean;
  eachSideWeight: number;
} {
  const availablePlatesKg = [
    { weight: 25, color: '#ef4444' }, // Red
    { weight: 20, color: '#3b82f6' }, // Blue
    { weight: 15, color: '#eab308' }, // Yellow
    { weight: 10, color: '#22c55e' }, // Green
    { weight: 5, color: '#f97316' },  // Orange
    { weight: 2.5, color: '#a855f7' }, // Purple
    { weight: 1.25, color: '#94a3b8' } // Silver/Slate
  ];

  const availablePlatesLbs = [
    { weight: 45, color: '#3b82f6' }, // Blue
    { weight: 35, color: '#eab308' }, // Yellow
    { weight: 25, color: '#22c55e' }, // Green
    { weight: 10, color: '#f97316' }, // Orange
    { weight: 5, color: '#a855f7' },  // Purple
    { weight: 2.5, color: '#94a3b8' } // Silver
  ];

  const plateDefinitions = unit === 'kg' ? availablePlatesKg : availablePlatesLbs;

  if (targetWeight <= barWeight) {
    return {
      plates: [],
      remainder: 0,
      exactMatch: targetWeight === barWeight,
      eachSideWeight: 0
    };
  }

  const weightNeeded = targetWeight - barWeight;
  let remainingPerSide = weightNeeded / 2;
  const eachSideWeight = remainingPerSide;

  const resultPlates: PlateBreakdown[] = [];

  for (const plate of plateDefinitions) {
    if (remainingPerSide >= plate.weight) {
      const count = Math.floor(remainingPerSide / plate.weight);
      if (count > 0) {
        resultPlates.push({
          plateWeight: plate.weight,
          countEachSide: count,
          totalWeightFromPlates: count * plate.weight * 2,
          color: plate.color
        });
        remainingPerSide -= count * plate.weight;
        remainingPerSide = Math.round(remainingPerSide * 100) / 100;
      }
    }
  }

  return {
    plates: resultPlates,
    remainder: Math.round(remainingPerSide * 2 * 10) / 10,
    exactMatch: remainingPerSide < 0.1,
    eachSideWeight
  };
}

export function calculateMacros(
  weightKg: number,
  heightCm: number,
  age: number,
  gender: 'male' | 'female',
  activityMultiplier: number = 1.55, // moderate lifting 3-5 days
  goal: 'muscle_gain' | 'fat_loss' | 'maintenance' | 'strength' = 'muscle_gain'
) {
  // Mifflin-St Jeor Formula
  const bmr =
    gender === 'male'
      ? 10 * weightKg + 6.25 * heightCm - 5 * age + 5
      : 10 * weightKg + 6.25 * heightCm - 5 * age - 161;

  const tdee = Math.round(bmr * activityMultiplier);

  let targetCalories = tdee;
  let proteinPerKg = 2.0;

  if (goal === 'muscle_gain') {
    targetCalories = Math.round(tdee * 1.15); // +15% surplus
    proteinPerKg = 2.2;
  } else if (goal === 'fat_loss') {
    targetCalories = Math.round(tdee * 0.8); // -20% deficit
    proteinPerKg = 2.4;
  } else if (goal === 'strength') {
    targetCalories = Math.round(tdee * 1.1);
    proteinPerKg = 2.2;
  }

  const proteinGrams = Math.round(weightKg * proteinPerKg);
  const proteinCals = proteinGrams * 4;

  // Fats ~ 25% of calories
  const fatCals = targetCalories * 0.25;
  const fatGrams = Math.round(fatCals / 9);

  // Remaining calories to carbs
  const carbCals = Math.max(0, targetCalories - proteinCals - fatCals);
  const carbGrams = Math.round(carbCals / 4);

  return {
    calories: targetCalories,
    protein: proteinGrams,
    carbs: carbGrams,
    fats: fatGrams,
    waterLiters: Math.round((weightKg * 0.045) * 10) / 10
  };
}
