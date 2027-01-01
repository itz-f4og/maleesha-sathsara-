import React, { useState } from 'react';
import { X, Calculator, Plus, Minus } from 'lucide-react';
import { calculateBarbellPlates } from '../../utils/fitnessMath';

interface PlateCalculatorModalProps {
  initialWeight: number;
  unit: 'kg' | 'lbs';
  barWeight: number;
  onClose: () => void;
  onApplyWeight?: (weight: number) => void;
}

export const PlateCalculatorModal: React.FC<PlateCalculatorModalProps> = ({
  initialWeight,
  unit,
  barWeight,
  onClose,
  onApplyWeight
}) => {
  const [weight, setWeight] = useState<number>(initialWeight > 0 ? initialWeight : barWeight + 40);
  const [customBar, setCustomBar] = useState<number>(barWeight);

  const breakdown = calculateBarbellPlates(weight, customBar, unit);

  const adjustWeight = (delta: number) => {
    setWeight((prev) => Math.max(customBar, Math.round((prev + delta) * 10) / 10));
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/75 backdrop-blur-xs flex items-center justify-center p-4">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-lg w-full p-6 shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-slate-400 hover:text-white p-1 rounded-lg"
        >
          <X className="w-5 h-5" />
        </button>

        <div className="flex items-center gap-2 mb-4">
          <Calculator className="w-5 h-5 text-lime-400" />
          <h2 className="text-lg font-bold text-white">Barbell Plate Calculator</h2>
        </div>

        {/* Input Target Weight */}
        <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 flex flex-col items-center">
          <span className="text-xs text-slate-400">TARGET TOTAL WEIGHT</span>
          <div className="flex items-center gap-3 mt-2">
            <button
              onClick={() => adjustWeight(unit === 'kg' ? -5 : -10)}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white cursor-pointer"
            >
              <Minus className="w-4 h-4" />
            </button>

            <div className="flex items-baseline gap-1 font-mono">
              <input
                type="number"
                step={unit === 'kg' ? '2.5' : '5'}
                value={weight}
                onChange={(e) => setWeight(parseFloat(e.target.value) || customBar)}
                className="w-28 text-center text-3xl font-extrabold text-white bg-transparent border-b border-lime-400 focus:outline-none tabular-nums"
              />
              <span className="text-slate-400 font-semibold">{unit}</span>
            </div>

            <button
              onClick={() => adjustWeight(unit === 'kg' ? 5 : 10)}
              className="p-2 rounded-lg bg-slate-800 hover:bg-slate-700 text-white cursor-pointer"
            >
              <Plus className="w-4 h-4" />
            </button>
          </div>

          <div className="flex items-center gap-1.5 mt-3">
            {[2.5, 5, 10, 20].map((inc) => (
              <button
                key={inc}
                onClick={() => adjustWeight(inc)}
                className="text-[11px] font-mono px-2 py-0.5 rounded bg-slate-800 hover:bg-slate-700 text-slate-300 cursor-pointer"
              >
                +{inc}
              </button>
            ))}
          </div>
        </div>

        {/* Visual Barbell Representation */}
        <div className="my-5 p-4 bg-slate-950/80 rounded-xl border border-slate-800/80">
          <div className="text-xs text-slate-400 mb-2 flex items-center justify-between">
            <span>Plates on EACH side of the bar:</span>
            <span className="font-mono text-lime-400 font-semibold">
              {breakdown.eachSideWeight} {unit} / side
            </span>
          </div>

          {/* Graphical sleeve */}
          <div className="relative h-20 flex items-center justify-center overflow-x-auto py-2">
            <div className="flex items-center">
              {/* Center collar */}
              <div className="w-4 h-14 bg-slate-600 rounded-sm" title="Collar" />
              {/* Sleeve shaft */}
              <div className="h-4 bg-slate-400 w-8" />

              {/* Stacked plates on one side */}
              {breakdown.plates.length === 0 ? (
                <div className="text-xs text-slate-500 italic pl-3">
                  Empty Bar ({customBar} {unit})
                </div>
              ) : (
                <div className="flex items-center gap-1">
                  {breakdown.plates.map((p, idx) => {
                    const plateHeight = Math.max(32, Math.min(68, p.plateWeight * (unit === 'kg' ? 2.6 : 1.4)));
                    return Array.from({ length: p.countEachSide }).map((_, cIdx) => (
                      <div
                        key={`${idx}_${cIdx}`}
                        style={{
                          height: `${plateHeight}px`,
                          backgroundColor: p.color
                        }}
                        className="w-5 rounded-sm flex items-center justify-center shadow-md relative group cursor-default"
                        title={`${p.plateWeight} ${unit} plate`}
                      >
                        <span className="text-[9px] font-black font-mono text-slate-950 -rotate-90 whitespace-nowrap">
                          {p.plateWeight}
                        </span>
                      </div>
                    ));
                  })}
                  {/* Outer barbell end cap */}
                  <div className="w-2.5 h-6 bg-slate-500 rounded-r-xs" />
                </div>
              )}
            </div>
          </div>

          {/* List breakdown */}
          <div className="grid grid-cols-2 sm:grid-cols-3 gap-2 mt-3 pt-3 border-t border-slate-800">
            {breakdown.plates.map((p, i) => (
              <div key={i} className="flex items-center gap-2 text-xs bg-slate-900/90 p-2 rounded-lg border border-slate-800">
                <div
                  className="w-3.5 h-3.5 rounded-full"
                  style={{ backgroundColor: p.color }}
                />
                <span className="text-white font-mono font-bold">
                  {p.countEachSide}× {p.plateWeight} {unit}
                </span>
                <span className="text-slate-500 text-[10px]">/ side</span>
              </div>
            ))}
          </div>

          {!breakdown.exactMatch && breakdown.remainder > 0 && (
            <div className="text-amber-400 text-xs mt-2 text-center font-mono">
              Remainder: {breakdown.remainder} {unit} cannot be loaded with available standard plates
            </div>
          )}
        </div>

        {/* Bar Weight Options */}
        <div className="flex items-center justify-between text-xs text-slate-400 mb-4 px-1">
          <span>Barbell Weight:</span>
          <div className="flex items-center gap-1 font-mono">
            {[
              { label: unit === 'kg' ? '20 kg (Olympic)' : '45 lbs (Olympic)', val: unit === 'kg' ? 20 : 45 },
              { label: unit === 'kg' ? '15 kg (Women)' : '35 lbs (Women)', val: unit === 'kg' ? 15 : 35 },
              { label: unit === 'kg' ? '10 kg (EZ-Bar)' : '20 lbs (EZ-Bar)', val: unit === 'kg' ? 10 : 20 }
            ].map((b) => (
              <button
                key={b.val}
                onClick={() => setCustomBar(b.val)}
                className={`px-2 py-1 rounded text-[11px] cursor-pointer ${
                  customBar === b.val ? 'bg-lime-400 text-slate-950 font-bold' : 'bg-slate-800 text-slate-300'
                }`}
              >
                {b.val}
                {unit}
              </button>
            ))}
          </div>
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            onClick={onClose}
            className="px-4 py-2 text-xs font-medium text-slate-300 hover:text-white cursor-pointer"
          >
            Close
          </button>
          {onApplyWeight && (
            <button
              onClick={() => {
                onApplyWeight(weight);
                onClose();
              }}
              className="px-4 py-2 text-xs font-bold bg-lime-400 hover:bg-lime-300 text-slate-950 rounded-lg cursor-pointer"
            >
              Apply Weight ({weight} {unit})
            </button>
          )}
        </div>
      </div>
    </div>
  );
};
