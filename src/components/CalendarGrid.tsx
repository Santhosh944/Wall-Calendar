import React from 'react';
import { useCalendar } from '../hooks/useCalendar';
import { useCalendarStore } from '../store/calendarStore';
import { dayNamesShort } from '../constants/monthNames';
import DayCell from './DayCell';
import { format } from 'date-fns';

const CalendarGrid: React.FC = () => {
  const { calendarDays, monthStart, isSameMonth, isSameDay } = useCalendar();
  const { selectedDate, setSelectedDate, notes } = useCalendarStore();

  const handleDateClick = (date: Date) => {
    setSelectedDate(date);
  };

  return (
    <div className="flex-1 bg-white">
      <div className="grid grid-cols-7 bg-gray-100 border-b border-r">
        {dayNamesShort.map((day) => (
          <div key={day} className="py-3 text-center text-xs font-bold text-gray-400 uppercase tracking-widest">
            {day}
          </div>
        ))}
      </div>
      
      <div className="grid grid-cols-7 border-l">
        {calendarDays.map((day, i) => {
          const dateKey = format(day, 'yyyy-MM-dd');
          return (
            <DayCell
              key={i}
              date={day}
              isCurrentMonth={isSameMonth(day, monthStart)}
              isSelected={selectedDate ? isSameDay(day, selectedDate) : false}
              hasNote={!!notes[dateKey]}
              onClick={handleDateClick}
            />
          );
        })}
      </div>
    </div>
  );
};

export default CalendarGrid;
