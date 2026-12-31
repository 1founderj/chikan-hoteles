export const TERRACE_OPEN_MINUTES = 9 * 60;
export const TERRACE_CLOSE_MINUTES = 22 * 60;
export const TERRACE_MAX_HOURS = 5;
export const TERRACE_MAX_PEOPLE = 40;

/** Valida el horario de la terraza: de 09:00 a 22:00 y hasta 5 horas por reserva. */
export function terraceHours(startTime: string, hours: number) {
  const match = /^(\d{2}):(\d{2})$/.exec(startTime);
  if (!match) return null;
  const h = Number(match[1]);
  const m = Number(match[2]);
  if (!Number.isInteger(h) || !Number.isInteger(m) || h > 23 || m > 59) return null;
  if (!Number.isInteger(hours) || hours < 1 || hours > TERRACE_MAX_HOURS) return null;
  const start = h * 60 + m;
  const end = start + hours * 60;
  if (start < TERRACE_OPEN_MINUTES || end > TERRACE_CLOSE_MINUTES) return null;
  const pad = (value: number) => String(value).padStart(2, '0');
  return { start, end, endLabel: `${pad(Math.floor(end / 60))}:${pad(end % 60)}` };
}

// Entrada con bebida propia: S/ 20 por persona de 1 a 4 personas y S/ 15 de 5 a 40.
// Si el cliente consume del bar, la entrada es gratuita (1 drink de cortesía por persona).
export const TERRACE_ENTRY_SMALL_CENTS = 2000;
export const TERRACE_ENTRY_LARGE_CENTS = 1500;

export function terraceEntryRate(people: number) {
  return people >= 5 ? TERRACE_ENTRY_LARGE_CENTS : TERRACE_ENTRY_SMALL_CENTS;
}

export function terraceEntryTotal(people: number) {
  return Math.max(0, Math.trunc(people)) * terraceEntryRate(people);
}
