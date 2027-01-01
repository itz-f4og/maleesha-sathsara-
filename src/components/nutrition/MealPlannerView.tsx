import React, { useState } from 'react';
import {
  Utensils,
  Plus,
  CheckCircle2,
  Circle,
  Droplets,
  Calculator,
  Flame,
  Clock,
  Trash2,
  ChevronDown,
  ChevronUp,
  Apple,
  Dumbbell
} from 'lucide-react';
import { Meal, FoodItem, DailyNutritionTarget, UserSettings } from '../../types';
import { DEFAULT_NUTRITION_TARGETS } from '../../data/presetMealPlans';
import { calculateMacros } from '../../utils/fitnessMath';

interface MealPlannerViewProps {
  meals: Meal[];
  onUpdateMeals: (meals: Meal[]) => void;
  nutritionTarget: DailyNutritionTarget;
  onUpdateTarget: (target: DailyNutritionTarget) => void;
  waterMl: number;
  onUpdateWater: (ml: number) => void;
  settings: UserSettings;
}

export const MealPlannerView: React.FC<MealPlannerViewProps> = ({
  meals,
  onUpdateMeals,
  nutritionTarget,
  onUpdateTarget,
  waterMl,
  onUpdateWater,
  settings
}) => {
  const [showAddFoodModal, setShowAddFoodModal] = useState<string | null>(null); // mealId or null
  const [showAddMealModal, setShowAddMealModal] = useState(false);
  const [showMacroCalcModal, setShowMacroCalcModal] = useState(false);

  // New food item form
  const [foodName, setFoodName] = useState('');
  const [foodPortion, setFoodPortion] = useState('1 serving');
  const [foodCalories, setFoodCalories] = useState<number>(200);
  const [foodProtein, setFoodProtein] = useState<number>(20);
  const [foodCarbs, setFoodCarbs] = useState<number>(15);
  const [foodFats, setFoodFats] = useState<number>(5);

  // New meal form
  const [mealTitle, setMealTitle] = useState('');
  const [mealTime, setMealTime] = useState('06:30 AM');
  const [mealType, setMealType] = useState<Meal['type']>('snack');
  const [mealNotes, setMealNotes] = useState('');

  // Macro calculator form state
  const [calcWeight, setCalcWeight] = useState<number>(75);
  const [calcHeight, setCalcHeight] = useState<number>(178);
  const [calcAge, setCalcAge] = useState<number>(26);
  const [calcGender, setCalcGender] = useState<'male' | 'female'>('male');
  const [calcGoal, setCalcGoal] = useState<'muscle_gain' | 'fat_loss' | 'maintenance' | 'strength'>('muscle_gain');

  // Compute total logged macros
  const totalLogged = meals.reduce(
    (acc, m) => {
      if (m.completed) {
        acc.calories += m.totalCalories;
        acc.protein += m.totalProtein;
        acc.carbs += m.totalCarbs;
        acc.fats += m.totalFats;
      }
      return acc;
    },
    { calories: 0, protein: 0, carbs: 0, fats: 0 }
  );

  const calPercent = Math.min(100, Math.round((totalLogged.calories / nutritionTarget.calories) * 100));
  const proteinPercent = Math.min(100, Math.round((totalLogged.protein / nutritionTarget.protein) * 100));
  const carbsPercent = Math.min(100, Math.round((totalLogged.carbs / nutritionTarget.carbs) * 100));
  const fatsPercent = Math.min(100, Math.round((totalLogged.fats / nutritionTarget.fats) * 100));

  const toggleMealComplete = (mealId: string) => {
    const updated = meals.map((m) => {
      if (m.id === mealId) {
        return { ...m, completed: !m.completed };
      }
      return m;
    });
    onUpdateMeals(updated);
  };

  const handleAddFoodToMeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!showAddFoodModal || !foodName.trim()) return;

    const newFood: FoodItem = {
      id: `f_${Date.now()}`,
      name: foodName.trim(),
      portion: foodPortion.trim(),
      calories: foodCalories,
      protein: foodProtein,
      carbs: foodCarbs,
      fats: foodFats
    };

    const updated = meals.map((m) => {
      if (m.id === showAddFoodModal) {
        const items = [...m.items, newFood];
        return {
          ...m,
          items,
          totalCalories: items.reduce((sum, item) => sum + item.calories, 0),
          totalProtein: items.reduce((sum, item) => sum + item.protein, 0),
          totalCarbs: items.reduce((sum, item) => sum + item.carbs, 0),
          totalFats: items.reduce((sum, item) => sum + item.fats, 0)
        };
      }
      return m;
    });

    onUpdateMeals(updated);
    setFoodName('');
    setShowAddFoodModal(null);
  };

  const handleRemoveFood = (mealId: string, foodId: string) => {
    const updated = meals.map((m) => {
      if (m.id === mealId) {
        const items = m.items.filter((f) => f.id !== foodId);
        return {
          ...m,
          items,
          totalCalories: items.reduce((sum, item) => sum + item.calories, 0),
          totalProtein: items.reduce((sum, item) => sum + item.protein, 0),
          totalCarbs: items.reduce((sum, item) => sum + item.carbs, 0),
          totalFats: items.reduce((sum, item) => sum + item.fats, 0)
        };
      }
      return m;
    });
    onUpdateMeals(updated);
  };

  const handleCreateMeal = (e: React.FormEvent) => {
    e.preventDefault();
    if (!mealTitle.trim()) return;

    const newMeal: Meal = {
      id: `m_${Date.now()}`,
      title: mealTitle.trim(),
      type: mealType,
      scheduledTime: mealTime,
      timeHour: 12,
      completed: false,
      items: [],
      totalCalories: 0,
      totalProtein: 0,
      totalCarbs: 0,
      totalFats: 0,
      notes: mealNotes.trim()
    };

    onUpdateMeals([...meals, newMeal]);
    setMealTitle('');
    setMealNotes('');
    setShowAddMealModal(false);
  };

  const handleApplyCalculatedMacros = (e: React.FormEvent) => {
    e.preventDefault();
    const result = calculateMacros(calcWeight, calcHeight, calcAge, calcGender, 1.55, calcGoal);
    onUpdateTarget({
      ...result,
      goal: calcGoal
    });
    setShowMacroCalcModal(false);
  };

  const loadPresetTarget = (goalKey: 'muscle_gain' | 'fat_loss' | 'maintenance' | 'strength') => {
    const preset = DEFAULT_NUTRITION_TARGETS[goalKey];
    if (preset) {
      onUpdateTarget(preset);
    }
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Top Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-lime-400">
              <Utensils className="w-4 h-4 text-lime-400" />
              <span>SYNCHRONIZED NUTRIENT TIMING (06:00 – 23:00)</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
              Daily Meal Plan & Macros
            </h1>
            <p className="text-sm text-slate-400 mt-1 max-w-xl">
              Pre-workout ignition, post-workout glycogen replenishment, and high-protein tissue recovery mapped precisely to your gym hours.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowMacroCalcModal(true)}
              className="px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs rounded-xl border border-slate-700 flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Calculator className="w-4 h-4 text-lime-400" />
              <span>Macro Calculator</span>
            </button>
            <button
              onClick={() => setShowAddMealModal(true)}
              className="px-3.5 py-2.5 bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold text-xs rounded-xl shadow-lg shadow-lime-500/20 flex items-center gap-1.5 cursor-pointer transition-all active:scale-95"
            >
              <Plus className="w-4 h-4" />
              <span>Add Meal Slot</span>
            </button>
          </div>
        </div>

        {/* Preset Goal Switcher */}
        <div className="flex items-center gap-2 mt-5 pt-4 border-t border-slate-800 text-xs">
          <span className="text-slate-400 font-mono">Preset Target:</span>
          {[
            { key: 'muscle_gain', label: 'Hypertrophy / Bulk (2,850 kcal)' },
            { key: 'fat_loss', label: 'Fat Loss / Cut (2,100 kcal)' },
            { key: 'strength', label: 'Strength Peak (3,050 kcal)' },
            { key: 'maintenance', label: 'Maintenance (2,450 kcal)' }
          ].map((item) => (
            <button
              key={item.key}
              onClick={() => loadPresetTarget(item.key as any)}
              className={`px-2.5 py-1 rounded-lg font-medium transition-colors cursor-pointer ${
                nutritionTarget.goal === item.key
                  ? 'bg-lime-400 text-slate-950 font-bold shadow-xs'
                  : 'bg-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              {item.label}
            </button>
          ))}
        </div>
      </div>

      {/* Daily Macro Progress Dashboard */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Calories Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg relative overflow-hidden">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="font-semibold uppercase tracking-wider">Calories</span>
            <Flame className="w-4 h-4 text-amber-400" />
          </div>
          <div className="flex items-baseline gap-1 mt-1 font-mono">
            <span className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
              {totalLogged.calories}
            </span>
            <span className="text-slate-500 text-sm">/ {nutritionTarget.calories} kcal</span>
          </div>

          <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden mt-3 border border-slate-800">
            <div
              className="bg-amber-400 h-full rounded-full transition-all duration-500"
              style={{ width: `${calPercent}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono mt-1.5">
            <span>{Math.max(0, nutritionTarget.calories - totalLogged.calories)} kcal remaining</span>
            <span>{calPercent}%</span>
          </div>
        </div>

        {/* Protein Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="font-semibold uppercase tracking-wider">Protein (Key)</span>
            <Dumbbell className="w-4 h-4 text-lime-400" />
          </div>
          <div className="flex items-baseline gap-1 mt-1 font-mono">
            <span className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
              {totalLogged.protein}g
            </span>
            <span className="text-slate-500 text-sm">/ {nutritionTarget.protein}g</span>
          </div>

          <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden mt-3 border border-slate-800">
            <div
              className="bg-lime-400 h-full rounded-full transition-all duration-500"
              style={{ width: `${proteinPercent}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono mt-1.5">
            <span>{Math.max(0, nutritionTarget.protein - totalLogged.protein)}g to target</span>
            <span>{proteinPercent}%</span>
          </div>
        </div>

        {/* Carbs Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="font-semibold uppercase tracking-wider">Carbs (Glycogen)</span>
            <Apple className="w-4 h-4 text-cyan-400" />
          </div>
          <div className="flex items-baseline gap-1 mt-1 font-mono">
            <span className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
              {totalLogged.carbs}g
            </span>
            <span className="text-slate-500 text-sm">/ {nutritionTarget.carbs}g</span>
          </div>

          <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden mt-3 border border-slate-800">
            <div
              className="bg-cyan-400 h-full rounded-full transition-all duration-500"
              style={{ width: `${carbsPercent}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono mt-1.5">
            <span>{Math.max(0, nutritionTarget.carbs - totalLogged.carbs)}g left</span>
            <span>{carbsPercent}%</span>
          </div>
        </div>

        {/* Fats Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-lg">
          <div className="flex items-center justify-between text-xs text-slate-400 mb-1">
            <span className="font-semibold uppercase tracking-wider">Healthy Fats</span>
            <span className="text-xs font-mono text-purple-400 font-bold">25%</span>
          </div>
          <div className="flex items-baseline gap-1 mt-1 font-mono">
            <span className="text-2xl sm:text-3xl font-extrabold text-white tabular-nums">
              {totalLogged.fats}g
            </span>
            <span className="text-slate-500 text-sm">/ {nutritionTarget.fats}g</span>
          </div>

          <div className="w-full bg-slate-950 h-2 rounded-full overflow-hidden mt-3 border border-slate-800">
            <div
              className="bg-purple-400 h-full rounded-full transition-all duration-500"
              style={{ width: `${fatsPercent}%` }}
            />
          </div>
          <div className="flex items-center justify-between text-[11px] text-slate-400 font-mono mt-1.5">
            <span>{Math.max(0, nutritionTarget.fats - totalLogged.fats)}g left</span>
            <span>{fatsPercent}%</span>
          </div>
        </div>
      </div>

      {/* Meals Timeline List (6:00 AM - 11:00 PM) */}
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="text-base font-bold text-white flex items-center gap-2">
            <Clock className="w-4 h-4 text-lime-400" />
            <span>Chronological Meal Schedule</span>
          </h2>
          <span className="text-xs font-mono text-slate-400">
            {meals.filter((m) => m.completed).length} of {meals.length} Meals Checked
          </span>
        </div>

        {meals.map((meal) => (
          <div
            key={meal.id}
            className={`rounded-2xl border transition-all p-4 sm:p-5 ${
              meal.completed
                ? 'bg-slate-900/40 border-slate-800/60 opacity-80'
                : 'bg-slate-900 border-slate-800 shadow-md'
            }`}
          >
            {/* Meal Header */}
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 mb-3 pb-3 border-b border-slate-800/80">
              <div className="flex items-start gap-3">
                <button
                  onClick={() => toggleMealComplete(meal.id)}
                  className="mt-1 cursor-pointer text-slate-400 hover:text-lime-400 transition-colors"
                  title={meal.completed ? 'Mark incomplete' : 'Mark meal logged'}
                >
                  {meal.completed ? (
                    <CheckCircle2 className="w-5 h-5 text-lime-400" />
                  ) : (
                    <Circle className="w-5 h-5 text-slate-600 hover:text-slate-400" />
                  )}
                </button>

                <div>
                  <div className="flex items-center gap-2">
                    <span className="px-2 py-0.5 rounded bg-slate-800 text-lime-400 text-xs font-mono font-semibold">
                      {meal.scheduledTime}
                    </span>
                    <span className="text-xs font-medium text-slate-400 capitalize">
                      {meal.type.replace('_', ' ')}
                    </span>
                  </div>

                  <h3 className={`text-base font-bold mt-1 ${meal.completed ? 'line-through text-slate-400' : 'text-white'}`}>
                    {meal.title}
                  </h3>

                  {meal.notes && (
                    <p className="text-xs text-slate-400 mt-0.5">{meal.notes}</p>
                  )}
                </div>
              </div>

              {/* Total macros for this meal */}
              <div className="flex items-center gap-4 self-end sm:self-center">
                <div className="text-right font-mono text-xs">
                  <div className="font-extrabold text-white tabular-nums">
                    {meal.totalCalories} kcal
                  </div>
                  <div className="text-[11px] text-slate-400">
                    <span className="text-lime-400 font-semibold">{meal.totalProtein}g P</span> ·{' '}
                    <span className="text-cyan-400">{meal.totalCarbs}g C</span> ·{' '}
                    <span className="text-purple-400">{meal.totalFats}g F</span>
                  </div>
                </div>

                <button
                  onClick={() => setShowAddFoodModal(meal.id)}
                  className="px-2.5 py-1.5 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 rounded-lg flex items-center gap-1 cursor-pointer"
                >
                  <Plus className="w-3.5 h-3.5 text-lime-400" />
                  <span>Add Food</span>
                </button>
              </div>
            </div>

            {/* Foods in this meal */}
            {meal.items.length === 0 ? (
              <div className="text-xs text-slate-500 italic py-2">
                No items added yet. Click &quot;Add Food&quot; to log items for this meal.
              </div>
            ) : (
              <div className="space-y-1.5">
                {meal.items.map((item) => (
                  <div
                    key={item.id}
                    className="flex items-center justify-between text-xs py-1.5 px-3 rounded-lg bg-slate-950/60 border border-slate-800/80 group"
                  >
                    <div className="flex items-center gap-2">
                      <span className="font-medium text-slate-200">{item.name}</span>
                      <span className="text-slate-500 font-mono text-[11px]">({item.portion})</span>
                    </div>

                    <div className="flex items-center gap-3">
                      <div className="font-mono text-[11px] text-slate-400">
                        <span className="text-white font-bold">{item.calories} kcal</span> ·{' '}
                        <span className="text-lime-400">{item.protein}g P</span> ·{' '}
                        <span className="text-cyan-400">{item.carbs}g C</span> ·{' '}
                        <span className="text-purple-400">{item.fats}g F</span>
                      </div>

                      <button
                        onClick={() => handleRemoveFood(meal.id, item.id)}
                        className="text-slate-600 hover:text-rose-400 opacity-20 group-hover:opacity-100 transition-opacity p-0.5"
                        title="Remove item"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        ))}
      </div>

      {/* Add Food Modal */}
      {showAddFoodModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-4">Log Food Item</h3>
            <form onSubmit={handleAddFoodToMeal} className="space-y-4">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Food / Ingredient Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Grilled Chicken Breast"
                  value={foodName}
                  onChange={(e) => setFoodName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-lime-400"
                />
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">Serving / Portion</label>
                <input
                  type="text"
                  placeholder="e.g. 150g or 1 cup"
                  value={foodPortion}
                  onChange={(e) => setFoodPortion(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-lime-400"
                />
              </div>

              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2 font-mono">
                <div>
                  <label className="text-[11px] text-slate-400 block mb-1">Calories</label>
                  <input
                    type="number"
                    value={foodCalories}
                    onChange={(e) => setFoodCalories(parseInt(e.target.value, 10) || 0)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-white text-center focus:outline-none focus:border-lime-400"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-lime-400 block mb-1">Protein (g)</label>
                  <input
                    type="number"
                    value={foodProtein}
                    onChange={(e) => setFoodProtein(parseInt(e.target.value, 10) || 0)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-white text-center focus:outline-none focus:border-lime-400"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-cyan-400 block mb-1">Carbs (g)</label>
                  <input
                    type="number"
                    value={foodCarbs}
                    onChange={(e) => setFoodCarbs(parseInt(e.target.value, 10) || 0)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-white text-center focus:outline-none focus:border-lime-400"
                  />
                </div>
                <div>
                  <label className="text-[11px] text-purple-400 block mb-1">Fats (g)</label>
                  <input
                    type="number"
                    value={foodFats}
                    onChange={(e) => setFoodFats(parseInt(e.target.value, 10) || 0)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2 py-1.5 text-xs text-white text-center focus:outline-none focus:border-lime-400"
                  />
                </div>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddFoodModal(null)}
                  className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-lime-400 text-slate-950 rounded-lg hover:bg-lime-300"
                >
                  Add Food Item
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Macro Calculator Modal */}
      {showMacroCalcModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <Calculator className="w-5 h-5 text-lime-400" />
              <span>Scientific Macro Calculator</span>
            </h3>

            <form onSubmit={handleApplyCalculatedMacros} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Weight (kg)</label>
                  <input
                    type="number"
                    value={calcWeight}
                    onChange={(e) => setCalcWeight(parseFloat(e.target.value) || 75)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Height (cm)</label>
                  <input
                    type="number"
                    value={calcHeight}
                    onChange={(e) => setCalcHeight(parseFloat(e.target.value) || 178)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none"
                  />
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Age</label>
                  <input
                    type="number"
                    value={calcAge}
                    onChange={(e) => setCalcAge(parseInt(e.target.value, 10) || 25)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none"
                  />
                </div>
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Gender</label>
                  <select
                    value={calcGender}
                    onChange={(e) => setCalcGender(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none"
                  >
                    <option value="male">Male</option>
                    <option value="female">Female</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">Training Objective</label>
                <select
                  value={calcGoal}
                  onChange={(e) => setCalcGoal(e.target.value as any)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none"
                >
                  <option value="muscle_gain">Muscle Hypertrophy (+15% caloric surplus)</option>
                  <option value="fat_loss">Fat Loss / Shred (-20% deficit with high protein)</option>
                  <option value="strength">Raw Power & Strength (+10% surplus)</option>
                  <option value="maintenance">Maintenance (Body Recomposition)</option>
                </select>
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowMacroCalcModal(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-5 py-2.5 bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold text-xs rounded-xl shadow-lg"
                >
                  Calculate & Apply Targets
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

      {/* Add Custom Meal Slot Modal */}
      {showAddMealModal && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-md w-full p-6 shadow-2xl">
            <h3 className="text-lg font-bold text-white mb-4">Add Meal Slot (06:00 – 23:00)</h3>
            <form onSubmit={handleCreateMeal} className="space-y-4">
              <div>
                <label className="text-xs text-slate-400 block mb-1">Meal Title</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Mid-Morning Protein Boost"
                  value={mealTitle}
                  onChange={(e) => setMealTitle(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Scheduled Time</label>
                  <select
                    value={mealTime}
                    onChange={(e) => setMealTime(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-2 text-xs text-white focus:outline-none font-mono"
                  >
                    <option value="06:30 AM">06:30 AM (Pre-Workout)</option>
                    <option value="08:30 AM">08:30 AM (Post-Workout)</option>
                    <option value="10:30 AM">10:30 AM (Mid-Morning)</option>
                    <option value="01:00 PM">01:00 PM (Lunch)</option>
                    <option value="04:30 PM">04:30 PM (Pre-Gym Snack)</option>
                    <option value="07:30 PM">07:30 PM (Dinner)</option>
                    <option value="09:30 PM">09:30 PM (Evening Fuel)</option>
                    <option value="10:15 PM">10:15 PM (Pre-Bed Casein)</option>
                  </select>
                </div>

                <div>
                  <label className="text-xs text-slate-400 block mb-1">Type</label>
                  <select
                    value={mealType}
                    onChange={(e) => setMealType(e.target.value as any)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-2.5 py-2 text-xs text-white focus:outline-none"
                  >
                    <option value="pre_workout">Pre-Workout</option>
                    <option value="breakfast">Breakfast</option>
                    <option value="post_workout">Post-Workout</option>
                    <option value="lunch">Lunch</option>
                    <option value="snack">Snack</option>
                    <option value="dinner">Dinner</option>
                    <option value="pre_bed">Pre-Bed</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="text-xs text-slate-400 block mb-1">Notes / Guidance</label>
                <input
                  type="text"
                  placeholder="e.g. Fast digesting carbs, electrolytes"
                  value={mealNotes}
                  onChange={(e) => setMealNotes(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none"
                />
              </div>

              <div className="flex items-center justify-end gap-3 pt-3">
                <button
                  type="button"
                  onClick={() => setShowAddMealModal(false)}
                  className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 text-xs font-bold bg-lime-400 text-slate-950 rounded-lg hover:bg-lime-300"
                >
                  Save Meal Slot
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
