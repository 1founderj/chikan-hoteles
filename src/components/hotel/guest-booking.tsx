import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query';
import { useServerFn } from '@tanstack/react-start';
import { Link } from '@tanstack/react-router';
import { CalendarDays, CheckCircle2, Clock, Users } from 'lucide-react';
import { payGuestBooking, readGuestBooking, releaseGuestHold } from '@/lib/hotel.functions';
import { hotelQuery } from '@/lib/hotel.query';
import { money, stayNights, tr, type Locale } from '@/lib/hotel';
import { SectionTitle } from './ui';
import { HotelPayment } from './hotel-payment';

const statusLabels: Record<string, [string, string]> = {
  held: ['Pendiente de pago', 'Payment pending'],
  payment_pending: ['Pendiente de pago', 'Payment pending'],
  confirmed: ['Confirmada', 'Confirmed'],
  expired: ['Retención vencida', 'Hold expired'],
  cancelled: ['Cancelada', 'Cancelled'],
  failed: ['Pago rechazado', 'Payment failed'],
  refunded: ['Reembolsada', 'Refunded'],
  in_review: ['En revisión', 'In review'],
  completed: ['Completada', 'Completed'],
  no_show: ['No se presentó', 'No-show'],
};

export function GuestBooking({ locale, id, token }: { locale: Locale; id: string; token: string }) {
  const client = useQueryClient();
  const read = useServerFn(readGuestBooking);
  const release = useServerFn(releaseGuestHold);
  const pay = useServerFn(payGuestBooking);
  const queryKey = ['guest-booking', id, token];
  const booking = useQuery({ queryKey, queryFn: () => read({ data: { id, token } }), retry: false });
  const hotel = useQuery(hotelQuery());
  const cancel = useMutation({
    mutationFn: release,
    onSuccess: () => void client.invalidateQueries({ queryKey }),
  });
  const payment = useMutation({
    mutationFn: (method: 'izipay' | 'culqi') => pay({ data: { id, token, method } }),
    onSuccess: (result) => client.setQueryData(queryKey, result.booking),
  });

  const b = booking.data;
  const room = hotel.data?.rooms.find((item) => item.id === b?.room_type_id);
  const status = b?.status ?? '';
  const label = statusLabels[status]?.[locale === 'es' ? 0 : 1] ?? status;
  const waitingPayment = status === 'held' || status === 'payment_pending';
  const nights = b ? (() => {
    try {
      return stayNights(b.check_in, b.check_out);
    } catch {
      return null;
    }
  })() : null;

  return (
    <div className="page-container narrow">
      <SectionTitle
        locale={locale}
        eyebrow={tr(locale, 'TU RESERVA PRIVADA', 'YOUR PRIVATE RESERVATION')}
        title={status === 'confirmed'
          ? tr(locale, 'Reserva confirmada.', 'Booking confirmed.')
          : tr(locale, 'Los detalles de tu estancia.', 'Your stay details.')}
      />
      {booking.isLoading ? (
        <p>{tr(locale, 'Cargando…', 'Loading…')}</p>
      ) : !b ? (
        <div className="notice">
          {tr(locale, 'Este enlace no es válido. Contacta con recepción.', 'This link is not valid. Please contact reception.')}
        </div>
      ) : (
        <div className="admin-form booking-panel">
          <div className="booking-panel-head">
            <div>
              <p className="fine-print">{tr(locale, 'Código de reserva', 'Reservation code')}</p>
              <h2>{b.code}</h2>
            </div>
            <span className={`status-pill status-${status}`}>{label}</span>
          </div>

          <div className="booking-facts">
            <span>
              <CalendarDays size={17} aria-hidden="true" />
              {b.check_in} → {b.check_out}
              {nights !== null && ` · ${nights} ${tr(locale, nights === 1 ? 'noche' : 'noches', nights === 1 ? 'night' : 'nights')}`}
            </span>
            <span>
              <Users size={17} aria-hidden="true" />
              {b.guests} {tr(locale, b.guests === 1 ? 'huésped' : 'huéspedes', b.guests === 1 ? 'guest' : 'guests')}
            </span>
          </div>

          <dl className="booking-summary">
            <div>
              <dt>{tr(locale, 'Huésped', 'Guest')}</dt>
              <dd>{b.first_name} {b.last_name}</dd>
            </div>
            {room && (
              <div>
                <dt>{tr(locale, 'Habitación', 'Room')}</dt>
                <dd>{tr(locale, room.name_es, room.name_en)}</dd>
              </div>
            )}
            <div>
              <dt>{tr(locale, 'Total de la estancia', 'Stay total')}</dt>
              <dd>{money(b.total_pen_cents, 'PEN', locale)}</dd>
            </div>
            {b.paid_cents > 0 && (
              <div>
                <dt>{tr(locale, 'Pagado', 'Paid')}</dt>
                <dd>{money(b.paid_cents, 'PEN', locale)}</dd>
              </div>
            )}
          </dl>

          {status === 'confirmed' ? (
            <div className="booking-success" role="status">
              <CheckCircle2 size={30} aria-hidden="true" />
              <div>
                <h3>{tr(locale, '¡Gracias! Tu reserva está confirmada.', 'Thank you! Your booking is confirmed.')}</h3>
                <p>
                  {tr(
                    locale,
                    'Guardamos tu habitación a tu nombre. Te esperamos en Chikan Hoteles; presenta este código al llegar.',
                    'We have reserved your room in your name. We look forward to welcoming you to Chikan Hoteles; show this code at check-in.',
                  )}
                </p>
              </div>
            </div>
          ) : waitingPayment ? (
            <>
              <p className="booking-hold">
                <Clock size={16} aria-hidden="true" />
                {b.hold_expires_at
                  ? tr(
                      locale,
                      `Habitación retenida hasta las ${new Date(b.hold_expires_at).toLocaleTimeString(locale === 'es' ? 'es-PE' : 'en-US', { hour: '2-digit', minute: '2-digit' })}. Completa el pago para confirmar tu reserva.`,
                      `Room held until ${new Date(b.hold_expires_at).toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit' })}. Complete the payment to confirm your booking.`,
                    )
                  : tr(locale, 'Completa el pago para confirmar tu reserva.', 'Complete the payment to confirm your booking.')}
              </p>
              <HotelPayment
                locale={locale}
                code={b.code}
                amountCents={b.total_pen_cents}
                demo={b.demoPayments}
                pending={payment.isPending}
                error={payment.error?.message}
                onPay={(method) => payment.mutate(method)}
              />
              <button
                type="button"
                className="button-outline"
                disabled={cancel.isPending || payment.isPending}
                onClick={() => cancel.mutate({ data: { id, token } })}
              >
                {cancel.isPending
                  ? tr(locale, 'Liberando…', 'Releasing…')
                  : tr(locale, 'Liberar la habitación', 'Release the room')}
              </button>
              {cancel.isError && (
                <p role="alert">
                  {tr(locale, 'No se pudo liberar la reserva. Inténtalo de nuevo.', 'The reservation could not be released. Please try again.')}
                </p>
              )}
            </>
          ) : status === 'expired' ? (
            <div className="notice">
              {tr(locale, 'La retención venció sin completarse el pago. Busca nuevamente para consultar disponibilidad.', 'The hold expired before payment was completed. Search again to check availability.')}
            </div>
          ) : status === 'cancelled' ? (
            <div className="notice">
              {tr(locale, 'Esta reserva fue cancelada y la habitación volvió a estar disponible.', 'This booking was cancelled and the room is available again.')}
            </div>
          ) : (
            <div className="notice">
              {tr(locale, 'Contacta con recepción para cambios o cancelación según la política del hotel.', 'Contact reception for changes or cancellation under the hotel’s policy.')}
            </div>
          )}
        </div>
      )}
      <p>
        <Link to="/$lang/reserva" params={{ lang: locale }} className="text-link">
          {tr(locale, 'Buscar habitaciones', 'Search rooms')}
        </Link>
      </p>
    </div>
  );
}
