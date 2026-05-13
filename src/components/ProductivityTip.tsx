import React from 'react';

interface ProductivityTipProps {
  streak: number;
}

export const ProductivityTip: React.FC<ProductivityTipProps> = ({ streak }) => {
  return (
    <div className="bg-primary-container text-on-primary-container p-xl rounded-xl relative overflow-hidden">
      <div className="relative z-10">
        <h3 className="font-headline-sm mb-sm">Consejo de Productividad</h3>
        <p className="font-body-md mb-md opacity-90">
          Concéntrate en solo tres tareas de alto impacto hoy para mantener la máxima eficiencia y claridad mental.
        </p>
        <div className="flex items-center gap-sm">
          <span className="material-symbols-outlined">trending_up</span>
          <span className="font-label-md">Racha actual: {streak} {streak === 1 ? 'día' : 'días'}</span>
        </div>
      </div>
      <div className="absolute -right-8 -bottom-8 opacity-20 transform rotate-12">
        <span className="material-symbols-outlined text-[120px]">bolt</span>
      </div>
    </div>
  );
};
