export interface FormattedTimestamp {
  date: string;
  time: string;
  full: string;
}

/**
 * Parses SQLite UTC timestamps ("YYYY-MM-DD HH:MM:SS") or ISO strings
 * and formats them into IST date and time strings for the admin portal.
 */
export function formatPostedTimestamp(value?: string | null): FormattedTimestamp {
  if (!value) {
    return { date: '—', time: '', full: '—' };
  }

  // SQLite CURRENT_TIMESTAMP produces "YYYY-MM-DD HH:MM:SS" in UTC without a timezone marker
  const trimmed = value.trim();
  const normalized = /^\d{4}-\d{2}-\d{2} \d{2}:\d{2}:\d{2}$/.test(trimmed)
    ? `${trimmed.replace(' ', 'T')}Z`
    : trimmed;

  const parsed = new Date(normalized);
  if (isNaN(parsed.getTime())) {
    return { date: trimmed, time: '', full: trimmed };
  }

  const date = parsed.toLocaleDateString('en-IN', {
    day: '2-digit',
    month: 'short',
    year: 'numeric',
    timeZone: 'Asia/Kolkata',
  });

  const time = parsed.toLocaleTimeString('en-IN', {
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
    timeZone: 'Asia/Kolkata',
  });

  return {
    date,
    time,
    full: `${date}, ${time}`,
  };
}
