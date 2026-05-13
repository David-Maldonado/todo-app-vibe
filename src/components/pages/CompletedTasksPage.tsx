import React from 'react';
import { TopAppBar } from '../TopAppBar';
import type { ViewType } from '../TopAppBar';
import { CompletedTaskItem } from '../CompletedTaskItem';
import { CompletedSummary } from '../CompletedSummary';
import { BottomNavBar } from '../BottomNavBar';
import type { Todo } from '../../types/todo';

interface CompletedTasksPageProps {
  tasks: Todo[];
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  onNavigate: (view: ViewType) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const CompletedTasksPage: React.FC<CompletedTasksPageProps> = ({ 
  tasks, 
  isDarkMode,
  toggleDarkMode,
  onNavigate,
  onToggle,
  onDelete
}) => {
  const today = new Date().setHours(0, 0, 0, 0);
  const completedTodayCount = tasks.filter(t => 
    t.completed && t.completedAt && new Date(t.completedAt).setHours(0, 0, 0, 0) === today
  ).length;

  return (
    <div className="min-h-screen flex flex-col">
      <TopAppBar currentView="completed" isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} onNavigate={onNavigate} />
      
      <main className="flex-grow pt-24 pb-32 px-4 md:px-gutter max-w-container-max mx-auto w-full">
        {/* Header */}
        <div className="mb-xl text-left">
          <h2 className="font-display-lg text-on-surface mb-xs">Tareas Completadas</h2>
          <p className="font-body-md text-on-surface-variant">Revisando tus logros finalizados de la semana.</p>
        </div>

        {/* Task Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-md text-left">
          {tasks.length > 0 ? (
            tasks.map((task) => (
              <CompletedTaskItem 
                key={task.id} 
                id={task.id}
                title={task.text} 
                createdAt={task.createdAt}
                completedAt={task.completedAt}
                tags={task.tags} 
                onToggle={onToggle}
                onDelete={onDelete}
              />
            ))
          ) : (
            <div className="md:col-span-2 py-xl text-center border-2 border-dashed border-outline-variant rounded-xl">
              <p className="font-body-md text-on-surface-variant">No hay tareas completadas aún. ¡A por ellas!</p>
            </div>
          )}
        </div>

        <CompletedSummary completedTodayCount={completedTodayCount} />
      </main>

      <BottomNavBar currentView="completed" onNavigate={onNavigate} />
    </div>
  );
};
