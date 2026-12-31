import { useState, type FormEvent } from 'react';
import { MessageCircle } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { stayNights, tr, whatsappLink, type Locale } from '@/lib/hotel';

/**
 * La Habitación Familiar es la única que se consulta y confirma por WhatsApp,
 * porque el hotel tiene pocas unidades familiares. Las demás habitaciones
 * mantienen la reserva y el pago en línea.
 */
export function FamiliarWhatsApp({
  locale,
  initialArrival = '',
  initialDeparture = '',
  initialGuests = 2,
  variant = 'full',
}: {
  locale: Locale;
  initialArrival?: string;
  initialDeparture?: string;
  initialGuests?: number;
  variant?: 'full' | 'compact';
}) {
  const [arrival, setArrival] = useState(initialArrival);
  const [departure, setDeparture] = useState(initialDeparture);
  const [guests, setGuests] = useState(String(Math.min(4, Math.max(1, initialGuests))));
  const [error, setError] = useState('');

  const messageFor = (checkIn: string, checkOut: string, count: number) => {
    const dates = checkIn && checkOut
      ? tr(locale, ` para el ${checkIn} al ${checkOut}`, ` from ${checkIn} to ${checkOut}`)
      : '';
    const people = tr(
      locale,
      ` para ${count} ${count === 1 ? 'huésped' : 'huéspedes'}`,
      ` for ${count} ${count === 1 ? 'guest' : 'guests'}`,
    );
    return tr(
      locale,
      `Hola Chikan Hoteles, quiero consultar y confirmar la Habitación Familiar${dates}${people}.`,
      `Hello Chikan Hoteles, I would like to check and confirm the Family Room${dates}${people}.`,
    );
  };

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    try {
      stayNights(arrival, departure);
      setError('');
      window.open(
        whatsappLink(messageFor(arrival, departure, Number(guests))),
        '_blank',
        'noopener,noreferrer',
      );
    } catch {
      setError(
        tr(
          locale,
          'Elige una fecha de salida posterior a la llegada (máximo 60 noches).',
          'Choose a departure date after arrival (up to 60 nights).',
        ),
      );
    }
  }

  return (
    <div className={`familiar-whatsapp ${variant === 'compact' ? 'compact' : ''}`}>
      <div className="familiar-whatsapp-head">
        <MessageCircle size={20} aria-hidden="true" />
        <div>
          <span className="eyebrow">{tr(locale, 'HABITACIÓN FAMILIAR', 'FAMILY ROOM')}</span>
          <strong>{tr(locale, 'Solo se consulta y confirma por WhatsApp', 'Only checked and confirmed via WhatsApp')}</strong>
        </div>
      </div>
      <p>
        {tr(
          locale,
          'La Habitación Familiar es la única que se consulta por WhatsApp, porque contamos con pocas unidades familiares. Las demás habitaciones se reservan y pagan en línea.',
          'The Family Room is the only room consulted through WhatsApp, because we have few family units. All other rooms are booked and paid online.',
        )}
      </p>
      {variant === 'full' ? (
        <form className="familiar-whatsapp-form" onSubmit={handleSubmit}>
          <label>
            {tr(locale, 'Llegada', 'Check-in')}
            <input
              required
              type="date"
              value={arrival}
              onChange={(event) => setArrival(event.target.value)}
            />
          </label>
          <label>
            {tr(locale, 'Salida', 'Check-out')}
            <input
              required
              type="date"
              min={arrival || undefined}
              value={departure}
              onChange={(event) => setDeparture(event.target.value)}
            />
          </label>
          <div className="familiar-whatsapp-guests">
            <label htmlFor="family-guests">{tr(locale, 'Huéspedes', 'Guests')}</label>
            <Select value={guests} onValueChange={setGuests}>
              <SelectTrigger id="family-guests">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                {[1, 2, 3, 4].map((n) => (
                  <SelectItem value={String(n)} key={n}>
                    {n} {tr(locale, n === 1 ? 'huésped' : 'huéspedes', n === 1 ? 'guest' : 'guests')}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>
          {error && (
            <p className="form-error" role="alert">
              {error}
            </p>
          )}
          <button className="button-primary" type="submit">
            <MessageCircle size={18} aria-hidden="true" />
            {tr(locale, 'Consultar y confirmar por WhatsApp', 'Check and confirm via WhatsApp')}
          </button>
        </form>
      ) : (
        <a
          className="button-primary"
          href={whatsappLink(messageFor(initialArrival, initialDeparture, initialGuests))}
          target="_blank"
          rel="noreferrer"
        >
          <MessageCircle size={18} aria-hidden="true" />
          {tr(locale, 'Consultar Habitación Familiar por WhatsApp', 'Check the Family Room on WhatsApp')}
        </a>
      )}
    </div>
  );
}
