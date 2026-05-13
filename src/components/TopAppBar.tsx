import React from 'react';

export type ViewType = 'all' | 'active' | 'completed';

interface TopAppBarProps {
  currentView: ViewType;
  isDarkMode: boolean;
  toggleDarkMode: () => void;
  onNavigate: (view: ViewType) => void;
}

export const TopAppBar: React.FC<TopAppBarProps> = ({ 
  currentView, 
  isDarkMode,
  toggleDarkMode,
  onNavigate 
}) => {
  return (
    <header className="bg-surface dark:bg-surface border-b border-outline-variant dark:border-outline fixed top-0 left-0 right-0 z-50">
      <div className="flex justify-between items-center w-full px-gutter h-16 max-w-container-max mx-auto">
        <div className="flex items-center gap-md cursor-pointer" onClick={() => onNavigate('active')}>
          <span className="material-symbols-outlined text-primary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
          <h1 className="text-on-surface font-headline-md">Tareas</h1>
        </div>
        
        <div className="flex items-center gap-md">
          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-lg mr-lg">
            <button 
              onClick={() => onNavigate('all')}
              className={`${currentView === 'all' ? 'text-primary font-bold bg-surface-container-low' : 'text-on-surface'} hover:bg-surface-container-low transition-colors duration-200 px-3 py-2 rounded-lg font-label-md`}
            >
              Todas
            </button>
            <button 
              onClick={() => onNavigate('active')}
              className={`${currentView === 'active' ? 'text-primary font-bold bg-surface-container-low' : 'text-on-surface'} hover:bg-surface-container-low transition-colors duration-200 px-3 py-2 rounded-lg font-label-md`}
            >
              Activas
            </button>
            <button 
              onClick={() => onNavigate('completed')}
              className={`${currentView === 'completed' ? 'text-primary font-bold bg-surface-container-low' : 'text-on-surface'} hover:bg-surface-container-low transition-colors duration-200 px-3 py-2 rounded-lg font-label-md`}
            >
              Completadas
            </button>
          </nav>
          
          <button 
            onClick={toggleDarkMode}
            className="material-symbols-outlined text-on-surface p-2 rounded-full hover:bg-surface-container-low transition-colors duration-200"
          >
            {isDarkMode ? 'light_mode' : 'dark_mode'}
          </button>
        </div>
      </div>
    </header>
  );
};
