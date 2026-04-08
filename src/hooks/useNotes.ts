import { useCalendarStore } from '../store/calendarStore';
import { format } from 'date-fns';

export const useNotes = () => {
  const { notes, setNote, selectedDate } = useCalendarStore();

  const getNoteForDate = (date: Date) => {
    const key = format(date, 'yyyy-MM-dd');
    return notes[key] || '';
  };

  const saveSelectedDateNote = (note: string) => {
    if (selectedDate) {
      const key = format(selectedDate, 'yyyy-MM-dd');
      setNote(key, note);
    }
  };

  return {
    getNoteForDate,
    saveSelectedDateNote,
    currentNote: selectedDate ? getNoteForDate(selectedDate) : ''
  };
};
