import { useState } from 'react';
import { useNavigate } from '@tanstack/react-router';
import { CalendarDays, Users, ArrowRight } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { tr, type Locale, stayNights } from '@/lib/hotel';

export function StaySearch({
  locale,
  initialArrival = '',
  initialDeparture = '',
  initialGuests = 2,
  compact = false,
  room = '',
}: {
  locale: Locale;
  initialArrival?: string;
  initialDeparture?: string;
  initialGuests?: number;
  compact?: boolean;
  room?: string;
}) {
  const navigate = useNavigate();
  const [arrival, setArrival] = useState(initialArrival);
  const [departure, setDeparture] = useState(initialDeparture);
  const [guests, setGuests] = useState(String(initialGuests));
  const [error, setError] = useState('');

  return (
    <form
      className={`stay-search ${compact ? 'compact' : ''}`}
      onSubmit={(event) => {
        event.preventDefault();
        try {
          stayNights(arrival, departure);
          setError('');
          void navigate({
            to: '/$lang/reserva',
            params: { lang: locale },
            search: {
              arrival,
              departure,
              guests: Number(guests),
              ...(room ? { room } : {}),
            },
          });
        } catch {
          setError(
            tr(
              locale,
              'Elige una salida posterior a la llegada (máximo 60 noches).',
              'Choose a departure after arrival (up to 60 nights).',
            ),
          );
        }
      }}
    >
      <label className="search-field">
        <span>
          <CalendarDays size={16} />
          {tr(locale, 'Llegada', 'Check-in')}
        </span>
        <input
          required
          type="date"
          aria-label={tr(locale, 'Fecha de llegada', 'Check-in date')}
          value={arrival}
          onChange={(event) => setArrival(event.target.value)}
        />
      </label>
      <label className="search-field">
        <span>
          <CalendarDays size={16} />
          {tr(locale, 'Salida', 'Check-out')}
        </span>
        <input
          required
          type="date"
          min={arrival || undefined}
          aria-label={tr(locale, 'Fecha de salida', 'Check-out date')}
          value={departure}
          onChange={(event) => setDeparture(event.target.value)}
        />
      </label>
      <div className="search-field">
        <label htmlFor="stay-guests">
          <Users size={16} />
          {tr(locale, 'Huéspedes', 'Guests')}
        </label>
        <Select value={guests} onValueChange={setGuests}>
          <SelectTrigger id="stay-guests" className="search-select">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <SelectItem value={String(n)} key={n}>
                {n} {tr(locale, n === 1 ? 'huésped' : 'huéspedes', n === 1 ? 'guest' : 'guests')}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <button className="button-primary" type="submit">
        {tr(locale, 'Ver disponibilidad', 'Check availability')}
        <ArrowRight size={18} />
      </button>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
    </form>
  );
}
