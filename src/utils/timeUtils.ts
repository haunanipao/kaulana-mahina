export type TimeFormat = '12' | '24';

export function formatTime(time: string | null | undefined, mode: TimeFormat = '12'): string {
  if (!time || time === '--:--') return '--:--';
  if (mode === '24') return time;
  const [hours, minutes] = time.split(':');
  const hour = Number(hours);
  return (hour % 12 || 12) + ':' + minutes + (hour >= 12 ? ' PM' : ' AM');
}
