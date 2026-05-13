export const formatDate = (timestamp: number): string => {
  const date = new Date(timestamp);
  return date.toLocaleDateString('es-ES', {
    day: '2-digit',
    month: '2-digit',
    year: 'numeric',
    hour: '2-digit',
    minute: '2-digit',
  });
};

export const calculateStreak = (completedAtTimestamps: number[]): number => {
  if (completedAtTimestamps.length === 0) return 0;

  // Get unique dates (normalized to start of day)
  const uniqueDates = Array.from(new Set(
    completedAtTimestamps.map(ts => new Date(ts).setHours(0, 0, 0, 0))
  )).sort((a, b) => b - a); // Sort descending

  const today = new Date().setHours(0, 0, 0, 0);
  const yesterday = today - 86400000;

  // If no task completed today AND no task completed yesterday, streak is 0
  if (uniqueDates[0] !== today && uniqueDates[0] !== yesterday) {
    return 0;
  }

  let streak = 0;
  let currentDate = uniqueDates[0] === today ? today : yesterday;

  for (const date of uniqueDates) {
    if (date === currentDate) {
      streak++;
      currentDate -= 86400000;
    } else if (date < currentDate) {
      break;
    }
  }

  return streak;
};
