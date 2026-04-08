import React from 'react';
import { format } from 'date-fns';
import { monthNames } from '../constants/monthNames';

interface CalendarHeaderProps {
  currentDate: Date;
  onPrev: () => void;
  onNext: () => void;
}

const CalendarHeader: React.FC<CalendarHeaderProps> = ({ 
  currentDate, 
  onPrev, 
  onNext 
}) => {
  return (
    <div className="flex items-center justify-between px-8 py-6 bg-white">
      <div className="flex items-baseline gap-4">
        <h1 className="text-4xl font-black tracking-tight text-gray-900">
          {monthNames[currentDate.getMonth()]}
        </h1>
        <span className="text-2xl font-light text-gray-400">
          {format(currentDate, 'yyyy')}
        </span>
      </div>
      
      <div className="flex gap-2">
        <button 
          onClick={onPrev}
          className="p-3 hover:bg-gray-100 rounded-full transition-colors border border-gray-200"
          aria-label="Previous month"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 19l-7-7 7-7" />
          </svg>
        </button>
        <button 
          onClick={onNext}
          className="p-3 hover:bg-gray-100 rounded-full transition-colors border border-gray-200"
          aria-label="Next month"
        >
          <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
          </svg>
        </button>
      </div>
    </div>
  );
};

export default CalendarHeader;
