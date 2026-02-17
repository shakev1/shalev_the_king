
import React from 'react';
import { Task } from '../types';
import { BarChart, Bar, XAxis, Tooltip, ResponsiveContainer, Cell } from 'recharts';
import { DAY_NAMES_HEB } from '../constants.tsx';
import { isSameDay, parseISO, subDays } from 'date-fns';

interface StatsProps {
  tasks: Task[];
}

export const Stats: React.FC<StatsProps> = ({ tasks }) => {
  const data = DAY_NAMES_HEB.map((day, i) => {
    const targetDate = subDays(new Date(), 6 - i);
    const income = tasks.filter(t => isSameDay(parseISO(t.startTime), targetDate)).reduce((sum, t) => sum + (t.incomePerSlot || 0), 0);
    return { name: day, income };
  });

  const totalWeekly = data.reduce((sum, d) => sum + d.income, 0);

  return (
    <div className="space-y-6 pb-32 animate-in fade-in duration-500">
      <header className="px-1">
        <h2 className="text-3xl font-black text-slate-800 tracking-tight">נתונים</h2>
        <p className="text-slate-400 text-sm font-semibold">סיכום 7 הימים האחרונים</p>
      </header>

      <div className="grid grid-cols-2 gap-4">
        <div className="glass p-6 rounded-[2.5rem] border-none bg-white">
          <p className="text-[11px] text-slate-400 font-black uppercase tracking-widest mb-1">סה"כ הכנסות</p>
          <p className="text-2xl font-black text-emerald-500">₪{totalWeekly}</p>
        </div>
        <div className="glass p-6 rounded-[2.5rem] border-none bg-white">
          <p className="text-[11px] text-slate-400 font-black uppercase tracking-widest mb-1">ממוצע ליום</p>
          <p className="text-2xl font-black text-indigo-500">₪{Math.round(totalWeekly / 7)}</p>
        </div>
      </div>

      <div className="glass p-8 rounded-[2.5rem] h-[320px] border-none bg-white shadow-sm">
        <h3 className="text-xs font-black text-slate-300 uppercase tracking-widest mb-8">גרף הכנסות שבועי</h3>
        <ResponsiveContainer width="100%" height="100%">
          <BarChart data={data}>
            <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{fill: '#94a3b8', fontSize: 11, fontWeight: '800'}} dy={10} />
            <Tooltip 
              cursor={{fill: '#f8fafc'}}
              contentStyle={{backgroundColor: '#ffffff', border: 'none', borderRadius: '20px', boxShadow: '0 20px 40px -10px rgba(0,0,0,0.1)', fontWeight: 'bold'}}
            />
            <Bar dataKey="income" radius={[10, 10, 10, 10]} barSize={28}>
              {data.map((entry, index) => (
                <Cell key={`cell-${index}`} fill={index === 6 ? '#10b981' : '#6366f1'} />
              ))}
            </Bar>
          </BarChart>
        </ResponsiveContainer>
      </div>

      <div className="glass p-8 rounded-[2.5rem] border-none bg-white shadow-sm">
        <h3 className="text-xs font-black text-slate-300 uppercase tracking-widest mb-8">מצב נוכחי</h3>
        <div className="space-y-6">
           {[
             { label: 'עומס עבודה', val: 65, color: 'bg-indigo-400' },
             { label: 'זמן איכות', val: 40, color: 'bg-rose-400' },
             { label: 'התאוששות גופנית', val: 85, color: 'bg-emerald-400' }
           ].map(item => (
             <div key={item.label}>
                <div className="flex justify-between text-[11px] mb-2 font-black">
                  <span className="text-slate-500 uppercase tracking-widest">{item.label}</span>
                  <span className="text-slate-800">{item.val}%</span>
                </div>
                <div className="h-1.5 bg-slate-50 rounded-full overflow-hidden">
                  <div className={`h-full ${item.color} rounded-full`} style={{ width: `${item.val}%` }} />
                </div>
             </div>
           ))}
        </div>
      </div>
    </div>
  );
};
