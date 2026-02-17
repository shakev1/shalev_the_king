
import React from 'react';
import { Task, Category } from '../types';
import { EnergyIndicator } from './EnergyIndicator';
import { format, isSameDay, parseISO } from 'date-fns';
import { CATEGORY_COLORS, CATEGORY_LABELS } from '../constants.tsx';
import { Wallet, Moon, Zap, User, Clock } from 'lucide-react';

interface TodayDashboardProps {
  tasks: Task[];
  partnerWeekend: boolean;
}

export const TodayDashboard: React.FC<TodayDashboardProps> = ({ tasks, partnerWeekend }) => {
  const today = new Date();
  const todayTasks = tasks.filter(t => isSameDay(parseISO(t.startTime), today)).sort((a,b) => a.startTime.localeCompare(b.startTime));
  
  const dailyIncome = todayTasks.reduce((sum, t) => sum + (t.incomePerSlot || 0), 0);
  const totalEnergy = todayTasks.reduce((sum, t) => sum + t.energyLevel, 0);
  const sleepAmount = tasks.filter(t => isSameDay(parseISO(t.startTime), today) && t.category === Category.SLEEP).reduce((sum, t) => sum + t.durationHours, 0);

  return (
    <div className="space-y-6 pb-32 animate-in fade-in duration-500">
      <header className="flex justify-between items-center px-1">
        <div>
          <h1 className="text-3xl font-black text-slate-800 tracking-tight">היום שלי</h1>
          <p className="text-slate-400 text-sm font-semibold">{format(today, 'EEEE, d בMMMM')}</p>
        </div>
        <div className="flex gap-2">
          <div className={`px-4 py-1.5 rounded-full text-[11px] font-black border transition-colors ${partnerWeekend ? 'bg-rose-50 border-rose-100 text-rose-500' : 'bg-emerald-50 border-emerald-100 text-emerald-500'}`}>
            {partnerWeekend ? 'סופ"ש זוגי' : 'סופ"ש פנוי'}
          </div>
        </div>
      </header>

      {/* Hero Stats */}
      <div className="grid grid-cols-2 gap-4">
        <div className="glass p-5 rounded-[2.5rem] flex flex-col justify-between h-32 relative overflow-hidden group border-none bg-white">
          <div className="flex items-center gap-2 text-emerald-500">
            <Wallet size={18} />
            <span className="text-xs font-bold uppercase tracking-widest">הכנסות</span>
          </div>
          <div className="mt-2">
            <span className="text-2xl font-black text-slate-800">₪{dailyIncome}</span>
            <span className="text-slate-400 text-[10px] mr-1 font-bold">היום</span>
          </div>
        </div>
        <div className="glass p-5 rounded-[2.5rem] flex flex-col justify-between h-32 relative overflow-hidden group border-none bg-white">
          <div className="flex items-center gap-2 text-indigo-500">
            <Moon size={18} />
            <span className="text-xs font-bold uppercase tracking-widest">שינה</span>
          </div>
          <div className="mt-2">
            <span className="text-2xl font-black text-slate-800">{sleepAmount} ש'</span>
            <span className="text-slate-400 text-[10px] mr-1 font-bold">יעד 7</span>
          </div>
        </div>
      </div>

      <div className="glass p-6 rounded-[2.5rem] border-none bg-white shadow-sm">
        <EnergyIndicator total={totalEnergy} />
      </div>

      {/* Timeline Section */}
      <section>
        <div className="flex justify-between items-center mb-5 px-1">
          <h2 className="text-xl font-extrabold text-slate-800">סדר יום</h2>
          <span className="text-[10px] text-slate-400 font-black uppercase tracking-widest">{todayTasks.length} אירועים</span>
        </div>

        <div className="space-y-4">
          {todayTasks.length === 0 ? (
            <div className="py-16 flex flex-col items-center justify-center text-slate-300 space-y-3 glass rounded-[2.5rem] border-none">
              <Clock size={48} strokeWidth={1} />
              <p className="text-sm font-semibold">יום רגוע, אין תכניות עדיין</p>
            </div>
          ) : (
            todayTasks.map((task) => (
              <div key={task.id} className="flex gap-4 group">
                <div className="flex flex-col items-center pt-1">
                  <span className="text-[11px] font-black text-slate-400 w-10 text-center">{format(parseISO(task.startTime), 'HH:mm')}</span>
                  <div className="flex-1 w-[1px] bg-slate-100 my-2 rounded-full" />
                </div>
                <div className={`flex-1 glass border-none border-r-4 ${CATEGORY_COLORS[task.category]} p-5 rounded-3xl transition-all hover:scale-[1.01] active:scale-[0.99] shadow-sm`}>
                  <div className="flex justify-between items-start">
                    <div>
                      <h4 className="text-[15px] font-bold text-slate-800">{task.title}</h4>
                      <div className="flex gap-2 mt-1">
                        <span className="text-[10px] font-bold opacity-60 uppercase tracking-widest">{CATEGORY_LABELS[task.category]}</span>
                        <span className="text-[10px] font-bold opacity-30">•</span>
                        <span className="text-[10px] font-bold opacity-60 uppercase tracking-widest">{task.durationHours} שעות</span>
                      </div>
                    </div>
                    {task.incomePerSlot ? (
                      <span className="text-xs font-black text-emerald-600">₪{task.incomePerSlot}</span>
                    ) : (
                      <Zap size={14} className={task.energyLevel === 3 ? 'text-rose-400' : task.energyLevel === 2 ? 'text-amber-400' : 'text-emerald-400'} fill="currentColor" />
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </section>
    </div>
  );
};
