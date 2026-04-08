import React, { useState, useEffect } from 'react';
import { format } from 'date-fns';
import { useCalendarStore } from '../store/calendarStore';

const NotesPanel: React.FC = () => {
  const { selectedDate, notes, setNote } = useCalendarStore();
  const [localNote, setLocalNote] = useState('');

  useEffect(() => {
    if (selectedDate) {
      const key = format(selectedDate, 'yyyy-MM-dd');
      setLocalNote(notes[key] || '');
    }
  }, [selectedDate, notes]);

  const handleSave = () => {
    if (selectedDate) {
      const key = format(selectedDate, 'yyyy-MM-dd');
      setNote(key, localNote);
    }
  };

  if (!selectedDate) {
    return (
      <div className="h-full flex items-center justify-center p-8 text-gray-400 bg-gray-50 rounded-r-2xl border-l">
        <p className="text-center italic text-sm">Select a day to view or add editorial notes</p>
      </div>
    );
  }

  return (
    <div className="h-full flex flex-col bg-white rounded-r-2xl border-l shadow-2xl">
      <div className="p-6 border-b border-gray-100">
        <h3 className="text-xl font-bold text-gray-900">
          Notes for {format(selectedDate, 'MMMM d')}
        </h3>
        <p className="text-xs text-gray-500 mt-1 uppercase tracking-wider font-semibold">
          Editorial Queue
        </p>
      </div>

      <div className="flex-1 p-6">
        <textarea
          value={localNote}
          onChange={(e) => setLocalNote(e.target.value)}
          placeholder="Enter article ideas, events, or reminders..."
          className="w-full h-full resize-none border-none focus:ring-0 text-gray-700 placeholder-gray-300 text-lg leading-relaxed"
        />
      </div>

      <div className="p-6 bg-gray-50 border-t border-gray-100 flex justify-end">
        <button
          onClick={handleSave}
          className="px-6 py-2 bg-gray-900 text-white rounded-lg font-bold hover:bg-black transition-colors"
        >
          Save Changes
        </button>
      </div>
    </div>
  );
};

export default NotesPanel;
