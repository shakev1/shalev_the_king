
import { addDays, format, startOfWeek, addHours, isSameDay, parseISO, differenceInHours } from 'date-fns';

export const getWeekDates = (baseDate: Date) => {
  const start = startOfWeek(baseDate, { weekStartsOn: 1 });
  return Array.from({ length: 7 }, (_, i) => addDays(start, i));
};

export const formatTime = (date: Date) => format(date, 'HH:mm');
export const formatDate = (date: Date) => format(date, 'yyyy-MM-dd');

export const generateTimeSlots = () => {
  const slots = [];
  for (let i = 0; i < 24; i++) {
    slots.push(`${i.toString().padStart(2, '0')}:00`);
  }
  return slots;
};

export const calculateIncome = (tasks: any[]) => {
  return tasks.reduce((sum, task) => {
    if (task.category === 'Work' || task.category === 'Home Work') {
      return sum + (task.incomePerSlot || 0);
    }
    return sum;
  }, 0);
};

export const checkConflict = (tasks: any[], newTask: any) => {
  const start = parseISO(newTask.startTime);
  const end = addHours(start, newTask.durationHours);

  return tasks.some(task => {
    if (task.id === newTask.id) return false;
    const taskStart = parseISO(task.startTime);
    const taskEnd = addHours(taskStart, task.durationHours);
    return (start < taskEnd && end > taskStart);
  });
};
