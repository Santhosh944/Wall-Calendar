export const seasonLabels = {
  WINTER: 'Winter Season',
  SPRING: 'Spring Awakening',
  SUMMER: 'Summer Solstice',
  AUTUMN: 'Autumn Harvest'
};

export const getSeason = (month: number) => {
  if (month < 2 || month === 11) return 'WINTER';
  if (month < 5) return 'SPRING';
  if (month < 8) return 'SUMMER';
  return 'AUTUMN';
};
