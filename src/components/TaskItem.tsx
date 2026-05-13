import React from 'react';
import { formatDate } from '../utils/date';

interface TaskItemProps {
  id: string;
  title: string;
  createdAt: number;
  tags?: string[];
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const TaskItem: React.FC<TaskItemProps> = ({ id, title, createdAt, tags = [], onToggle, onDelete }) => {
  return (
    <div className="group flex items-center gap-lg p-lg bg-surface border border-outline-variant rounded-xl hover:shadow-md hover:bg-surface-container-low transition-all">
      <button 
        onClick={() => onToggle(id)}
        className="relative flex items-center justify-center w-6 h-6 border-2 border-outline rounded-full cursor-pointer hover:border-primary transition-colors shrink-0"
      >
        {/* Unchecked State */}
      </button>
      <div className="flex-grow">
        <p className="font-body-md text-on-surface font-medium">{title}</p>
        <p className="text-label-sm text-outline opacity-70 mt-0.5">Creada: {formatDate(createdAt)}</p>
        <div className="flex gap-sm mt-xs">
          {tags.map((tag, index) => (
            <span 
              key={index} 
              className="bg-surface-container-high text-on-surface-variant px-sm py-0.5 rounded-full font-label-sm"
            >
              {tag}
            </span>
          ))}
        </div>
      </div>
      <button 
        onClick={() => onDelete(id)}
        className="material-symbols-outlined text-outline opacity-0 group-hover:opacity-100 hover:text-error transition-all"
      >
        delete
      </button>
    </div>
  );
};
