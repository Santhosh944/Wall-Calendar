import { create } from 'zustand';
import { persist } from 'zustand/middleware';

interface CalendarState {
  currentDate: Date;
  selectedDate: Date | null;
  notes: Record<string, string>;
  setCurrentDate: (date: Date) => void;
  setSelectedDate: (date: Date | null) => void;
  setNote: (dateKey: string, note: string) => void;
  nextMonth: () => void;
  prevMonth: () => void;
}

export const useCalendarStore = create<CalendarState>()(
  persist(
    (set) => ({
      currentDate: new Date(),
      selectedDate: null,
      notes: {},
      setCurrentDate: (date) => set({ currentDate: date }),
      setSelectedDate: (date) => set({ selectedDate: date }),
      setNote: (dateKey, note) => 
        set((state) => ({
          notes: { ...state.notes, [dateKey]: note }
        })),
      nextMonth: () => 
        set((state) => {
          const next = new Date(state.currentDate);
          next.setMonth(next.getMonth() + 1);
          return { currentDate: next };
        }),
      prevMonth: () => 
        set((state) => {
          const prev = new Date(state.currentDate);
          prev.setMonth(prev.getMonth() - 1);
          return { currentDate: prev };
        }),
    }),
    {
      name: 'calendar-storage',
      //@ts-ignore - Date serialization handling
      partialize: (state) => ({ 
        ...state, 
        currentDate: state.currentDate.toISOString(),
        selectedDate: state.selectedDate?.toISOString(),
      }),
      //@ts-ignore - Date deserialization handling
      onRehydrateStorage: () => (state) => {
        if (state) {
          state.currentDate = new Date(state.currentDate);
          if (state.selectedDate) state.selectedDate = new Date(state.selectedDate);
        }
      }
    }
  )
);
