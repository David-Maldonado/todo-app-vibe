import React from 'react';
import { formatDate } from '../utils/date';

interface CompletedTaskItemProps {
  id: string;
  title: string;
  createdAt: number;
  completedAt?: number;
  tags?: string[];
  isLarge?: boolean;
  description?: string;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const CompletedTaskItem: React.FC<CompletedTaskItemProps> = ({ 
  id,
  title, 
  createdAt,
  completedAt,
  tags = [], 
  isLarge = false,
  description,
  onToggle,
  onDelete
}) => {
  if (isLarge) {
    return (
      <div className="md:col-span-2 bg-surface border border-outline-variant rounded-xl p-lg flex items-center justify-between hover:bg-surface-container-low transition-all duration-200">
        <div className="flex items-center gap-xl">
          <button 
            onClick={() => onToggle(id)}
            className="w-10 h-10 rounded-full bg-primary flex items-center justify-center shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-on-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
          </button>
          <div>
            <h3 className="font-headline-md line-through text-on-surface-variant">{title}</h3>
            {description && <p className="font-body-md text-outline mt-xs">{description}</p>}
            <div className="flex flex-col gap-0.5 mt-2">
              <p className="text-label-sm text-outline opacity-70">Creada: {formatDate(createdAt)}</p>
              {completedAt && <p className="text-label-sm text-primary opacity-80">Completada: {formatDate(completedAt)}</p>}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-md">
          <div className="hidden sm:flex gap-sm">
            {tags.map((tag, index) => (
              <span key={index} className="bg-surface-container-high text-on-surface-variant px-md py-sm rounded-lg font-label-md">
                {tag}
              </span>
            ))}
          </div>
          <button 
            onClick={() => onDelete(id)}
            className="material-symbols-outlined text-outline hover:text-error transition-all"
          >
            delete
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="bg-surface border border-outline-variant rounded-xl p-lg flex flex-col gap-md hover:bg-surface-container-low transition-all duration-200">
      <div className="flex items-start justify-between">
        <div className="flex items-center gap-md">
          <button 
            onClick={() => onToggle(id)}
            className="w-6 h-6 rounded-full bg-primary flex items-center justify-center shrink-0 cursor-pointer"
          >
            <span className="material-symbols-outlined text-[16px] text-on-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check</span>
          </button>
          <div>
            <h3 className="font-headline-sm line-through text-on-surface-variant">{title}</h3>
            <div className="flex flex-col gap-0.5 mt-1">
              <p className="text-label-sm text-outline opacity-70">Creada: {formatDate(createdAt)}</p>
              {completedAt && <p className="text-label-sm text-primary opacity-80">Completada: {formatDate(completedAt)}</p>}
            </div>
          </div>
        </div>
        <div className="flex items-center gap-sm">
          <button 
            onClick={() => onDelete(id)}
            className="material-symbols-outlined text-outline hover:text-error p-1 transition-colors"
          >
            delete
          </button>
        </div>
      </div>
      <div className="flex flex-wrap gap-xs">
        {tags.map((tag, index) => (
          <span key={index} className="bg-surface-container-high text-on-surface-variant px-sm py-xs rounded-full font-label-sm">
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
};
