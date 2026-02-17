
import React from 'react';

interface EnergyIndicatorProps {
  total: number;
  max?: number;
}

export const EnergyIndicator: React.FC<EnergyIndicatorProps> = ({ total, max = 15 }) => {
  const percentage = Math.min((total / max) * 100, 100);
  const getStatusColor = () => {
    if (percentage > 90) return 'bg-rose-400';
    if (percentage > 70) return 'bg-amber-400';
    return 'bg-emerald-400';
  };

  return (
    <div className="w-full">
      <div className="flex justify-between items-end mb-2">
        <span className="text-xs font-bold text-slate-400 uppercase tracking-widest">עומס ושחיקה</span>
        <span className="text-xs font-black text-slate-600">{Math.round(percentage)}%</span>
      </div>
      <div className="h-2 w-full bg-slate-100 rounded-full overflow-hidden">
        <div 
          className={`h-full transition-all duration-700 ease-in-out ${getStatusColor()}`}
          style={{ width: `${percentage}%` }}
        />
      </div>
    </div>
  );
};
