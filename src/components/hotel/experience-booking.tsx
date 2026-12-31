import { useState, type FormEvent } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { ArrowLeft, ArrowUpRight, MessageCircle } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { createExperienceReservation } from '@/lib/experience.functions';
import { type Locale, tr, whatsappLink, money } from '@/lib/hotel';
import { terraceEntryRate, terraceEntryTotal, terraceHours } from '@/lib/terrace';
import { BookingSteps } from './booking-steps';
import { CardPayment } from './card-payment';

type Receipt = {
  code: string;
  status: 'payment_pending';
  service: 'event' | 'rooftop';
  paymentMethod: 'izipay' | 'culqi';
  currency: 'PEN' | 'USD';
  amountCents: number | null;
  date: string;
  people: number;
  preview: boolean;
};

export function ExperienceBookingForm({ locale, kind }: { locale: Locale; kind: 'terrace' | 'event' }) {
  const send = useServerFn(createExperienceReservation);
  const service = kind === 'event' ? 'event' : 'rooftop';
  const serviceLabel = kind === 'event' ? tr(locale, 'Salón de eventos', 'Event venue') : tr(locale, 'Terraza / Rooftop', 'Terrace / Rooftop');
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [mode, setMode] = useState<'online' | 'space'>('online');
  const [drinkMode, setDrinkMode] = useState<'bar' | 'own'>('bar');
  const [date, setDate] = useState('');
  const [startTime, setStartTime] = useState('');
  const [hours, setHours] = useState(2);
  const [people, setPeople] = useState(2);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [notes, setNotes] = useState('');
  const [currency, setCurrency] = useState<'PEN' | 'USD'>('PEN');
  const [paymentMethod, setPaymentMethod] = useState<'izipay' | 'culqi'>('izipay');
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [error, setError] = useState('');

  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Lima' }).format(new Date());
  const methodLabel = paymentMethod === 'izipay' ? 'Izipay' : 'Culqi';
  const schedule = kind === 'terrace' ? terraceHours(startTime, hours) : null;
  const scheduleLabel = schedule ? `${startTime}–${schedule.endLabel} (${hours} h)` : '';
  const entryRate = terraceEntryRate(people);
  const totalCents = kind === 'terrace' ? (drinkMode === 'own' ? terraceEntryTotal(people) : 0) : null;
  const freeEntry = kind === 'terrace' && drinkMode === 'bar';

  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (result) => {
      setReceipt(result);
      setStep(2);
    },
    onError: (cause) => setError(cause instanceof Error ? cause.message : tr(locale, 'No se pudo registrar la reserva.', 'The reservation could not be registered.')),
  });

  function continueToReview(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (kind === 'terrace' && !terraceHours(startTime, hours)) {
      setError(
        tr(
          locale,
          'La terraza se reserva entre las 09:00 y las 22:00, con un máximo de 5 horas por reserva.',
          'The rooftop can be booked between 09:00 and 22:00, with a maximum of 5 hours per booking.',
        ),
      );
      return;
    }
    setError('');
    setStep(1);
  }

  function continueToPayment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutation.isPending) return;
    setError('');
    mutation.mutate({
      data: {
        service,
        date,
        people,
        currency,
        paymentMethod,
        firstName,
        lastName,
        email,
        phone,
        company,
        notes,
        ...(kind === 'terrace' ? { startTime, hours, drinkMode } : {}),
      },
    });
  }

  function spaceOnlyMessage() {
    const datePart = date ? tr(locale, ` para el ${date}`, ` for ${date}`) : '';
    const timePart = schedule
      ? tr(locale, ` de ${startTime} a ${schedule.endLabel} (${hours} h)`, ` from ${startTime} to ${schedule.endLabel} (${hours} h)`)
      : '';
    const peoplePart = tr(
      locale,
      ` para ${people} ${people === 1 ? 'persona' : 'personas'}`,
      ` for ${people} ${people === 1 ? 'person' : 'people'}`,
    );
    return tr(
      locale,
      `Hola Chikan Hoteles, quiero reservar apenas el espacio de la terraza${datePart}${timePart}${peoplePart}; traigo mi propia comida y bebidas.`,
      `Hello Chikan Hoteles, I would like to book the rooftop space only${datePart}${timePart}${peoplePart}; I will bring my own food and drinks.`,
    );
  }

  function openSpaceOnly(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError('');
    if (!date || date < today) {
      setError(tr(locale, 'Elige una fecha a partir de hoy.', 'Choose a date from today onward.'));
      return;
    }
    if (!terraceHours(startTime, hours)) {
      setError(
        tr(
          locale,
          'La terraza se reserva entre las 09:00 y las 22:00, con un máximo de 5 horas por reserva.',
          'The rooftop can be booked between 09:00 and 22:00, with a maximum of 5 hours per booking.',
        ),
      );
      return;
    }
    window.open(whatsappLink(spaceOnlyMessage()), '_blank', 'noopener,noreferrer');
  }

  return (
    <div className="inquiry-form">
      <h3>{kind === 'event' ? tr(locale, 'Reserva tu evento', 'Book your event') : tr(locale, 'Reserva la terraza', 'Book the rooftop')}</h3>
      <p>
        {kind === 'event'
          ? tr(locale, 'Completa tus datos, elige el método de pago y continúa a la tarjeta.', 'Complete your details, choose the payment method and continue to the card.')
          : mode === 'space'
            ? tr(
                locale,
                '¿Solo necesitas el espacio? Trae tu propia comida y bebidas y coordina por WhatsApp; no se paga en línea.',
                'Only need the space? Bring your own food and drinks and coordinate on WhatsApp; no online payment.',
              )
            : tr(
                locale,
                'Reserva con el servicio del hotel: entrada gratis si consumes del bar (incluye 1 drink de cortesía por persona) o paga entrada de S/ 20 por persona (1 a 4) / S/ 15 por persona (5 a 40) si traes tu propia bebida. Hasta 5 horas entre las 09:00 y 22:00.',
                'Book with hotel service: free entry if you consume from the bar (includes 1 complimentary drink per person) or pay an entry fee of S/ 20 per person (1 to 4) / S/ 15 per person (5 to 40) if you bring your own drink. Up to 5 hours between 09:00 and 22:00.',
              )}
      </p>

      {kind === 'terrace' && (
        <div className="booking-mode" role="group" aria-label={tr(locale, 'Tipo de reserva', 'Booking type')}>
          <button
            type="button"
            className={mode === 'online' ? 'selected' : ''}
            aria-pressed={mode === 'online'}
            onClick={() => {
              setMode('online');
              setStep(0);
              setReceipt(null);
              setError('');
            }}
          >
            <strong>{tr(locale, 'Reservar con servicio', 'Book with service')}</strong>
            <span>{tr(locale, 'Reserva y pago en línea', 'Online booking and payment')}</span>
          </button>
          <button
            type="button"
            className={mode === 'space' ? 'selected' : ''}
            aria-pressed={mode === 'space'}
            onClick={() => {
              setMode('space');
              setStep(0);
              setReceipt(null);
              setError('');
            }}
          >
            <strong>{tr(locale, 'Reservar apenas el espacio', 'Book the space only')}</strong>
            <span>{tr(locale, 'Trae tu propia comida y bebidas · WhatsApp', 'Bring your own food and drinks · WhatsApp')}</span>
          </button>
        </div>
      )}

      {kind === 'terrace' && mode === 'space' ? (
        <form className="space-only" onSubmit={openSpaceOnly}>
          <h4>{tr(locale, 'Reservar apenas el espacio', 'Book the space only')}</h4>
          <p>
            {tr(
              locale,
              'Esta modalidad es solo para el espacio: trae tu propia comida y bebidas y todo el consumo corre por tu cuenta. La disponibilidad y la confirmación se coordinan directamente por WhatsApp.',
              'This option is for the space only: bring your own food and drinks and consumption is on you. Availability and confirmation are coordinated directly on WhatsApp.',
            )}
          </p>
          <div className="form-grid">
            <label>
              {tr(locale, 'Fecha', 'Date')}
              <input type="date" min={today} value={date} onChange={(event) => setDate(event.target.value)} required />
            </label>
            <label>
              {tr(locale, 'Hora de inicio', 'Start time')}
              <input type="time" min="09:00" max="21:00" value={startTime} onChange={(event) => setStartTime(event.target.value)} required />
            </label>
            <label>
              {tr(locale, 'Duración (horas)', 'Duration (hours)')}
              <input
                type="number"
                min={1}
                max={5}
                value={hours}
                onChange={(event) => setHours(Math.max(1, Math.min(5, Number(event.target.value) || 1)))}
                required
              />
            </label>
            <label>
              {tr(locale, 'Personas', 'People')}
              <input
                type="number"
                min={1}
                max={40}
                value={people}
                onChange={(event) => setPeople(Math.max(1, Math.min(40, Number(event.target.value) || 1)))}
                required
              />
            </label>
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <button className="button-primary" type="submit">
            <MessageCircle size={18} aria-hidden="true" />
            {tr(locale, 'Consultar y reservar por WhatsApp', 'Check and book on WhatsApp')}
          </button>
          <p className="fine-print">{tr(locale, 'Sin pago en línea en esta modalidad.', 'No online payment for this option.')}</p>
        </form>
      ) : (
        <>
          <BookingSteps
            locale={locale}
            current={step}
            labels={freeEntry ? [tr(locale, 'Datos', 'Details'), tr(locale, 'Revisión', 'Review'), tr(locale, 'Confirmación', 'Confirmation')] : undefined}
          />

          {step === 2 && receipt ? (
            <>
              <div className="service-summary">
                <p><span>{tr(locale, 'Código', 'Code')}</span><strong>{receipt.code}</strong></p>
                <p><span>{tr(locale, 'Espacio', 'Space')}</span><strong>{serviceLabel}</strong></p>
                <p><span>{tr(locale, 'Fecha', 'Date')}</span><strong>{receipt.date}</strong></p>
                {kind === 'terrace' && scheduleLabel && (
                  <p><span>{tr(locale, 'Horario', 'Time slot')}</span><strong>{scheduleLabel}</strong></p>
                )}
                <p><span>{tr(locale, 'Personas', 'People')}</span><strong>{receipt.people}</strong></p>
                <p><span>{tr(locale, 'Método de pago', 'Payment method')}</span><strong>{freeEntry ? tr(locale, 'No requerido (entrada gratis)', 'Not required (free entry)') : receipt.paymentMethod === 'izipay' ? 'Izipay' : 'Culqi'}</strong></p>
                <p><span>{tr(locale, 'Total', 'Total')}</span><strong>{receipt.amountCents === null ? tr(locale, 'Tarifa por confirmar', 'Rate to be confirmed') : receipt.amountCents === 0 ? tr(locale, 'Entrada gratis (S/ 0)', 'Free entry (S/ 0)') : money(receipt.amountCents, 'PEN', locale)}</strong></p>
              </div>
              {receipt.preview && <p className="fine-print">{tr(locale, 'Vista previa local: la reserva se guardó solo en esta sesión; todavía no está en la base de datos.', 'Local preview: the reservation was saved only in this session; it is not in the database yet.')}</p>}
              {freeEntry ? (
                <p className="notice">{tr(locale, 'Entrada gratuita: no se requiere pago en línea. El consumo del bar se paga en el lugar.', 'Free entry: no online payment required. Bar consumption is paid on site.')}</p>
              ) : (
                <CardPayment locale={locale} method={receipt.paymentMethod} code={receipt.code} amountCents={receipt.amountCents ?? undefined} />
              )}
            </>
          ) : step === 1 ? (
            <form onSubmit={continueToPayment}>
              <div className="service-summary">
                <p><span>{tr(locale, 'Espacio', 'Space')}</span><strong>{serviceLabel}</strong></p>
                <p><span>{tr(locale, 'Fecha', 'Date')}</span><strong>{date}</strong></p>
                {kind === 'terrace' && scheduleLabel && (
                  <p><span>{tr(locale, 'Horario', 'Time slot')}</span><strong>{scheduleLabel}</strong></p>
                )}
                <p><span>{tr(locale, 'Personas', 'People')}</span><strong>{people}</strong></p>
                {kind === 'event' && company && <p><span>{tr(locale, 'Empresa', 'Company')}</span><strong>{company}</strong></p>}
                <p><span>{tr(locale, 'Total', 'Total')}</span><strong>{kind === 'terrace' ? (freeEntry ? tr(locale, 'Entrada gratis (S/ 0)', 'Free entry (S/ 0)') : money(totalCents ?? 0, 'PEN', locale)) : tr(locale, 'Tarifa por confirmar', 'Rate to be confirmed')}</strong></p>
              </div>
              {kind === 'terrace' && (
                <p className="fine-print">
                  {freeEntry
                    ? tr(locale, 'Entrada gratis al consumir del bar · incluye 1 drink de cortesía por persona · el consumo del bar se paga en el lugar.', 'Free entry when consuming from the bar · includes 1 complimentary drink per person · bar consumption is paid on site.')
                    : tr(
                        locale,
                        `Entrada con bebida propia: S/ ${(entryRate / 100).toFixed(0)} por persona · incluye 1 drink de cortesía por persona.`,
                        `Entry with your own drink: S/ ${(entryRate / 100).toFixed(0)} per person · includes 1 complimentary drink per person.`,
                      )}
                </p>
              )}
              {!freeEntry && (
                <>
                  <div className="form-grid">
                    <label>
                      {tr(locale, 'Moneda', 'Currency')}
                      <Select value={currency} onValueChange={(value) => setCurrency(value === 'USD' ? 'USD' : 'PEN')}>
                        <SelectTrigger aria-label={tr(locale, 'Moneda', 'Currency')}><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="PEN">{tr(locale, 'Soles (PEN)', 'Soles (PEN)')}</SelectItem>
                          <SelectItem value="USD">{tr(locale, 'Dólares (USD)', 'Dollars (USD)')}</SelectItem>
                        </SelectContent>
                      </Select>
                    </label>
                    <label>
                      {tr(locale, 'Método de pago', 'Payment method')}
                      <Select value={paymentMethod} onValueChange={(value) => setPaymentMethod(value === 'culqi' ? 'culqi' : 'izipay')}>
                        <SelectTrigger aria-label={tr(locale, 'Método de pago', 'Payment method')}><SelectValue /></SelectTrigger>
                        <SelectContent>
                          <SelectItem value="izipay">Izipay</SelectItem>
                          <SelectItem value="culqi">Culqi</SelectItem>
                        </SelectContent>
                      </Select>
                    </label>
                  </div>
                  <p className="fine-print">{tr(locale, `Continuarás al pago con tarjeta mediante ${methodLabel}.`, `You will continue to card payment through ${methodLabel}.`)}</p>
                </>
              )}
              {error && <p className="form-error" role="alert">{error}</p>}
              <div className="booking-actions">
                <button className="button-outline" type="button" onClick={() => setStep(0)}>
                  <ArrowLeft size={17} />{tr(locale, 'Volver', 'Back')}
                </button>
                <button className="button-primary" type="submit" disabled={mutation.isPending}>
                  {mutation.isPending
                    ? tr(locale, 'Preparando la reserva…', 'Preparing the reservation…')
                    : freeEntry
                      ? tr(locale, 'Confirmar reserva', 'Confirm reservation')
                      : tr(locale, 'Continuar al pago', 'Continue to payment')}
                  <ArrowUpRight size={18} />
                </button>
              </div>
            </form>
          ) : (
            <form onSubmit={continueToReview}>
              {kind === 'terrace' && (
                <>
                  <div className="booking-mode small" role="group" aria-label={tr(locale, 'Modalidad de consumo', 'Consumption option')}>
                    <button
                      type="button"
                      className={drinkMode === 'bar' ? 'selected' : ''}
                      aria-pressed={drinkMode === 'bar'}
                      onClick={() => setDrinkMode('bar')}
                    >
                      <strong>{tr(locale, 'Consumo del bar', 'Bar consumption')}</strong>
                      <span>{tr(locale, 'Entrada gratis · 1 drink de cortesía por persona', 'Free entry · 1 complimentary drink per person')}</span>
                    </button>
                    <button
                      type="button"
                      className={drinkMode === 'own' ? 'selected' : ''}
                      aria-pressed={drinkMode === 'own'}
                      onClick={() => setDrinkMode('own')}
                    >
                      <strong>{tr(locale, 'Traigo mi propia bebida', 'I bring my own drink')}</strong>
                      <span>{tr(locale, 'Entrada S/ 20 (1–4) · S/ 15 (5–40) por persona', 'Entry S/ 20 (1–4) · S/ 15 (5–40) per person')}</span>
                    </button>
                  </div>
                  <div className="terrace-price" role="status" aria-live="polite">
                    <div>
                      <span>{tr(locale, 'Total a pagar en línea', 'Total to pay online')}</span>
                      <strong>{freeEntry ? tr(locale, 'S/ 0 · entrada gratis', 'S/ 0 · free entry') : money(totalCents ?? 0, 'PEN', locale)}</strong>
                    </div>
                    <small>
                      {freeEntry
                        ? tr(locale, 'Consumo del bar aparte · incluye 1 drink de cortesía por persona', 'Bar consumption paid separately · includes 1 complimentary drink per person')
                        : tr(
                            locale,
                            `${people} × S/ ${(entryRate / 100).toFixed(0)} por persona · incluye 1 drink de cortesía por persona`,
                            `${people} × S/ ${(entryRate / 100).toFixed(0)} per person · includes 1 complimentary drink per person`,
                          )}
                    </small>
                  </div>
                </>
              )}
              <div className="form-grid">
                <label>
                  {tr(locale, 'Fecha', 'Date')}
                  <input type="date" min={today} value={date} onChange={(event) => setDate(event.target.value)} required />
                </label>
                <label>
                  {tr(locale, 'Personas', 'People')}
                  <input type="number" min={1} max={40} value={people} onChange={(event) => setPeople(Math.max(1, Math.min(40, Number(event.target.value) || 1)))} required />
                </label>
                {kind === 'terrace' && (
                  <>
                    <label>
                      {tr(locale, 'Hora de inicio', 'Start time')}
                      <input type="time" min="09:00" max="21:00" value={startTime} onChange={(event) => setStartTime(event.target.value)} required />
                    </label>
                    <label>
                      {tr(locale, 'Duración (horas)', 'Duration (hours)')}
                      <input
                        type="number"
                        min={1}
                        max={5}
                        value={hours}
                        onChange={(event) => setHours(Math.max(1, Math.min(5, Number(event.target.value) || 1)))}
                        required
                      />
                    </label>
                  </>
                )}
                <label>
                  {tr(locale, 'Nombre', 'First name')}
                  <input autoComplete="given-name" value={firstName} onChange={(event) => setFirstName(event.target.value)} required minLength={1} maxLength={100} />
                </label>
                <label>
                  {tr(locale, 'Apellido', 'Last name')}
                  <input autoComplete="family-name" value={lastName} onChange={(event) => setLastName(event.target.value)} required minLength={1} maxLength={100} />
                </label>
                <label>
                  {tr(locale, 'Correo electrónico', 'Email address')}
                  <input type="email" autoComplete="email" value={email} onChange={(event) => setEmail(event.target.value)} required maxLength={254} />
                </label>
                <label>
                  {tr(locale, 'Teléfono / WhatsApp', 'Phone / WhatsApp')}
                  <input type="tel" autoComplete="tel" value={phone} onChange={(event) => setPhone(event.target.value)} maxLength={40} />
                </label>
                {kind === 'event' && (
                  <label>
                    {tr(locale, 'Empresa (opcional)', 'Company (optional)')}
                    <input autoComplete="organization" value={company} onChange={(event) => setCompany(event.target.value)} maxLength={160} />
                  </label>
                )}
              </div>
              <label>
                {tr(locale, 'Notas (opcional)', 'Notes (optional)')}
                <textarea value={notes} onChange={(event) => setNotes(event.target.value)} rows={4} maxLength={4000} placeholder={tr(locale, 'Cuéntanos si necesitas algo especial para tu evento o visita.', 'Tell us if you need anything special for your event or visit.')} />
              </label>
              {kind === 'terrace' && (
                <p className="fine-print">
                  {tr(
                    locale,
                    'Uso del espacio sin costo por hora. Entrada con bebida propia: S/ 20 por persona (1 a 4) o S/ 15 por persona (5 a 40), incluye 1 drink de cortesía por persona. Si consumes del bar, la entrada es gratis y el consumo se paga en el lugar. Máximo 40 personas y 5 horas por reserva, entre las 09:00 y 22:00. Ofrecemos café, tés y agua caliente.',
                    'Space use has no hourly fee. Entry with your own drink: S/ 20 per person (1 to 4) or S/ 15 per person (5 to 40), includes 1 complimentary drink per person. If you consume from the bar, entry is free and consumption is paid on site. Maximum 40 people and 5 hours per booking, between 09:00 and 22:00. We offer coffee, teas and hot water.',
                  )}
                </p>
              )}
              {error && <p className="form-error" role="alert">{error}</p>}
              <div className="booking-actions">
                <button className="button-primary" type="submit">
                  {tr(locale, 'Continuar', 'Continue')}<ArrowUpRight size={18} />
                </button>
              </div>
            </form>
          )}
        </>
      )}
    </div>
  );
}
