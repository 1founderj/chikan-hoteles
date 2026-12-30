import { useState, type FormEvent } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { ArrowUpRight, CheckCircle2 } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { createTourReservation } from '@/lib/tour.functions';
import { type Tour } from '@/lib/tours';
import { type Locale, tr, whatsapp, money } from '@/lib/hotel';

type Receipt = {
  code: string;
  status: 'requested' | 'payment_pending';
  paymentMethod: 'izipay' | 'culqi';
  currency: 'PEN' | 'USD';
  amountCents: number | null;
  date: string;
  people: number;
  preview: boolean;
};

export function TourBookingForm({ locale, tour }: { locale: Locale; tour: Tour }) {
  const send = useServerFn(createTourReservation);
  const [variantSlug, setVariantSlug] = useState(tour.variants[0]?.slug ?? '');
  const [currency, setCurrency] = useState<'PEN' | 'USD'>('PEN');
  const [paymentMethod, setPaymentMethod] = useState<'izipay' | 'culqi'>('izipay');
  const [people, setPeople] = useState(2);
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [error, setError] = useState('');

  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Lima' }).format(new Date());
  const unitPrice = currency === 'PEN' ? tour.pricePenCents : tour.priceUsdCents;
  const totalPrice = unitPrice === null ? null : unitPrice * people;

  const mutation = useMutation({
    mutationFn: send,
    onSuccess: (result) => setReceipt(result),
    onError: (cause) => setError(cause instanceof Error ? cause.message : tr(locale, 'No se pudo registrar la reserva.', 'The reservation could not be registered.')),
  });

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutation.isPending) return;
    setError('');
    const form = new FormData(event.currentTarget);
    mutation.mutate({
      data: {
        tourSlug: tour.slug,
        variantSlug: tour.variants.length > 0 ? variantSlug : '',
        date: String(form.get('date') ?? ''),
        people: Math.max(1, Math.min(tour.maxPeople, Number(form.get('people') ?? 1))),
        currency,
        paymentMethod,
        firstName: String(form.get('firstName') ?? ''),
        lastName: String(form.get('lastName') ?? ''),
        email: String(form.get('email') ?? ''),
        phone: String(form.get('phone') ?? ''),
      },
    });
  }

  if (receipt) {
    const method = receipt.paymentMethod === 'izipay' ? 'Izipay' : 'Culqi';
    return (
      <div className="inquiry-success" role="status">
        <CheckCircle2 size={35} strokeWidth={1.3} />
        <h3>{tr(locale, 'Reserva registrada.', 'Reservation registered.')}</h3>
        <p>{tr(locale, 'Código', 'Code')}: <strong>{receipt.code}</strong></p>
        <p>{tr(locale, `${tour.titleEs} · ${receipt.date} · ${receipt.people} personas`, `${tour.titleEn} · ${receipt.date} · ${receipt.people} people`)}</p>
        <p>{tr(locale, 'Método de pago elegido', 'Selected payment method')}: <strong>{method}</strong></p>
        {receipt.amountCents === null ? (
          <small>{tr(locale, `Tarifa por confirmar. Recepción te contactará para confirmar el monto y el pago con ${method}.`, `Rate to be confirmed. Reception will contact you to confirm the amount and the payment with ${method}.`)}</small>
        ) : (
          <small>{tr(locale, `Total: ${money(receipt.amountCents, receipt.currency, locale)}. Pago pendiente de confirmación con ${method}.`, `Total: ${money(receipt.amountCents, receipt.currency, locale)}. Payment pending confirmation with ${method}.`)}</small>
        )}
        {receipt.preview && <small>{tr(locale, 'Vista previa local: la reserva se guardó solo en esta sesión; todavía no está en la base de datos.', 'Local preview: the reservation was saved only on this device; it is not in the database yet.')}</small>}
        <a className="text-link" href={whatsapp} target="_blank" rel="noreferrer">
          {tr(locale, 'Confirmar con recepción', 'Confirm with reception')}<ArrowUpRight size={18} />
        </a>
      </div>
    );
  }

  return (
    <form className="inquiry-form" onSubmit={handleSubmit}>
      <h3>{tr(locale, 'Reserva tu paseo', 'Book your tour')}</h3>
      <p>{tr(locale, 'Elige la fecha, el número de personas y tu método de pago.', 'Choose the date, number of people and payment method.')}</p>
      <div className="form-grid">
        {tour.variants.length > 0 && (
          <label>
            {tr(locale, 'Modalidad', 'Option')}
            <Select value={variantSlug} onValueChange={setVariantSlug}>
              <SelectTrigger aria-label={tr(locale, 'Modalidad', 'Option')}><SelectValue /></SelectTrigger>
              <SelectContent>
                {tour.variants.map((variant) => (
                  <SelectItem key={variant.slug} value={variant.slug}>
                    {tr(locale, variant.titleEs, variant.titleEn)} · {tr(locale, variant.detailEs, variant.detailEn)}
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </label>
        )}
        <label>
          {tr(locale, 'Fecha', 'Date')}
          <input name="date" type="date" min={today} required />
        </label>
        <label>
          {tr(locale, 'Personas', 'People')}
          <input
            name="people"
            type="number"
            min={1}
            max={tour.maxPeople}
            value={people}
            onChange={(event) => setPeople(Math.max(1, Math.min(tour.maxPeople, Number(event.target.value) || 1)))}
            required
          />
        </label>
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
        <label>
          {tr(locale, 'Nombre', 'First name')}
          <input name="firstName" autoComplete="given-name" required minLength={1} maxLength={100} />
        </label>
        <label>
          {tr(locale, 'Apellido', 'Last name')}
          <input name="lastName" autoComplete="family-name" required minLength={1} maxLength={100} />
        </label>
        <label>
          {tr(locale, 'Correo electrónico', 'Email address')}
          <input name="email" type="email" autoComplete="email" required maxLength={254} />
        </label>
        <label>
          {tr(locale, 'Teléfono / WhatsApp', 'Phone / WhatsApp')}
          <input name="phone" type="tel" autoComplete="tel" maxLength={40} />
        </label>
      </div>
      <div className="tour-booking-summary">
        {totalPrice === null ? (
          <>
            <strong>{tr(locale, 'Tarifa por confirmar', 'Rate to be confirmed')}</strong>
            <small>{tr(locale, 'Recepción confirmará el monto antes de cobrar. El pago en línea se habilita cuando estén configuradas las pasarelas.', 'Reception will confirm the amount before charging. Online payment is enabled once the gateways are configured.')}</small>
          </>
        ) : (
          <>
            <strong>{money(totalPrice, currency, locale)}</strong>
            <small>{tr(locale, 'Pago pendiente de confirmación con la pasarela elegida.', 'Payment pending confirmation with the selected gateway.')}</small>
          </>
        )}
      </div>
      <button className="button-primary" type="submit" disabled={mutation.isPending}>
        {mutation.isPending ? tr(locale, 'Registrando…', 'Saving…') : tr(locale, 'Solicitar reserva', 'Request reservation')}
        <ArrowUpRight size={18} />
      </button>
      {error && <p className="form-error" role="alert">{error}</p>}
    </form>
  );
}
