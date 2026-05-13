import React from 'react';
import { formatDate } from '../utils/date';

interface UniversalTaskItemProps {
  id: string;
  title: string;
  isCompleted: boolean;
  createdAt: number;
  completedAt?: number;
  tag?: string;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const UniversalTaskItem: React.FC<UniversalTaskItemProps> = ({ 
  id, 
  title, 
  isCompleted, 
  createdAt,
  completedAt,
  tag,
  onToggle,
  onDelete
}) => {
  return (
    <div className={`group flex items-center justify-between p-lg rounded-xl border border-outline-variant transition-all duration-200 ${
      isCompleted 
        ? 'bg-surface-container-lowest/50 hover:bg-surface-container-low' 
        : 'bg-surface-container-lowest hover:shadow-md hover:bg-surface-container-low'
    }`}>
      <div className="flex items-center gap-md flex-1">
        <button 
          onClick={() => onNavigateToggle(id)}
          className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors shrink-0 ${
            isCompleted 
              ? 'bg-primary border-primary' 
              : 'border-outline hover:border-primary'
          }`}
        >
          <span className={`material-symbols-outlined text-[16px] text-white transition-opacity ${
            isCompleted ? 'opacity-100' : 'opacity-0'
          }`}>
            check
          </span>
        </button>
        <div className="flex flex-col">
          <span className={`text-body-md font-body-md transition-all ${
            isCompleted 
              ? 'text-on-surface-variant line-through opacity-60' 
              : 'text-on-surface'
          }`}>
            {title}
          </span>
          <span className="text-label-sm text-outline opacity-70">
            Creada: {formatDate(createdAt)}
          </span>
          {isCompleted && completedAt && (
            <span className="text-label-sm text-primary opacity-80">
              Completada: {formatDate(completedAt)}
            </span>
          )}
        </div>
      </div>
      <div className="flex items-center gap-sm transition-opacity opacity-0 group-hover:opacity-100">
        {tag && !isCompleted && (
          <span className="px-2 py-1 bg-secondary-container text-on-secondary-container text-label-sm rounded">
            {tag}
          </span>
        )}
        <button 
          onClick={() => onDelete(id)}
          className="material-symbols-outlined text-outline hover:text-error p-1 transition-colors"
        >
          delete
        </button>
      </div>
    </div>
  );

  // Helper to fix the toggle call inside the component if I made a typo in the previous turn or thought
  function onNavigateToggle(id: string) {
    onToggle(id);
  }
};
