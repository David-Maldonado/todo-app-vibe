import React from 'react';
import { TopAppBar } from '../TopAppBar';
import type { ViewType } from '../TopAppBar';
import { BottomNavBar } from '../BottomNavBar';
import { UniversalTaskItem } from '../UniversalTaskItem';
import { TaskInput } from '../TaskInput';
import { ProductivityTip } from '../ProductivityTip';
import { DailyProgress } from '../DailyProgress';
import { calculateStreak } from '../../utils/date';
import type { Todo } from '../../types/todo';

interface AllTasksPageProps {
  tasks: Todo[];
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  onNavigate: (view: ViewType) => void;
  onAdd: (text: string) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const AllTasksPage: React.FC<AllTasksPageProps> = ({ 
  tasks, 
  isDarkMode,
  toggleDarkMode,
  onNavigate, 
  onAdd, 
  onToggle, 
  onDelete 
}) => {
  const completedCount = tasks.filter(t => t.completed).length;
  const completedTimestamps = tasks
    .filter(t => t.completed && t.completedAt)
    .map(t => t.completedAt as number);
  const streak = calculateStreak(completedTimestamps);

  return (
    <div className="min-h-screen flex flex-col bg-surface text-on-surface">
      <TopAppBar currentView="all" isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} onNavigate={onNavigate} />
      
      <main className="flex-grow pt-24 pb-32 px-4 md:px-gutter max-w-container-max mx-auto w-full">
        {/* Welcome Area */}
        <div className="mb-xl text-left">
          <h2 className="font-display-lg text-on-surface mb-xs">Vista General</h2>
          <p className="font-body-lg text-on-surface-variant">Todas tus tareas en un solo lugar. {completedCount}/{tasks.length} completadas.</p>
        </div>

        {/* Task Input Section */}
        <TaskInput onAdd={onAdd} />

        {/* Tasks List */}
        <section className="space-y-md text-left">
          {tasks.length > 0 ? (
            tasks.map((task) => (
              <UniversalTaskItem 
                key={task.id} 
                id={task.id}
                title={task.text} 
                isCompleted={task.completed} 
                createdAt={task.createdAt}
                completedAt={task.completedAt}
                tag={task.tags?.[0]} 
                onToggle={onToggle}
                onDelete={onDelete}
              />
            ))
          ) : (
            <div className="py-xl text-center border-2 border-dashed border-outline-variant rounded-xl">
              <p className="font-body-md text-on-surface-variant">Lista vacía. Comienza añadiendo una tarea arriba.</p>
            </div>
          )}
        </section>

        {/* Highlights Section */}
        <div className="mt-xl grid grid-cols-1 md:grid-cols-2 gap-lg text-left">
          <ProductivityTip streak={streak} />
          <DailyProgress completedCount={completedCount} totalCount={tasks.length} />
        </div>
      </main>

      <BottomNavBar currentView="all" onNavigate={onNavigate} />
    </div>
  );
};
