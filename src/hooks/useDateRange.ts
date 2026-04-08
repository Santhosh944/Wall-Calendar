import { useState } from 'react';
import { isWithinInterval, startOfDay, endOfDay } from 'date-fns';

export const useDateRange = () => {
  const [range, setRange] = useState<{ start: Date | null; end: Date | null }>({
    start: null,
    end: null
  });

  const isInRange = (date: Date) => {
    if (!range.start || !range.end) return false;
    return isWithinInterval(date, {
      start: startOfDay(range.start),
      end: endOfDay(range.end)
    });
  };

  return {
    range,
    setRange,
    isInRange
  };
};
