import { useState, type FormEvent } from 'react';
import { useMutation } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { ArrowLeft, ArrowUpRight, Check } from 'lucide-react';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { createTourReservation } from '@/lib/tour.functions';
import { type Tour } from '@/lib/tours';
import { type Locale, tr, money } from '@/lib/hotel';
import { BookingSteps } from './booking-steps';
import { CardPayment } from './card-payment';

type Receipt = {
  code: string;
  status: 'payment_pending';
  paymentMethod: 'izipay' | 'culqi';
  currency: 'PEN' | 'USD';
  amountCents: number | null;
  date: string;
  people: number;
  preview: boolean;
};

export function TourBookingForm({ locale, tour }: { locale: Locale; tour: Tour }) {
  const send = useServerFn(createTourReservation);
  const [step, setStep] = useState<0 | 1 | 2>(0);
  const [variantSlug, setVariantSlug] = useState('');
  const [date, setDate] = useState('');
  const [people, setPeople] = useState(2);
  const [firstName, setFirstName] = useState('');
  const [lastName, setLastName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [currency, setCurrency] = useState<'PEN' | 'USD'>('PEN');
  const [paymentMethod, setPaymentMethod] = useState<'izipay' | 'culqi'>('izipay');
  const [receipt, setReceipt] = useState<Receipt | null>(null);
  const [error, setError] = useState('');
  const [modalityError, setModalityError] = useState('');

  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Lima' }).format(new Date());
  const unitPrice = currency === 'PEN' ? tour.pricePenCents : tour.priceUsdCents;
  const totalPrice = unitPrice === null ? null : unitPrice * people;
  const selectedVariant = tour.variants.find((variant) => variant.slug === variantSlug);
  const methodLabel = paymentMethod === 'izipay' ? 'Izipay' : 'Culqi';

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
    if (tour.variants.length > 0 && !variantSlug) {
      setModalityError(tr(locale, 'Elige una modalidad para continuar con la reserva.', 'Choose a tour option to continue with your booking.'));
      return;
    }
    setModalityError('');
    setError('');
    setStep(1);
  }

  function continueToPayment(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (mutation.isPending) return;
    setError('');
    mutation.mutate({
      data: {
        tourSlug: tour.slug,
        variantSlug: tour.variants.length > 0 ? variantSlug : '',
        date,
        people: Math.max(1, Math.min(tour.maxPeople, people)),
        currency,
        paymentMethod,
        firstName,
        lastName,
        email,
        phone,
      },
    });
  }

  function summaryAmount(amountCents: number | null, displayCurrency: 'PEN' | 'USD') {
    return amountCents === null
      ? tr(locale, 'Tarifa por confirmar', 'Rate to be confirmed')
      : money(amountCents, displayCurrency, locale);
  }

  return (
    <div className="inquiry-form">
      <h3>{tr(locale, 'Reserva tu paseo', 'Book your tour')}</h3>
      <p>{tr(locale, 'Completa tus datos, elige el método de pago y continúa a la tarjeta.', 'Complete your details, choose the payment method and continue to the card.')}</p>
      <BookingSteps locale={locale} current={step} />

      {step === 2 && receipt ? (
        <>
          <div className="service-summary">
            <p><span>{tr(locale, 'Código', 'Code')}</span><strong>{receipt.code}</strong></p>
            <p><span>{tr(locale, 'Paseo', 'Tour')}</span><strong>{tr(locale, tour.titleEs, tour.titleEn)}</strong></p>
            {tour.variants.length > 0 && selectedVariant && <p><span>{tr(locale, 'Modalidad', 'Option')}</span><strong>{tr(locale, selectedVariant.titleEs, selectedVariant.titleEn)} · {tr(locale, selectedVariant.detailEs, selectedVariant.detailEn)}</strong></p>}
            <p><span>{tr(locale, 'Fecha', 'Date')}</span><strong>{receipt.date}</strong></p>
            <p><span>{tr(locale, 'Personas', 'People')}</span><strong>{receipt.people}</strong></p>
            <p><span>{tr(locale, 'Método de pago', 'Payment method')}</span><strong>{receipt.paymentMethod === 'izipay' ? 'Izipay' : 'Culqi'}</strong></p>
            <p><span>{tr(locale, 'Total', 'Total')}</span><strong>{summaryAmount(receipt.amountCents, receipt.currency)}</strong></p>
          </div>
          {receipt.preview && <p className="fine-print">{tr(locale, 'Vista previa local: la reserva se guardó solo en esta sesión; todavía no está en la base de datos.', 'Local preview: the reservation was saved only in this session; it is not in the database yet.')}</p>}
          <CardPayment locale={locale} method={receipt.paymentMethod} code={receipt.code} />
        </>
      ) : step === 1 ? (
        <form onSubmit={continueToPayment}>
          <div className="service-summary">
            <p><span>{tr(locale, 'Paseo', 'Tour')}</span><strong>{tr(locale, tour.titleEs, tour.titleEn)}</strong></p>
            {tour.variants.length > 0 && selectedVariant && <p><span>{tr(locale, 'Modalidad', 'Option')}</span><strong>{tr(locale, selectedVariant.titleEs, selectedVariant.titleEn)} · {tr(locale, selectedVariant.detailEs, selectedVariant.detailEn)}</strong></p>}
            <p><span>{tr(locale, 'Fecha', 'Date')}</span><strong>{date}</strong></p>
            <p><span>{tr(locale, 'Personas', 'People')}</span><strong>{people}</strong></p>
            <p><span>{tr(locale, 'Tarifa', 'Rate')}</span><strong>{summaryAmount(totalPrice, currency)}</strong></p>
          </div>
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
          <p className="fine-print">
            {tr(locale, `Continuarás al pago con tarjeta mediante ${methodLabel}.`, `You will continue to card payment through ${methodLabel}.`)}
          </p>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="booking-actions">
            <button className="button-outline" type="button" onClick={() => setStep(0)}>
              <ArrowLeft size={17} />{tr(locale, 'Volver', 'Back')}
            </button>
            <button className="button-primary" type="submit" disabled={mutation.isPending}>
              {mutation.isPending ? tr(locale, 'Preparando el pago…', 'Preparing payment…') : tr(locale, 'Continuar al pago', 'Continue to payment')}
              <ArrowUpRight size={18} />
            </button>
          </div>
        </form>
      ) : (
        <form onSubmit={continueToReview}>
          {tour.variants.length > 0 && (
            <fieldset className="variant-picker">
              <legend>{tr(locale, 'Elige la modalidad del paseo', 'Choose your tour option')}</legend>
              <p className="variant-picker-hint">{tr(locale, 'Toca la modalidad que quieres reservar. La opción elegida se marcará en rojo.', 'Tap the option you want to book. Your selection will be highlighted in red.')}</p>
              <div className="variant-options">
                {tour.variants.map((variant) => {
                  const selected = variantSlug === variant.slug;
                  return (
                    <label className={`variant-option${selected ? ' selected' : ''}`} key={variant.slug}>
                      <input
                        className="variant-option-input"
                        type="radio"
                        name="tour-variant"
                        value={variant.slug}
                        checked={selected}
                        onChange={() => {
                          setVariantSlug(variant.slug);
                          setModalityError('');
                        }}
                      />
                      <span className="variant-option-check" aria-hidden="true">{selected && <Check size={15} />}</span>
                      <span className="variant-option-copy">
                        <strong>{tr(locale, variant.titleEs, variant.titleEn)}</strong>
                        <small>{tr(locale, variant.detailEs, variant.detailEn)}</small>
                      </span>
                    </label>
                  );
                })}
              </div>
              {modalityError && <p className="form-error" role="alert">{modalityError}</p>}
            </fieldset>
          )}
          <div className="form-grid">
            <label>
              {tr(locale, 'Fecha', 'Date')}
              <input type="date" min={today} value={date} onChange={(event) => setDate(event.target.value)} required />
            </label>
            <label>
              {tr(locale, 'Personas', 'People')}
              <input type="number" min={1} max={tour.maxPeople} value={people} onChange={(event) => setPeople(Math.max(1, Math.min(tour.maxPeople, Number(event.target.value) || 1)))} required />
            </label>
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
          </div>
          {error && <p className="form-error" role="alert">{error}</p>}
          <div className="booking-actions">
            <button className="button-primary" type="submit">
              {tr(locale, 'Continuar', 'Continue')}<ArrowUpRight size={18} />
            </button>
          </div>
        </form>
      )}
    </div>
  );
}
