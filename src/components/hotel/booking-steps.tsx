import { type Locale, tr } from '@/lib/hotel';

export function BookingSteps({
  locale,
  current,
  labels,
}: {
  locale: Locale;
  current: 0 | 1 | 2;
  labels?: [string, string, string] | undefined;
}) {
  const steps = labels ?? [tr(locale, 'Datos', 'Details'), tr(locale, 'Revisión', 'Review'), tr(locale, 'Pago', 'Payment')];
  return (
    <div className="booking-steps" aria-label={tr(locale, 'Pasos de la reserva', 'Reservation steps')}>
      {steps.map((label, index) => (
        <span
          key={label}
          className={index === current ? 'current' : index < current ? 'done' : ''}
          aria-current={index === current ? 'step' : undefined}
        >
          {index + 1}. {label}
        </span>
      ))}
    </div>
  );
}
