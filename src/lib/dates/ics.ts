/** RFC 5545 iCalendar (.ics) helpers. */

export interface IcsEvent {
  uid: string;
  summary: string;
  description: string;
  location: string;
  startAt: string;
  endAt: string;
  url?: string;
}

/** Escape text per RFC 5545 (backslash, semicolon, comma, newline). */
export function escapeIcsText(text: string): string {
  return text
    .replace(/\\/g, '\\\\')
    .replace(/;/g, '\\;')
    .replace(/,/g, '\\,')
    .replace(/\r?\n/g, '\\n');
}

/** Convert an ISO datetime to the ICS UTC form `YYYYMMDDTHHMMSSZ`. */
export function toIcsUtc(isoString: string): string {
  const date = new Date(isoString);
  if (Number.isNaN(date.getTime())) {
    throw new Error(`Invalid date for ICS: ${isoString}`);
  }
  return date
    .toISOString()
    .replace(/[-:]/g, '')
    .replace(/\.\d{3}Z$/, 'Z');
}

/** Fold lines to at most 75 octets per RFC 5545 using CRLF + space. */
export function foldIcsLines(text: string): string {
  return text
    .split(/\r\n/)
    .map((line) => {
      if (line.length <= 75) return line;
      const chunks: string[] = [];
      let remaining = line;
      while (remaining.length > 75) {
        chunks.push(remaining.slice(0, 75));
        remaining = remaining.slice(75);
      }
      if (remaining) chunks.push(remaining);
      return chunks.join('\r\n ');
    })
    .join('\r\n');
}

/**
 * Build a complete `.ics` document for an event. `now` is injectable so
 * DTSTAMP is deterministic in tests.
 */
export function buildIcs(event: IcsEvent, now: Date = new Date()): string {
  const lines = [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Lollypop Preschool Bandung//The Journey to Tomorrow//EN',
    'CALSCALE:GREGORIAN',
    'BEGIN:VEVENT',
    `UID:${event.uid}`,
    `DTSTAMP:${toIcsUtc(now.toISOString())}`,
    `DTSTART:${toIcsUtc(event.startAt)}`,
    `DTEND:${toIcsUtc(event.endAt)}`,
    `SUMMARY:${escapeIcsText(event.summary)}`,
    `DESCRIPTION:${escapeIcsText(event.description)}`,
    `LOCATION:${escapeIcsText(event.location)}`,
  ];
  if (event.url) {
    lines.push(`URL:${escapeIcsText(event.url)}`);
  }
  lines.push('END:VEVENT', 'END:VCALENDAR');
  return `${foldIcsLines(lines.join('\r\n'))}\r\n`;
}

/** Trigger a browser download of an `.ics` file. */
export function downloadIcs(icsContent: string, filename: string): void {
  const blob = new Blob([icsContent], { type: 'text/calendar;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const anchor = document.createElement('a');
  anchor.href = url;
  anchor.download = filename;
  document.body.appendChild(anchor);
  anchor.click();
  anchor.remove();
  URL.revokeObjectURL(url);
}

/** A Google Calendar "add" URL, a no-download complement to the .ics file. */
export function googleCalendarUrl(event: IcsEvent): string {
  const params = new URLSearchParams({
    action: 'TEMPLATE',
    text: event.summary,
    dates: `${toIcsUtc(event.startAt)}/${toIcsUtc(event.endAt)}`,
    details: event.description,
    location: event.location,
  });
  if (event.url) params.set('sprop', event.url);
  return `https://calendar.google.com/calendar/render?${params.toString()}`;
}
