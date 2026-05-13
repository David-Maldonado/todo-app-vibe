import { useState } from 'react';
import { ActiveTasksPage } from './components/pages/ActiveTasksPage';
import { CompletedTasksPage } from './components/pages/CompletedTasksPage';
import { AllTasksPage } from './components/pages/AllTasksPage';
import type { ViewType } from './components/TopAppBar';
import { useTasks } from './components/hooks/useTasks';
import { useDarkMode } from './components/hooks/useDarkMode';

export default function App() {
  const [currentView, setCurrentView] = useState<ViewType>('all');
  const { tasks, addTask, toggleTask, deleteTask } = useTasks();
  const { isDarkMode, toggleDarkMode } = useDarkMode();

  const handleNavigate = (view: ViewType) => {
    setCurrentView(view);
  };

  return (
    <>
      {currentView === 'all' && (
        <AllTasksPage 
          tasks={tasks}
          isDarkMode={isDarkMode}
          toggleDarkMode={toggleDarkMode}
          onNavigate={handleNavigate} 
          onAdd={addTask}
          onToggle={toggleTask}
          onDelete={deleteTask}
        />
      )}
      {currentView === 'active' && (
        <ActiveTasksPage 
          tasks={tasks.filter(t => !t.completed)}
          allTasks={tasks}
          isDarkMode={isDarkMode}
          toggleDarkMode={toggleDarkMode}
          onNavigate={handleNavigate} 
          onAdd={addTask}
          onToggle={toggleTask}
          onDelete={deleteTask}
        />
      )}
      {currentView === 'completed' && (
        <CompletedTasksPage 
          tasks={tasks.filter(t => t.completed)}
          isDarkMode={isDarkMode}
          toggleDarkMode={toggleDarkMode}
          onNavigate={handleNavigate} 
          onToggle={toggleTask}
          onDelete={deleteTask}
        />
      )}
    </>
  );
}