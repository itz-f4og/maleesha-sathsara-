import React, { useState } from 'react';
import { Search, X, Plus, Dumbbell, Filter, Check } from 'lucide-react';
import { Exercise, MuscleGroup, EquipmentType } from '../../types';
import { EXERCISE_DATABASE, MUSCLE_GROUPS, EQUIPMENT_LIST } from '../../data/exercises';

interface ExerciseLibraryModalProps {
  onSelectExercise: (exercise: Exercise) => void;
  onClose: () => void;
  selectedExerciseIds?: string[];
  customExercises?: Exercise[];
  onAddCustomExercise?: (exercise: Exercise) => void;
}

export const ExerciseLibraryModal: React.FC<ExerciseLibraryModalProps> = ({
  onSelectExercise,
  onClose,
  selectedExerciseIds = [],
  customExercises = [],
  onAddCustomExercise
}) => {
  const [search, setSearch] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedEquipment, setSelectedEquipment] = useState<string>('All');
  const [showCreateModal, setShowCreateModal] = useState(false);

  // Custom exercise form
  const [customName, setCustomName] = useState('');
  const [customCat, setCustomCat] = useState<MuscleGroup>('Chest');
  const [customEquip, setCustomEquip] = useState<EquipmentType>('Barbell');
  const [customInst, setCustomInst] = useState('');

  const allExercises = [...EXERCISE_DATABASE, ...customExercises];

  const filtered = allExercises.filter((ex) => {
    const matchesSearch =
      ex.name.toLowerCase().includes(search.toLowerCase()) ||
      ex.category.toLowerCase().includes(search.toLowerCase()) ||
      ex.equipment.toLowerCase().includes(search.toLowerCase());

    const matchesCategory = selectedCategory === 'All' || ex.category === selectedCategory;
    const matchesEquipment = selectedEquipment === 'All' || ex.equipment === selectedEquipment;

    return matchesSearch && matchesCategory && matchesEquipment;
  });

  const handleCreateCustom = (e: React.FormEvent) => {
    e.preventDefault();
    if (!customName.trim()) return;

    const newEx: Exercise = {
      id: `custom_${Date.now()}`,
      name: customName.trim(),
      category: customCat,
      equipment: customEquip,
      instructions: customInst.trim() || 'Custom exercise logged by user.',
      tips: ['Maintain controlled tempo and proper bracing.'],
      isCustom: true
    };

    if (onAddCustomExercise) {
      onAddCustomExercise(newEx);
    }
    onSelectExercise(newEx);
    setShowCreateModal(false);
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
        {/* Header */}
        <div className="p-4 sm:p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Dumbbell className="w-5 h-5 text-lime-400" />
            <h2 className="text-lg font-bold text-white">Exercise Catalog</h2>
          </div>
          <div className="flex items-center gap-2">
            <button
              onClick={() => setShowCreateModal(true)}
              className="px-2.5 py-1.5 text-xs font-semibold bg-slate-800 hover:bg-slate-700 text-lime-400 border border-slate-700 rounded-lg flex items-center gap-1 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Custom</span>
            </button>
            <button
              onClick={onClose}
              className="text-slate-400 hover:text-white p-1 rounded-lg"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Search & Filters */}
        <div className="p-4 border-b border-slate-800 space-y-3 bg-slate-950/40">
          <div className="relative">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              placeholder="Search exercise by name, muscle, equipment..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              className="w-full bg-slate-900 border border-slate-700 rounded-xl pl-9 pr-4 py-2 text-sm text-white focus:outline-none focus:border-lime-400"
            />
          </div>

          {/* Muscle Category Chips */}
          <div className="flex items-center gap-1.5 overflow-x-auto pb-1 text-xs no-scrollbar">
            <button
              onClick={() => setSelectedCategory('All')}
              className={`px-3 py-1 rounded-lg whitespace-nowrap cursor-pointer transition-colors ${
                selectedCategory === 'All'
                  ? 'bg-lime-400 text-slate-950 font-bold'
                  : 'bg-slate-800 text-slate-300 hover:text-white'
              }`}
            >
              All Muscles
            </button>
            {MUSCLE_GROUPS.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-3 py-1 rounded-lg whitespace-nowrap cursor-pointer transition-colors ${
                  selectedCategory === cat
                    ? 'bg-lime-400 text-slate-950 font-bold'
                    : 'bg-slate-800 text-slate-300 hover:text-white'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>

        {/* List of exercises */}
        <div className="flex-1 overflow-y-auto p-4 space-y-2">
          {filtered.length === 0 ? (
            <div className="text-center py-12 text-slate-400 text-sm">
              No exercises match your search criteria.
            </div>
          ) : (
            filtered.map((ex) => {
              const isAlreadySelected = selectedExerciseIds.includes(ex.id);
              return (
                <div
                  key={ex.id}
                  onClick={() => onSelectExercise(ex)}
                  className={`p-3.5 rounded-xl border transition-all cursor-pointer flex items-center justify-between gap-4 ${
                    isAlreadySelected
                      ? 'bg-slate-900/40 border-slate-800 opacity-60'
                      : 'bg-slate-900/90 hover:bg-slate-800 border-slate-800 hover:border-lime-500/40'
                  }`}
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-2">
                      <h4 className="text-sm font-bold text-white truncate">{ex.name}</h4>
                      {ex.isCustom && (
                        <span className="text-[10px] font-mono px-1.5 py-0.2 bg-purple-900/60 text-purple-300 rounded border border-purple-700">
                          Custom
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-400 mt-1">
                      <span className="text-lime-400 font-medium">{ex.category}</span>
                      <span>·</span>
                      <span>{ex.equipment}</span>
                      {ex.secondaryMuscles && ex.secondaryMuscles.length > 0 && (
                        <>
                          <span>·</span>
                          <span className="text-slate-500">{ex.secondaryMuscles.join(', ')}</span>
                        </>
                      )}
                    </div>
                  </div>

                  <div className="shrink-0">
                    {isAlreadySelected ? (
                      <div className="w-7 h-7 rounded-lg bg-slate-800 text-lime-400 flex items-center justify-center">
                        <Check className="w-4 h-4" />
                      </div>
                    ) : (
                      <div className="w-7 h-7 rounded-lg bg-slate-800 group-hover:bg-lime-400 text-slate-300 group-hover:text-slate-950 flex items-center justify-center">
                        <Plus className="w-4 h-4" />
                      </div>
                    )}
                  </div>
                </div>
              );
            })
          )}
        </div>

        {/* Create Custom Exercise Modal */}
        {showCreateModal && (
          <div className="fixed inset-0 z-60 bg-black/80 flex items-center justify-center p-4">
            <div className="bg-slate-900 border border-slate-700 rounded-2xl max-w-md w-full p-6 shadow-2xl">
              <h3 className="text-lg font-bold text-white mb-4">Add Custom Exercise</h3>
              <form onSubmit={handleCreateCustom} className="space-y-4">
                <div>
                  <label className="text-xs text-slate-400 block mb-1">Exercise Name</label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Pendlay Row with Chains"
                    value={customName}
                    onChange={(e) => setCustomName(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-lime-400"
                  />
                </div>

                <div className="grid grid-cols-2 gap-3">
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Primary Muscle</label>
                    <select
                      value={customCat}
                      onChange={(e) => setCustomCat(e.target.value as MuscleGroup)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-lime-400"
                    >
                      {MUSCLE_GROUPS.map((c) => (
                        <option key={c} value={c}>{c}</option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label className="text-xs text-slate-400 block mb-1">Equipment</label>
                    <select
                      value={customEquip}
                      onChange={(e) => setCustomEquip(e.target.value as EquipmentType)}
                      className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-lime-400"
                    >
                      {EQUIPMENT_LIST.map((eq) => (
                        <option key={eq} value={eq}>{eq}</option>
                      ))}
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-xs text-slate-400 block mb-1">Cues / Instructions</label>
                  <textarea
                    rows={2}
                    placeholder="Key technique points and setup tips"
                    value={customInst}
                    onChange={(e) => setCustomInst(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-700 rounded-lg px-3 py-2 text-sm text-white focus:outline-none focus:border-lime-400 resize-none"
                  />
                </div>

                <div className="flex items-center justify-end gap-3 pt-3">
                  <button
                    type="button"
                    onClick={() => setShowCreateModal(false)}
                    className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="px-4 py-2 text-xs font-bold bg-lime-400 text-slate-950 rounded-lg hover:bg-lime-300"
                  >
                    Add & Select
                  </button>
                </div>
              </form>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
