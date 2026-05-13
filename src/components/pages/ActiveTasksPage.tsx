import React from 'react';
import { TopAppBar } from '../TopAppBar';
import type { ViewType } from '../TopAppBar';
import { TaskInput } from '../TaskInput';
import { TaskItem } from '../TaskItem';
import { ProductivityTip } from '../ProductivityTip';
import { DailyProgress } from '../DailyProgress';
import { BottomNavBar } from '../BottomNavBar';
import { calculateStreak } from '../../utils/date';
import type { Todo } from '../../types/todo';

interface ActiveTasksPageProps {
  tasks: Todo[];
  allTasks: Todo[];
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  onNavigate: (view: ViewType) => void;
  onAdd: (text: string) => void;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export const ActiveTasksPage: React.FC<ActiveTasksPageProps> = ({ 
  tasks, 
  allTasks,
  isDarkMode,
  toggleDarkMode,
  onNavigate, 
  onAdd, 
  onToggle, 
  onDelete 
}) => {
  const completedCount = allTasks.filter(t => t.completed).length;
  const completedTimestamps = allTasks
    .filter(t => t.completed && t.completedAt)
    .map(t => t.completedAt as number);
  const streak = calculateStreak(completedTimestamps);

  return (
    <div className="min-h-screen flex flex-col">
      <TopAppBar currentView="active" isDarkMode={isDarkMode} toggleDarkMode={toggleDarkMode} onNavigate={onNavigate} />
      
      <main className="flex-grow pt-24 pb-32 px-4 md:px-gutter max-w-container-max mx-auto w-full">
        {/* Welcome Area */}
        <div className="mb-xl text-left">
          <h2 className="font-display-lg text-on-surface mb-xs">Enfoque Activo</h2>
          <p className="font-body-lg text-on-surface-variant">Gestiona tus prioridades inmediatas sin distracciones.</p>
        </div>

        <TaskInput onAdd={onAdd} />

        {/* Task List */}
        <div className="space-y-md text-left">
          {tasks.length > 0 ? (
            tasks.map((task) => (
              <TaskItem 
                key={task.id} 
                id={task.id}
                title={task.text} 
                createdAt={task.createdAt}
                tags={task.tags} 
                onToggle={onToggle}
                onDelete={onDelete}
              />
            ))
          ) : (
            <div className="py-xl text-center border-2 border-dashed border-outline-variant rounded-xl">
              <p className="font-body-md text-on-surface-variant">No hay tareas activas. ¡Tómate un descanso!</p>
            </div>
          )}
        </div>

        {/* Highlights Section */}
        <div className="mt-xl grid grid-cols-1 md:grid-cols-2 gap-lg text-left">
          <ProductivityTip streak={streak} />
          <DailyProgress completedCount={completedCount} totalCount={allTasks.length} />
        </div>
      </main>

      <BottomNavBar currentView="active" onNavigate={onNavigate} />

      {/* Desktop Footer */}
      <footer className="hidden md:block py-xl px-gutter max-w-container-max mx-auto w-full">
        <div className="border-t border-outline-variant pt-lg flex justify-between items-center text-on-surface-variant">
          <p className="font-label-sm">© 2023 Tasks Studio. Silenciosamente eficiente.</p>
          <div className="flex gap-lg">
            <a className="font-label-sm hover:text-primary transition-colors" href="#">Privacidad</a>
            <a className="font-label-sm hover:text-primary transition-colors" href="#">Términos</a>
            <a className="font-label-sm hover:text-primary transition-colors" href="#">Ayuda</a>
          </div>
        </div>
      </footer>
    </div>
  );
};
