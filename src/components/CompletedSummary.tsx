import React from 'react';

interface CompletedSummaryProps {
  completedTodayCount: number;
}

export const CompletedSummary: React.FC<CompletedSummaryProps> = ({ completedTodayCount }) => {
  return (
    <div className="mt-xl text-center py-xl border-t border-outline-variant border-dashed">
      <div className="flex justify-center mb-md">
        <div className="relative w-24 h-24 bg-primary-container/20 rounded-full flex items-center justify-center">
          <span className="material-symbols-outlined text-primary text-4xl" style={{ fontVariationSettings: "'FILL' 1" }}>task_alt</span>
        </div>
      </div>
      <h4 className="font-headline-sm text-on-surface">
        {completedTodayCount === 0 
          ? 'No has completado tareas hoy todavía' 
          : `Has completado ${completedTodayCount} ${completedTodayCount === 1 ? 'tarea' : 'tareas'} hoy`}
      </h4>
      <p className="font-body-md text-on-surface-variant mt-sm">
        {completedTodayCount > 0 ? 'Un día muy productivo. ¡Sigue así!' : '¡A por ello! Cada paso cuenta.'}
      </p>
    </div>
  );
};
