
import React, { useState, useEffect } from 'react';
import { TodayDashboard } from './components/TodayDashboard';
import { WeeklyPlanner } from './components/WeeklyPlanner';
import { Stats } from './components/Stats';
import { QuickAdd } from './components/QuickAdd';
import { Task, Category, EnergyLevel } from './types';
import { LayoutGrid, Calendar, Target, BarChart3 } from 'lucide-react';
import { parseISO, isSameDay } from 'date-fns';

const generateArmyFixedTasks = (): Task[] => {
  const tasks: Task[] = [];
  const start = new Date();
  const dayOffset = start.getDay() === 0 ? -6 : 1 - start.getDay();
  start.setDate(start.getDate() + dayOffset);

  for (let i = 0; i < 60; i++) { // Generate more for month view
    const d = new Date(start);
    d.setDate(start.getDate() + i);
    
    if (d.getDay() !== 5 && d.getDay() !== 6) {
      const armyStart = new Date(d);
      armyStart.setHours(8, 0, 0, 0);
      tasks.push({
        id: `army-${i}`,
        title: 'בסיס (צה"ל)',
        category: Category.ARMY,
        startTime: armyStart.toISOString(),
        durationHours: 10,
        energyLevel: EnergyLevel.MEDIUM,
        isFixed: true,
      });

      const sleepStart = new Date(d);
      sleepStart.setHours(23, 0, 0, 0);
      tasks.push({
        id: `sleep-${i}`,
        title: 'שנת לילה',
        category: Category.SLEEP,
        startTime: sleepStart.toISOString(),
        durationHours: 7,
        energyLevel: EnergyLevel.LOW,
        isFixed: true,
      });
    }
  }
  return tasks;
};

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<'today' | 'week' | 'setup' | 'stats'>('today');
  const [tasks, setTasks] = useState<Task[]>(() => {
    const saved = localStorage.getItem('chronos_tasks');
    return saved ? JSON.parse(saved) : generateArmyFixedTasks();
  });
  const [partnerWeekend, setPartnerWeekend] = useState(false);
  const [isQuickAddOpen, setIsQuickAddOpen] = useState(false);
  const [quickAddDate, setQuickAddDate] = useState<Date | undefined>(undefined);

  useEffect(() => {
    localStorage.setItem('chronos_tasks', JSON.stringify(tasks));
  }, [tasks]);

  const addTask = (partialTask: Partial<Task>) => {
    const newTask: Task = {
      id: `task-${Date.now()}`,
      title: partialTask.title || 'משימה חדשה',
      category: partialTask.category || Category.FREE_TIME,
      startTime: partialTask.startTime || new Date().toISOString(),
      durationHours: partialTask.durationHours || 1,
      energyLevel: partialTask.energyLevel || EnergyLevel.MEDIUM,
      incomePerSlot: partialTask.incomePerSlot,
      isFixed: false
    };
    setTasks(prev => [...prev, newTask]);
    setIsQuickAddOpen(false);
  };

  const handleOpenAddForDate = (date: Date) => {
    setQuickAddDate(date);
    setIsQuickAddOpen(true);
  };

  const renderContent = () => {
    switch (activeTab) {
      case 'today':
        return <TodayDashboard tasks={tasks} partnerWeekend={partnerWeekend} />;
      case 'week':
        return <WeeklyPlanner tasks={tasks} onAddTaskToDate={handleOpenAddForDate} />;
      case 'stats':
        return <Stats tasks={tasks} />;
      case 'setup':
        return (
          <div className="p-2 space-y-6 animate-in fade-in duration-500">
            <h2 className="text-3xl font-black text-slate-800">הגדרות</h2>
            <div className="glass p-8 rounded-[2.5rem] space-y-8 border-none bg-white">
              <div className="flex justify-between items-center">
                <div>
                  <h4 className="font-bold text-slate-800 text-lg">סופ"ש זוגי</h4>
                  <p className="text-sm text-slate-400 font-semibold">מתעדף זמן איכות עם בת הזוג</p>
                </div>
                <button 
                  onClick={() => setPartnerWeekend(!partnerWeekend)}
                  className={`w-16 h-9 rounded-full transition-all relative ${partnerWeekend ? 'bg-rose-400' : 'bg-slate-100'}`}
                >
                  <div className={`absolute top-1 w-7 h-7 bg-white rounded-full shadow-md transition-all ${partnerWeekend ? 'right-8' : 'right-1'}`} />
                </button>
              </div>
            </div>
            <div className="glass p-8 rounded-[2.5rem] border-none bg-white">
              <h4 className="font-black text-xs text-slate-300 uppercase tracking-widest mb-8">מאגר משימות מהבית</h4>
              <div className="space-y-4">
                 {['עיצוב אפליקציה', 'כתיבת תוכן', 'בדיקת קוד'].map(t => (
                   <div key={t} className="p-5 bg-slate-50 rounded-2xl border border-slate-100 flex justify-between items-center group active:scale-[0.98] transition-all">
                      <span className="text-sm font-bold text-slate-700">{t}</span>
                      <Target size={18} className="text-indigo-400" />
                   </div>
                 ))}
              </div>
            </div>
          </div>
        );
      default:
        return <TodayDashboard tasks={tasks} partnerWeekend={partnerWeekend} />;
    }
  };

  return (
    <div className="max-w-md mx-auto h-screen relative bg-slate-50 flex flex-col pt-8 px-5 overflow-hidden" dir="rtl">
      <div className="flex-1 overflow-y-auto no-scrollbar">
        {renderContent()}
      </div>

      <QuickAdd 
        onAdd={addTask} 
        isOpenExternal={isQuickAddOpen} 
        onCloseExternal={() => setIsQuickAddOpen(false)} 
        defaultDate={quickAddDate}
      />

      <nav className="fixed bottom-0 left-0 right-0 h-28 glass-dark z-50 px-8 flex justify-between items-center max-w-md mx-auto rounded-t-[3rem]">
        <button onClick={() => setActiveTab('today')} className={`flex flex-col items-center gap-2 transition-all ${activeTab === 'today' ? 'text-indigo-600' : 'text-slate-300'}`}>
          <LayoutGrid size={24} strokeWidth={activeTab === 'today' ? 3 : 2} />
          <span className="text-[11px] font-black uppercase tracking-widest">היום</span>
        </button>
        <button onClick={() => setActiveTab('week')} className={`flex flex-col items-center gap-2 transition-all ${activeTab === 'week' ? 'text-indigo-600' : 'text-slate-300'}`}>
          <Calendar size={24} strokeWidth={activeTab === 'week' ? 3 : 2} />
          <span className="text-[11px] font-black uppercase tracking-widest">תכנון</span>
        </button>
        <button onClick={() => setActiveTab('setup')} className={`flex flex-col items-center gap-2 transition-all ${activeTab === 'setup' ? 'text-indigo-600' : 'text-slate-300'}`}>
          <Target size={24} strokeWidth={activeTab === 'setup' ? 3 : 2} />
          <span className="text-[11px] font-black uppercase tracking-widest">הגדרות</span>
        </button>
        <button onClick={() => setActiveTab('stats')} className={`flex flex-col items-center gap-2 transition-all ${activeTab === 'stats' ? 'text-indigo-600' : 'text-slate-300'}`}>
          <BarChart3 size={24} strokeWidth={activeTab === 'stats' ? 3 : 2} />
          <span className="text-[11px] font-black uppercase tracking-widest">נתונים</span>
        </button>
      </nav>
    </div>
  );
};

export default App;
