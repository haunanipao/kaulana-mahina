/**
 * Helper to format 24h string (HH:mm) to 12h AM/PM format
 */
export const formatTime = (timeStr: string | null | undefined): string => {
  if (!timeStr || timeStr === "--:--") return "--:--";
  try {
    const [hours, minutes] = timeStr.split(':');
    const h = parseInt(hours);
    const ampm = h >= 12 ? 'PM' : 'AM';
    const h12 = h % 12 || 12;
    return `${h12}:${minutes} ${ampm}`;
  } catch (e) {
    return timeStr;
  }
};
