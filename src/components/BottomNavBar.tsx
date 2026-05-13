import React from 'react';
import type { ViewType } from './TopAppBar';

interface BottomNavBarProps {
  currentView: ViewType;
  onNavigate: (view: ViewType) => void;
}

export const BottomNavBar: React.FC<BottomNavBarProps> = ({ currentView, onNavigate }) => {
  return (
    <nav className="fixed bottom-0 left-0 w-full flex justify-around items-center h-20 px-4 pb-safe bg-surface dark:bg-inverse-surface border-t border-outline-variant dark:border-outline shadow-md md:hidden z-50">
      <button 
        onClick={() => onNavigate('all')}
        className={`flex flex-col items-center justify-center px-6 py-1 transition-all ${currentView === 'all' ? 'text-primary' : 'text-on-surface dark:text-inverse-on-surface'}`}
      >
        <span className="material-symbols-outlined" style={{ fontVariationSettings: currentView === 'all' ? "'FILL' 1" : undefined }}>list</span>
        <span className="font-label-sm">Todas</span>
      </button>
      
      <button 
        onClick={() => onNavigate('active')}
        className={`flex flex-col items-center justify-center px-6 py-1 transition-all ${currentView === 'active' ? 'bg-primary-container text-on-primary-container rounded-full scale-105' : 'text-on-surface dark:text-inverse-on-surface'}`}
      >
        <span className="material-symbols-outlined" style={{ fontVariationSettings: currentView === 'active' ? "'FILL' 1" : undefined }}>radio_button_unchecked</span>
        <span className="font-label-sm">Activas</span>
      </button>
      
      <button 
        onClick={() => onNavigate('completed')}
        className={`flex flex-col items-center justify-center px-6 py-1 transition-all ${currentView === 'completed' ? 'bg-primary-container text-on-primary-container rounded-full scale-105' : 'text-on-surface dark:text-inverse-on-surface'}`}
      >
        <span className="material-symbols-outlined" style={{ fontVariationSettings: currentView === 'completed' ? "'FILL' 1" : undefined }}>check_circle</span>
        <span className="font-label-sm">Completadas</span>
      </button>
    </nav>
  );
};
