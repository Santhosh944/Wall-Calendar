import { format, isToday, isSameDay } from 'date-fns';
import { holidays } from '../constants/holidays';

export const formatDateKey = (date: Date): string => {
  return format(date, 'yyyy-MM-dd');
};

export const getHoliday = (date: Date) => {
  const dateKey = formatDateKey(date);
  return holidays.find(h => h.date === dateKey);
};

export { isToday, isSameDay };
