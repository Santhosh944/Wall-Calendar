import { useCalendarStore } from '../store/calendarStore';
import { 
  startOfMonth, 
  endOfMonth, 
  startOfWeek, 
  endOfWeek, 
  eachDayOfInterval, 
  isSameMonth, 
  isSameDay, 
  addMonths, 
  subMonths 
} from 'date-fns';

export const useCalendar = () => {
  const { currentDate, selectedDate, setSelectedDate, nextMonth, prevMonth } = useCalendarStore();

  const monthStart = startOfMonth(currentDate);
  const monthEnd = endOfMonth(monthStart);
  const startDate = startOfWeek(monthStart);
  const endDate = endOfWeek(monthEnd);

  const calendarDays = eachDayOfInterval({
    start: startDate,
    end: endDate,
  });

  return {
    currentDate,
    selectedDate,
    setSelectedDate,
    nextMonth,
    prevMonth,
    calendarDays,
    monthStart,
    isSameMonth,
    isSameDay
  };
};
