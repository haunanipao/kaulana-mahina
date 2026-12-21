import { expect, it } from 'vitest';
import { formatTime } from './timeUtils';

it.each([
  ['00:05', '12:05 AM'],
  ['07:09', '7:09 AM'],
  ['12:00', '12:00 PM'],
  ['21:14', '9:14 PM'],
])('displays %s in either clock format', (time, display) => {
  expect(formatTime(time)).toBe(display);
  expect(formatTime(time, '24')).toBe(time);
});
