import { useState, type FormEvent } from 'react';
import { type Locale, tr, money } from '@/lib/hotel';

export function CardPayment({
  locale,
  method,
  code,
  amountCents,
}: {
  locale: Locale;
  method: 'izipay' | 'culqi';
  code: string;
  amountCents?: number | undefined;
}) {
  const [message, setMessage] = useState('');
  const provider = method === 'izipay' ? 'Izipay' : 'Culqi';

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    // Card data stays in this browser and is never sent or stored.
    // The real Izipay/Culqi hosted checkout integration will replace this placeholder.
    event.currentTarget.reset();
    setMessage(tr(
      locale,
      `El pago con ${provider} todavía no está habilitado. No se realizó ningún cargo; tu reserva ${code} quedó registrada como pendiente de pago.`,
      `Payment with ${provider} is not enabled yet. No charge was made; reservation ${code} is registered as pending payment.`,
    ));
  }

  return (
    <form className="card-payment" onSubmit={handleSubmit} autoComplete="off">
      <h3>{tr(locale, 'Datos de la tarjeta', 'Card details')}</h3>
      {amountCents !== undefined && (
        <p>
          {tr(locale, 'Total a pagar', 'Total to pay')}: <strong>{money(amountCents, 'PEN', locale)}</strong>
        </p>
      )}
      <p className="fine-print">
        {tr(locale, 'La pasarela de pago aún no está conectada. No se realizará ningún cargo ni se enviarán los datos de la tarjeta; usa datos de prueba.', 'The payment gateway is not connected yet. No charge will be made and card details will not be sent; use test data.')}
      </p>
      <div className="form-grid">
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
      <button className="button-primary" type="submit">
        {tr(locale, `Pagar con ${provider}`, `Pay with ${provider}`)}
      </button>
      {message && <p className="notice" role="status">{message}</p>}
    </form>
  );
}
