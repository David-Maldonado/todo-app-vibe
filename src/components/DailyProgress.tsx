import React from 'react';

interface DailyProgressProps {
  completedCount: number;
  totalCount: number;
}

export const DailyProgress: React.FC<DailyProgressProps> = ({ completedCount, totalCount }) => {
  const percentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;
  const remainingCount = totalCount - completedCount;

  return (
    <div className="bg-surface-container p-xl rounded-xl border border-outline-variant flex flex-col justify-center">
      <div className="flex items-center gap-lg">
        <div 
          className="w-16 h-16 rounded-full flex items-center justify-center relative shrink-0" 
          style={{ 
            background: `conic-gradient(var(--color-primary) ${percentage * 3.6}deg, var(--color-outline-variant) ${percentage * 3.6}deg)` 
          }}
        >
          <div className="absolute inset-[4px] bg-surface-container rounded-full flex items-center justify-center">
            <span className="font-bold text-primary text-body-sm">{percentage}%</span>
          </div>
        </div>
        <div>
          <h4 className="font-label-md text-on-surface">Progreso Diario</h4>
          <p className="font-body-sm text-on-surface-variant">
            {remainingCount === 0 && totalCount > 0 
              ? '¡Todo listo por hoy!' 
              : `Quedan ${remainingCount} de ${totalCount} tareas`}
          </p>
        </div>
      </div>
    </div>
  );
};
