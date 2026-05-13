import React from 'react';

interface FABProps {
  onClick?: () => void;
}

export const FAB: React.FC<FABProps> = ({ onClick }) => {
  return (
    <button 
      onClick={onClick}
      className="fixed right-6 bottom-24 md:bottom-12 bg-primary text-on-primary w-14 h-14 rounded-xl shadow-lg flex items-center justify-center hover:bg-primary-container transition-colors active:scale-95 duration-100 z-40"
    >
      <span className="material-symbols-outlined scale-125">add</span>
    </button>
  );
};
