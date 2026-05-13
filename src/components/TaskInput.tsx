import React, { useState } from 'react';

interface TaskInputProps {
  onAdd: (text: string) => void;
}

export const TaskInput: React.FC<TaskInputProps> = ({ onAdd }) => {
  const [text, setText] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (text.trim()) {
      onAdd(text);
      setText('');
    }
  };

  return (
    <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-12 gap-lg mb-xl">
      <div className="md:col-span-12 bg-surface-container-lowest p-md rounded-xl border border-outline-variant shadow-sm focus-within:ring-2 focus-within:ring-primary/20 focus-within:border-primary transition-all">
        <div className="flex items-center gap-md">
          <span className="material-symbols-outlined text-outline">add_circle</span>
          <input 
            className="w-full bg-transparent border-none focus:ring-0 font-body-md text-on-surface placeholder:text-outline" 
            placeholder="¿Qué hay que hacer?" 
            type="text"
            value={text}
            onChange={(e) => setText(e.target.value)}
          />
          <button 
            type="submit"
            className="bg-primary text-on-primary px-lg py-sm rounded-lg font-label-md hover:opacity-90 active:scale-95 transition-all"
          >
            Añadir
          </button>
        </div>
      </div>
    </form>
  );
};
