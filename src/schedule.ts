// Posts dated in the future are left out of the finished site. It's rebuilt every night, so they appear on their date.

/** Today's date in Utah, as YYYY-MM-DD. */
export const today = () => new Date().toLocaleDateString('en-CA', { timeZone: 'America/Denver' });

/** Whether a post's file has a date that hasn't come yet. */
export function isScheduled(source: string, now = today()) {
  const date = source.match(/^date:\s*(\S+)/m)?.[1];
  return date !== undefined && date > now;
}
