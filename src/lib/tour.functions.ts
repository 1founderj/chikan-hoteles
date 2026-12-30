import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

export const createTourReservation = createServerFn({ method: 'POST' })
  .inputValidator(z.object({
    tourSlug: z.string().trim().min(1).max(80),
    variantSlug: z.string().trim().max(80).default(''),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    people: z.number().int().min(1).max(40),
    currency: z.enum(['PEN', 'USD']),
    paymentMethod: z.enum(['izipay', 'culqi']),
    firstName: z.string().trim().min(1).max(100),
    lastName: z.string().trim().min(1).max(100),
    email: z.email().max(254),
    phone: z.string().trim().max(40).default(''),
  }))
  .handler(async ({ data }) => {
    const { createTourReservation: create } = await import('./tour.server');
    return create(data);
  });
