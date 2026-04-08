import React from 'react';
import { format, isToday } from 'date-fns';
import { getHoliday } from '../utils/dateUtils';

interface DayCellProps {
  date: Date;
  isCurrentMonth: boolean;
  isSelected: boolean;
  hasNote: boolean;
  onClick: (date: Date) => void;
}

const DayCell: React.FC<DayCellProps> = ({ 
  date, 
  isCurrentMonth, 
  isSelected, 
  hasNote, 
  onClick 
}) => {
  const holiday = getHoliday(date);
  const today = isToday(date);

  return (
    <div 
      onClick={() => onClick(date)}
      className={`
        relative h-24 md:h-32 p-2 border-t border-r cursor-pointer transition-colors
        ${!isCurrentMonth ? 'bg-gray-50 text-gray-400' : 'bg-white text-gray-800'}
        ${isSelected ? 'ring-2 ring-blue-500 z-10' : 'hover:bg-blue-50'}
      `}
    >
      <div className="flex justify-between items-start">
        <span className={`
          text-lg font-medium w-8 h-8 flex items-center justify-center rounded-full
          ${today ? 'bg-blue-600 text-white' : ''}
        `}>
          {format(date, 'd')}
        </span>
        {hasNote && (
          <div className="w-2 h-2 bg-amber-400 rounded-full" title="Has notes" />
        )}
      </div>
      
      {holiday && (
        <div className="absolute bottom-2 left-2 right-2 text-[10px] md:text-xs text-red-500 font-medium truncate">
          {holiday.name}
        </div>
      )}
    </div>
  );
};

export default DayCell;
