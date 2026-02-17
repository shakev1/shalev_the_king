
import React, { useState, useEffect, useRef } from 'react';
import { Task, Category } from '../types';
import { getWeekDates } from '../utils/timeUtils';
import { 
  parseISO, 
  isSameDay, 
  format, 
  startOfMonth, 
  endOfMonth, 
  eachDayOfInterval, 
  startOfWeek, 
  endOfWeek,
  isSameMonth,
  addMonths,
  subMonths
} from 'date-fns';
import { he } from 'date-fns/locale';
import { CATEGORY_COLORS, DAY_NAMES_HEB, CATEGORY_LABELS } from '../constants.tsx';
import { Target, ChevronRight, ChevronLeft, Calendar as CalendarIcon, ListTodo, Plus } from 'lucide-react';

interface WeeklyPlannerProps {
  tasks: Task[];
  onAddTaskToDate?: (date: Date) => void;
}

export const WeeklyPlanner: React.FC<WeeklyPlannerProps> = ({ tasks, onAddTaskToDate }) => {
  const [viewMode, setViewMode] = useState<'week' | 'month'>('week');
  const [currentMonth, setCurrentMonth] = useState(new Date());
  const [selectedDate, setSelectedDate] = useState<Date>(new Date());
  
  const weekDates = getWeekDates(new Date());
  const hours = Array.from({ length: 24 }, (_, i) => i);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const HOUR_HEIGHT = 70;

  useEffect(() => {
    if (viewMode === 'week' && scrollContainerRef.current) {
      const now = new Date();
      const currentHour = now.getHours();
      const scrollPos = Math.max(0, (currentHour * HOUR_HEIGHT) - 100);
      scrollContainerRef.current.scrollTo({ top: scrollPos, behavior: 'smooth' });
    }
  }, [viewMode]);

  const monthStart = startOfMonth(currentMonth);
  const monthEnd = endOfMonth(monthStart);
  const calendarStart = startOfWeek(monthStart, { weekStartsOn: 0 }); 
  const calendarEnd = endOfWeek(monthEnd, { weekStartsOn: 0 });
  const calendarDays = eachDayOfInterval({ start: calendarStart, end: calendarEnd });

  const tasksForSelectedDate = tasks
    .filter(t => isSameDay(parseISO(t.startTime), selectedDate))
    .sort((a, b) => a.startTime.localeCompare(b.startTime));

  const renderWeekView = () => (
    <div className="flex-1 flex flex-col glass rounded-[2.5rem] bg-white shadow-sm overflow-hidden border-none mt-2">
      <div className="flex border-b border-slate-50 bg-white/80 backdrop-blur-md z-40">
        <div className="w-14 shrink-0" />
        <div className="flex flex-1 min-w-[700px]">
          {weekDates.map((date, i) => (
            <div key={i} className={`flex-1 py-4 flex flex-col items-center justify-center border-l border-slate-50 last:border-l-0 ${isSameDay(date, new Date()) ? 'bg-indigo-50/20' : ''}`}>
              <span className={`text-[10px] font-black uppercase tracking-tighter ${isSameDay(date, new Date()) ? 'text-indigo-600' : 'text-slate-400'}`}>
                {DAY_NAMES_HEB[i]}
              </span>
              <span className={`text-sm font-black mt-1 ${isSameDay(date, new Date()) ? 'text-indigo-600' : 'text-slate-700'}`}>
                {format(date, 'd')}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div ref={scrollContainerRef} className="flex-1 overflow-auto no-scrollbar relative">
        <div className="flex min-w-[700px] relative" style={{ height: `${24 * HOUR_HEIGHT}px` }}>
          <div className="w-14 shrink-0 border-l border-slate-50 bg-white/95 backdrop-blur-md sticky right-0 z-30">
            {hours.map(h => (
              <div key={h} className="text-[10px] font-black text-slate-200 flex items-start justify-center pt-2" style={{ height: `${HOUR_HEIGHT}px` }}>
                {h.toString().padStart(2, '0')}:00
              </div>
            ))}
          </div>

          <div className="flex-1 flex relative">
            <div className="absolute inset-0 pointer-events-none z-10">
              {hours.map(h => (
                <div key={h} className="border-b border-slate-50 w-full" style={{ height: `${HOUR_HEIGHT}px` }} />
              ))}
            </div>

            {weekDates.map((date, i) => {
              const dayTasks = tasks.filter(t => isSameDay(parseISO(t.startTime), date));
              return (
                <div key={i} className={`flex-1 border-l border-slate-50 last:border-l-0 relative ${isSameDay(date, new Date()) ? 'bg-indigo-50/5' : ''}`}>
                  {dayTasks.map(task => {
                    const startTime = parseISO(task.startTime);
                    const startH = startTime.getHours();
                    const startM = startTime.getMinutes();
                    const top = (startH * HOUR_HEIGHT) + (startM / 60 * HOUR_HEIGHT);
                    const height = Math.max(task.durationHours * HOUR_HEIGHT, 28);

                    return (
                      <div
                        key={task.id}
                        style={{ top: `${top + 1}px`, height: `${height - 2}px` }}
                        className={`absolute left-1 right-1 rounded-xl border p-2 overflow-hidden text-[10px] font-bold leading-tight cursor-pointer transition-all z-20 shadow-sm ${CATEGORY_COLORS[task.category]} hover:scale-[1.02]`}
                        onClick={() => {
                          setSelectedDate(date);
                          setViewMode('month'); 
                        }}
                      >
                        <div className="truncate">{task.title}</div>
                      </div>
                    );
                  })}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </div>
  );

  const renderMonthView = () => (
    <div className="flex-1 flex flex-col space-y-4 animate-in fade-in duration-300">
      <div className="flex justify-between items-center px-4 py-2 glass rounded-3xl bg-white border-none shadow-sm">
        <button onClick={() => setCurrentMonth(subMonths(currentMonth, 1))} className="p-2 text-slate-400 hover:text-indigo-600 transition-colors">
          <ChevronRight size={20} />
        </button>
        <span className="font-black text-slate-800">{format(currentMonth, 'MMMM yyyy', { locale: he })}</span>
        <button onClick={() => setCurrentMonth(addMonths(currentMonth, 1))} className="p-2 text-slate-400 hover:text-indigo-600 transition-colors">
          <ChevronLeft size={20} />
        </button>
      </div>

      <div className="glass rounded-[2rem] bg-white p-4 border-none shadow-sm overflow-hidden">
        <div className="grid grid-cols-7 gap-1 mb-2">
          {['א', 'ב', 'ג', 'ד', 'ה', 'ו', 'ש'].map(d => (
            <div key={d} className="text-center text-[10px] font-black text-slate-300 py-2 uppercase">{d}</div>
          ))}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {calendarDays.map((date, i) => {
            const isToday = isSameDay(date, new Date());
            const isSelected = isSameDay(date, selectedDate);
            const inMonth = isSameMonth(date, currentMonth);
            const hasTasks = tasks.some(t => isSameDay(parseISO(t.startTime), date));

            return (
              <button
                key={i}
                onClick={() => setSelectedDate(date)}
                className={`
                  relative h-12 flex flex-col items-center justify-center rounded-xl transition-all
                  ${!inMonth ? 'opacity-20' : 'opacity-100'}
                  ${isSelected ? 'bg-indigo-600 text-white shadow-lg scale-105 z-10' : isToday ? 'bg-indigo-50 text-indigo-600 font-black' : 'hover:bg-slate-50'}
                `}
              >
                <span className="text-xs font-bold">{format(date, 'd')}</span>
                {hasTasks && (
                  <div className={`w-1 h-1 rounded-full mt-1 ${isSelected ? 'bg-white' : 'bg-indigo-400'}`} />
                )}
              </button>
            );
          })}
        </div>
      </div>

      <div className="glass rounded-[2.5rem] bg-white p-6 border-none shadow-sm space-y-4 animate-in slide-in-from-bottom-5">
        <div className="flex justify-between items-center mb-2">
          <h4 className="font-black text-slate-800 text-lg">
            {isSameDay(selectedDate, new Date()) ? 'היום' : format(selectedDate, 'EEEE, d בMMMM', { locale: he })}
          </h4>
          <button 
            onClick={() => onAddTaskToDate?.(selectedDate)}
            className="w-10 h-10 bg-slate-800 text-white rounded-full flex items-center justify-center shadow-md active:scale-90 transition-transform"
          >
            <Plus size={20} />
          </button>
        </div>

        {tasksForSelectedDate.length === 0 ? (
          <div className="py-10 text-center text-slate-300">
            <CalendarIcon size={32} className="mx-auto mb-2 opacity-50" />
            <p className="text-sm font-semibold">אין תכניות ליום זה</p>
          </div>
        ) : (
          <div className="space-y-3">
            {tasksForSelectedDate.map(task => (
              <div key={task.id} className={`p-4 rounded-2xl border-none ${CATEGORY_COLORS[task.category]} flex justify-between items-center shadow-sm`}>
                <div>
                  <div className="text-xs font-black uppercase opacity-60 mb-1">{CATEGORY_LABELS[task.category]}</div>
                  <div className="text-sm font-bold text-slate-800">{task.title}</div>
                  <div className="text-[10px] font-bold opacity-50 mt-1">{format(parseISO(task.startTime), 'HH:mm')} • {task.durationHours} שעות</div>
                </div>
                {task.incomePerSlot && <span className="text-sm font-black text-emerald-600">₪{task.incomePerSlot}</span>}
              </div>
            ))}
          </div>
        )}

        <div className="pt-4 border-t border-slate-50">
          <div className="flex items-center gap-2 mb-3">
            <ListTodo size={16} className="text-slate-400" />
            <span className="text-xs font-black text-slate-400 uppercase tracking-widest">משימות ומטרות</span>
          </div>
          <div className="space-y-2">
            {tasksForSelectedDate.length > 0 ? (
              <p className="text-xs text-slate-500 font-medium italic">השלמת אירועי הלו"ז הם המטרה המרכזית שלך להיום.</p>
            ) : (
              <div className="p-4 bg-slate-50 rounded-2xl text-[11px] font-bold text-slate-400 border border-dashed border-slate-200 text-center">
                לחץ על הפלוס כדי להוסיף מטרה או אירוע
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <div className="flex flex-col h-full overflow-hidden pb-32 animate-in fade-in duration-500">
      <div className="px-1 mb-5 flex justify-between items-end">
        <div>
          <h2 className="text-3xl font-black text-slate-800 tracking-tight">תכנון</h2>
          <div className="flex bg-slate-100 p-1 rounded-2xl mt-2 w-fit">
            <button 
              onClick={() => setViewMode('week')}
              className={`px-4 py-1.5 rounded-xl text-[11px] font-black transition-all ${viewMode === 'week' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-400'}`}
            >
              שבועי
            </button>
            <button 
              onClick={() => setViewMode('month')}
              className={`px-4 py-1.5 rounded-xl text-[11px] font-black transition-all ${viewMode === 'month' ? 'bg-white shadow-sm text-indigo-600' : 'text-slate-400'}`}
            >
              חודשי
            </button>
          </div>
        </div>
        
        {viewMode === 'week' && (
          <button 
            onClick={() => {
              const todayIndex = weekDates.findIndex(date => isSameDay(date, new Date()));
              if (todayIndex !== -1 && scrollContainerRef.current) {
                scrollContainerRef.current.scrollTo({ left: todayIndex * 100, behavior: 'smooth' });
              }
            }}
            className="p-2.5 bg-indigo-50 text-indigo-600 rounded-2xl font-black text-[11px] uppercase tracking-widest flex items-center gap-1.5 transition-all hover:bg-indigo-100"
          >
            <Target size={14} />
            היום
          </button>
        )}
      </div>

      {viewMode === 'week' ? renderWeekView() : renderMonthView()}
    </div>
  );
};
