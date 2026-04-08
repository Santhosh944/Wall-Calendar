import React from 'react';
import CalendarHeader from './CalendarHeader';
import CalendarGrid from './CalendarGrid';
import HeroImage from './HeroImage';
import BindingDecor from './BindingDecor';
import NotesPanel from './NotesPanel';
import { useCalendarStore } from '../store/calendarStore';

const WallCalendar: React.FC = () => {
  const { currentDate, nextMonth, prevMonth } = useCalendarStore();

  return (
    <div className="w-full max-w-7xl flex flex-col md:flex-row gap-0 shadow-2xl rounded-2xl overflow-hidden bg-white border border-gray-200">
      {/* Calendar Side */}
      <div className="flex-1 flex flex-col min-w-0">
        <HeroImage month={currentDate.getMonth()} />
        <BindingDecor />
        <CalendarHeader 
          currentDate={currentDate} 
          onPrev={prevMonth} 
          onNext={nextMonth} 
        />
        <CalendarGrid />
      </div>

      {/* Notes Sidebar */}
      <div className="w-full md:w-96 flex-shrink-0">
        <NotesPanel />
      </div>
    </div>
  );
};

export default WallCalendar;
