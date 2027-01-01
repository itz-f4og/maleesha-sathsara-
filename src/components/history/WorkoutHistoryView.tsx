import React, { useState } from 'react';
import {
  BookOpen,
  Calendar,
  Clock,
  Award,
  Play,
  Download,
  Upload,
  ChevronRight,
  Flame,
  X,
  Trash2
} from 'lucide-react';
import { WorkoutSession, UserSettings } from '../../types';
import { StorageManager } from '../../utils/storage';

interface WorkoutHistoryViewProps {
  workoutHistory: WorkoutSession[];
  onRepeatWorkout: (session: WorkoutSession) => void;
  onDeleteWorkout: (sessionId: string) => void;
  settings: UserSettings;
  onDataImported: () => void;
}

export const WorkoutHistoryView: React.FC<WorkoutHistoryViewProps> = ({
  workoutHistory,
  onRepeatWorkout,
  onDeleteWorkout,
  settings,
  onDataImported
}) => {
  const [selectedSession, setSelectedSession] = useState<WorkoutSession | null>(null);
  const [importStatus, setImportStatus] = useState<string | null>(null);

  const formatDuration = (seconds?: number) => {
    if (!seconds) return '45m';
    const mins = Math.floor(seconds / 60);
    return `${mins} mins`;
  };

  const handleExport = () => {
    const jsonStr = StorageManager.exportAllData();
    const blob = new Blob([jsonStr], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `apexfit_backup_${new Date().toISOString().split('T')[0]}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  };

  const handleImportFile = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = (event) => {
      const content = event.target?.result as string;
      const success = StorageManager.importData(content);
      if (success) {
        setImportStatus('Data backup successfully restored!');
        onDataImported();
        setTimeout(() => setImportStatus(null), 4000);
      } else {
        setImportStatus('Failed to import backup file. Invalid format.');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className="space-y-6 pb-20">
      {/* Header Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 sm:p-6 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 text-xs font-mono text-lime-400">
              <BookOpen className="w-4 h-4 text-lime-400" />
              <span>TRAINING LOGBOOK</span>
            </div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-white tracking-tight mt-1">
              Workout History & Logs
            </h1>
            <p className="text-sm text-slate-400 mt-1 max-w-xl">
              Complete archive of every completed training session, personal record, and set performance.
            </p>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleExport}
              className="px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs rounded-xl border border-slate-700 flex items-center gap-1.5 cursor-pointer transition-colors"
            >
              <Download className="w-4 h-4 text-slate-400" />
              <span>Export JSON</span>
            </button>

            <label className="px-3.5 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-semibold text-xs rounded-xl border border-slate-700 flex items-center gap-1.5 cursor-pointer transition-colors">
              <Upload className="w-4 h-4 text-slate-400" />
              <span>Import</span>
              <input
                type="file"
                accept=".json"
                onChange={handleImportFile}
                className="hidden"
              />
            </label>
          </div>
        </div>

        {importStatus && (
          <div className="mt-4 p-3 rounded-xl bg-lime-950/80 border border-lime-700 text-xs font-mono text-lime-300">
            {importStatus}
          </div>
        )}
      </div>

      {/* History List */}
      <div className="space-y-3">
        {workoutHistory.length === 0 ? (
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-12 text-center text-slate-400 text-sm">
            <BookOpen className="w-8 h-8 mx-auto mb-2 text-slate-600" />
            <span>No workouts completed yet. Start your first session to see it logged here!</span>
          </div>
        ) : (
          workoutHistory.map((session) => (
            <div
              key={session.id}
              onClick={() => setSelectedSession(session)}
              className="bg-slate-900 border border-slate-800 hover:border-slate-700 rounded-2xl p-4 sm:p-5 shadow-lg flex flex-col sm:flex-row sm:items-center justify-between gap-4 cursor-pointer group transition-all"
            >
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 rounded-xl bg-slate-950 border border-slate-800 flex flex-col items-center justify-center font-mono shrink-0">
                  <span className="text-[10px] text-slate-500 uppercase">
                    {new Date(session.startTime).toLocaleDateString(undefined, { month: 'short' })}
                  </span>
                  <span className="text-sm font-bold text-white">
                    {new Date(session.startTime).getDate()}
                  </span>
                </div>

                <div>
                  <div className="flex items-center gap-2">
                    <h3 className="text-base font-bold text-white group-hover:text-lime-400 transition-colors">
                      {session.name}
                    </h3>
                    {session.prCount > 0 && (
                      <span className="text-[10px] font-mono px-1.5 py-0.5 rounded bg-lime-950 text-lime-400 border border-lime-800 flex items-center gap-1 font-bold">
                        <Award className="w-3 h-3" />
                        <span>{session.prCount} PR{session.prCount > 1 ? 's' : ''}</span>
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-slate-400 mt-1 font-mono">
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-slate-500" />
                      {formatDuration(session.durationSeconds)}
                    </span>
                    <span>·</span>
                    <span className="text-white font-semibold">
                      {session.totalVolume.toLocaleString()} {settings.unit}
                    </span>
                    <span>·</span>
                    <span>{session.totalSets} sets</span>
                    {session.exercises.length > 0 && (
                      <>
                        <span>·</span>
                        <span className="text-slate-500">{session.exercises.length} exercises</span>
                      </>
                    )}
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-3 self-end sm:self-center">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onRepeatWorkout(session);
                  }}
                  className="px-3 py-1.5 bg-slate-800 hover:bg-lime-400 hover:text-slate-950 text-slate-200 text-xs font-bold rounded-lg border border-slate-700 transition-colors flex items-center gap-1.5 cursor-pointer"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Repeat</span>
                </button>

                <ChevronRight className="w-4 h-4 text-slate-500 group-hover:text-white transition-colors" />
              </div>
            </div>
          ))
        )}
      </div>

      {/* Workout Detail Modal */}
      {selectedSession && (
        <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-xs flex items-center justify-center p-3 sm:p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-2xl w-full max-h-[90vh] flex flex-col shadow-2xl overflow-hidden">
            <div className="p-5 border-b border-slate-800 flex items-center justify-between">
              <div>
                <span className="text-xs font-mono text-slate-400">
                  {new Date(selectedSession.startTime).toLocaleDateString(undefined, {
                    weekday: 'long',
                    year: 'numeric',
                    month: 'long',
                    day: 'numeric'
                  })}
                </span>
                <h2 className="text-lg font-bold text-white mt-0.5">
                  {selectedSession.name}
                </h2>
              </div>
              <button
                onClick={() => setSelectedSession(null)}
                className="text-slate-400 hover:text-white p-1 rounded-lg"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Overview strip */}
            <div className="grid grid-cols-4 gap-2 p-4 bg-slate-950/60 border-b border-slate-800 text-center font-mono text-xs">
              <div>
                <span className="text-slate-400 block text-[10px]">Volume</span>
                <span className="text-white font-bold">
                  {selectedSession.totalVolume.toLocaleString()} {settings.unit}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Duration</span>
                <span className="text-white font-bold">
                  {formatDuration(selectedSession.durationSeconds)}
                </span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">Total Sets</span>
                <span className="text-white font-bold">{selectedSession.totalSets}</span>
              </div>
              <div>
                <span className="text-slate-400 block text-[10px]">PRs</span>
                <span className="text-lime-400 font-bold">{selectedSession.prCount}</span>
              </div>
            </div>

            {/* Exercise Breakdown */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4">
              {selectedSession.exercises.map((ex, eIdx) => (
                <div
                  key={ex.id || eIdx}
                  className="bg-slate-950 p-4 rounded-xl border border-slate-800"
                >
                  <div className="flex items-center justify-between mb-2">
                    <h4 className="text-sm font-bold text-white">{ex.exerciseName}</h4>
                    <span className="text-xs font-mono text-slate-400">
                      {ex.sets.filter((s) => s.completed).length} Sets
                    </span>
                  </div>

                  <div className="space-y-1 text-xs font-mono">
                    {ex.sets.map((set, sIdx) => (
                      <div
                        key={set.id || sIdx}
                        className="flex items-center justify-between py-1 px-2 rounded bg-slate-900/60"
                      >
                        <span className="text-slate-400">
                          Set {sIdx + 1} ({set.type})
                        </span>
                        <div className="flex items-center gap-2">
                          <span className="text-white font-bold">
                            {set.weight} {settings.unit} × {set.reps} reps
                          </span>
                          {set.rpe && <span className="text-slate-500">@{set.rpe}</span>}
                          {set.isPR && (
                            <span className="text-[10px] text-lime-400 font-bold bg-lime-950 px-1 rounded border border-lime-800">
                              PR
                            </span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              ))}

              {selectedSession.notes && (
                <div className="p-3 bg-slate-950 rounded-xl border border-slate-800 text-xs">
                  <span className="text-slate-400 font-semibold block mb-0.5">Notes:</span>
                  <p className="text-slate-300">{selectedSession.notes}</p>
                </div>
              )}
            </div>

            {/* Footer */}
            <div className="p-4 border-t border-slate-800 flex items-center justify-between">
              <button
                onClick={() => {
                  onDeleteWorkout(selectedSession.id);
                  setSelectedSession(null);
                }}
                className="px-3 py-1.5 text-xs text-rose-400 hover:bg-rose-950/40 rounded-lg flex items-center gap-1"
              >
                <Trash2 className="w-3.5 h-3.5" />
                <span>Delete Log</span>
              </button>

              <div className="flex items-center gap-3">
                <button
                  onClick={() => setSelectedSession(null)}
                  className="px-4 py-2 text-xs font-medium text-slate-400 hover:text-white"
                >
                  Close
                </button>
                <button
                  onClick={() => {
                    onRepeatWorkout(selectedSession);
                    setSelectedSession(null);
                  }}
                  className="px-4 py-2 bg-lime-400 hover:bg-lime-300 text-slate-950 font-bold text-xs rounded-xl flex items-center gap-1.5"
                >
                  <Play className="w-3.5 h-3.5 fill-current" />
                  <span>Repeat Workout</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
