
import React, { useState, useEffect } from 'react';
import { Plus, X, Zap } from 'lucide-react';
import { Category, EnergyLevel, Task } from '../types';
import { JOBS_LIST, CATEGORY_LABELS } from '../constants.tsx';
import { format } from 'date-fns';

interface QuickAddProps {
  onAdd: (task: Partial<Task>) => void;
  isOpenExternal?: boolean;
  onCloseExternal?: () => void;
  defaultDate?: Date;
}

export const QuickAdd: React.FC<QuickAddProps> = ({ onAdd, isOpenExternal, onCloseExternal, defaultDate }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    category: Category.WORK,
    startTime: format(defaultDate || new Date(), "yyyy-MM-dd'T'HH:00"),
    duration: 2,
    energy: EnergyLevel.MEDIUM,
    jobId: JOBS_LIST[0].id
  });

  useEffect(() => {
    if (isOpenExternal !== undefined) {
      setIsOpen(isOpenExternal);
    }
  }, [isOpenExternal]);

  useEffect(() => {
    if (defaultDate) {
      setFormData(prev => ({
        ...prev,
        startTime: format(defaultDate, "yyyy-MM-dd'T'HH:00")
      }));
    }
  }, [defaultDate]);

  const close = () => {
    if (onCloseExternal) {
      onCloseExternal();
    } else {
      setIsOpen(false);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const job = JOBS_LIST.find(j => j.id === formData.jobId);
    onAdd({
      title: formData.title || job?.name || 'משימה חדשה',
      category: formData.category,
      startTime: formData.startTime,
      durationHours: Number(formData.duration),
      energyLevel: formData.energy,
      incomePerSlot: job ? job.rate * formData.duration : 0,
    });
    close();
  };

  return (
    <>
      {!isOpenExternal && (
        <button 
          onClick={() => setIsOpen(true)}
          className="fixed bottom-28 left-6 w-16 h-16 bg-slate-800 text-white rounded-full shadow-2xl flex items-center justify-center z-40 active:scale-90 transition-all hover:bg-slate-900"
        >
          <Plus size={32} />
        </button>
      )}

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-end sm:items-center justify-center bg-slate-900/30 backdrop-blur-md p-4 animate-in fade-in duration-300">
          <div className="w-full max-w-md bg-white rounded-[2.5rem] p-8 shadow-2xl animate-in slide-in-from-bottom-20">
            <div className="flex justify-between items-center mb-8">
              <h3 className="text-2xl font-black text-slate-800">הוספת פעילות</h3>
              <button onClick={close} className="p-2 hover:bg-slate-50 rounded-full transition-colors text-slate-400">
                <X size={24} />
              </button>
            </div>

            <form onSubmit={handleSubmit} className="space-y-6">
              <div>
                <label className="text-xs font-black text-slate-400 mb-3 block uppercase tracking-widest">סוג פעילות</label>
                <div className="grid grid-cols-3 gap-2">
                  {[Category.WORK, Category.TRAINING, Category.HOME_WORK].map(cat => (
                    <button
                      key={cat}
                      type="button"
                      onClick={() => setFormData({...formData, category: cat})}
                      className={`py-3 px-1 text-[11px] font-black rounded-2xl border transition-all ${
                        formData.category === cat 
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-600 shadow-sm' 
                          : 'border-slate-100 bg-slate-50 text-slate-400'
                      }`}
                    >
                      {CATEGORY_LABELS[cat]}
                    </button>
                  ))}
                </div>
              </div>

              <div className="space-y-4">
                <input 
                  placeholder="מה עושים?"
                  className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 outline-none focus:ring-2 focus:ring-indigo-50 focus:border-indigo-500 text-slate-700 font-bold"
                  value={formData.title}
                  onChange={(e) => setFormData({...formData, title: e.target.value})}
                />
                
                <div className="grid grid-cols-2 gap-4">
                  <input 
                    type="datetime-local"
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm outline-none focus:border-indigo-500 text-slate-700 font-bold"
                    value={formData.startTime}
                    onChange={(e) => setFormData({...formData, startTime: e.target.value})}
                  />
                  <input 
                    type="number"
                    placeholder="כמה שעות?"
                    className="w-full bg-slate-50 border border-slate-100 rounded-2xl px-5 py-4 text-sm outline-none focus:border-indigo-500 text-slate-700 font-bold"
                    value={formData.duration}
                    onChange={(e) => setFormData({...formData, duration: Number(e.target.value)})}
                  />
                </div>
              </div>

              <div>
                <label className="text-xs font-black text-slate-400 mb-3 block uppercase tracking-widest">מאמץ מוערך</label>
                <div className="flex gap-4">
                  {[EnergyLevel.LOW, EnergyLevel.MEDIUM, EnergyLevel.HIGH].map(level => (
                    <button
                      key={level}
                      type="button"
                      onClick={() => setFormData({...formData, energy: level})}
                      className={`flex-1 py-4 rounded-2xl border transition-all flex items-center justify-center gap-2 text-xs font-black ${
                        formData.energy === level 
                          ? 'border-indigo-600 bg-indigo-50 text-indigo-600 shadow-sm' 
                          : 'border-slate-100 bg-slate-50 text-slate-400'
                      }`}
                    >
                      <Zap size={14} fill={formData.energy === level ? "currentColor" : "none"} />
                      {level === 1 ? 'קל' : level === 2 ? 'בינוני' : 'גבוה'}
                    </button>
                  ))}
                </div>
              </div>

              <button 
                type="submit"
                className="w-full bg-slate-800 hover:bg-slate-900 text-white font-black py-5 rounded-3xl shadow-xl transition-all mt-4 text-base tracking-wider"
              >
                שמור פעילות
              </button>
            </form>
          </div>
        </div>
      )}
    </>
  );
};
