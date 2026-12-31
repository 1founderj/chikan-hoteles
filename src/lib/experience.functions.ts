import { createServerFn } from '@tanstack/react-start';
import { z } from 'zod';

export const createExperienceReservation = createServerFn({ method: 'POST' })
  .inputValidator(z.object({
    service: z.enum(['event', 'rooftop']),
    date: z.string().regex(/^\d{4}-\d{2}-\d{2}$/),
    people: z.number().int().min(1).max(40),
    currency: z.enum(['PEN', 'USD']),
    paymentMethod: z.enum(['izipay', 'culqi']),
    firstName: z.string().trim().min(1).max(100),
    lastName: z.string().trim().min(1).max(100),
    email: z.email().max(254),
    phone: z.string().trim().max(40).default(''),
    company: z.string().trim().max(160).default(''),
    notes: z.string().trim().max(4000).default(''),
    startTime: z.string().regex(/^\d{2}:\d{2}$/).optional(),
    hours: z.number().int().min(1).max(5).optional(),
    drinkMode: z.enum(['bar', 'own']).optional(),
  }))
  .handler(async ({ data }) => {
    const { createExperienceReservation: create } = await import('./experience.server');
    return create(data);
  });
