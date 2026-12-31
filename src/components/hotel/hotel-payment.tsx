import { useState, type FormEvent } from 'react';
import { LockKeyhole, ShieldCheck } from 'lucide-react';
import { money, type Locale, tr } from '@/lib/hotel';

type PaymentMethod = 'izipay' | 'culqi';

/**
 * Formulario de pago de la reserva.
 *
 * En modo de prueba (vista previa local o PAYMENT_DEMO=1) el cargo se simula
 * en el servidor y no se usan los datos de la tarjeta. Cuando se conecte la
 * pasarela real, este formulario se sustituye por el checkout alojado de
 * Izipay/Culqi y los datos de la tarjeta nunca pasan por este servidor.
 */
export function HotelPayment({
  locale,
  code,
  amountCents,
  demo,
  pending,
  error,
  onPay,
}: {
  locale: Locale;
  code: string;
  amountCents: number;
  demo: boolean;
  pending: boolean;
  error?: string | undefined;
  onPay: (method: PaymentMethod) => void;
}) {
  const [method, setMethod] = useState<PaymentMethod>('izipay');

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (pending || !demo) return;
    // Los datos de la tarjeta se quedan en el navegador: en modo de prueba no se envían.
    onPay(method);
  }

  return (
    <form className="card-payment hotel-payment" onSubmit={handleSubmit} autoComplete="off">
      <div className="hotel-payment-head">
        <div>
          <h3>{tr(locale, 'Pago con tarjeta', 'Card payment')}</h3>
          <p className="fine-print">
            {tr(locale, `Reserva ${code}`, `Reservation ${code}`)}
          </p>
        </div>
        <strong>{money(amountCents, 'PEN', locale)}</strong>
      </div>
      {demo ? (
        <p className="notice" role="status">
          {tr(
            locale,
            'Modo de prueba: el pago se simula y no se realizará ningún cargo real. Puedes usar datos de tarjeta de prueba.',
            'Test mode: the payment is simulated and no real charge will be made. You can use test card details.',
          )}
        </p>
      ) : (
        <p className="notice" role="alert">
          {tr(
            locale,
            'La pasarela de pago en línea aún no está configurada. No se realizará ningún cargo; tu habitación sigue retenida.',
            'The online payment gateway is not configured yet. No charge will be made; your room is still held.',
          )}
        </p>
      )}
      <div className="form-grid">
        <label>
          {tr(locale, 'Pasarela', 'Gateway')}
          <select value={method} onChange={(event) => setMethod(event.target.value === 'culqi' ? 'culqi' : 'izipay')}>
            <option value="izipay">Izipay</option>
            <option value="culqi">Culqi</option>
          </select>
        </label>
        <label>
          {tr(locale, 'Nombre en la tarjeta', 'Name on card')}
          <input autoComplete="off" required maxLength={120} placeholder={tr(locale, 'Como aparece en la tarjeta', 'As it appears on the card')} />
        </label>
        <label>
          {tr(locale, 'Número de tarjeta', 'Card number')}
          <input autoComplete="off" inputMode="numeric" required maxLength={19} placeholder="0000 0000 0000 0000" />
        </label>
        <label>
          {tr(locale, 'Vencimiento', 'Expiry date')}
          <input autoComplete="off" inputMode="numeric" required maxLength={5} placeholder="MM/AA" />
        </label>
        <label>
          {tr(locale, 'CVC', 'CVC')}
          <input autoComplete="off" inputMode="numeric" required maxLength={4} placeholder="CVC" />
        </label>
      </div>
      {error && (
        <p className="form-error" role="alert">
          {error}
        </p>
      )}
      <button className="button-primary" type="submit" disabled={pending || !demo}>
        <LockKeyhole size={18} aria-hidden="true" />
        {pending
          ? tr(locale, 'Procesando pago…', 'Processing payment…')
          : demo
            ? tr(locale, `Pagar ${money(amountCents, 'PEN', locale)} y confirmar`, `Pay ${money(amountCents, 'PEN', locale)} and confirm`)
            : tr(locale, 'Pago en línea no disponible', 'Online payment unavailable')}
      </button>
      <p className="fine-print hotel-payment-note">
        <ShieldCheck size={15} aria-hidden="true" />
        {tr(
          locale,
          'Pago cifrado. La reserva solo se confirma cuando el pago es aprobado.',
          'Encrypted payment. The booking is only confirmed once the payment is approved.',
        )}
      </p>
    </form>
  );
}
