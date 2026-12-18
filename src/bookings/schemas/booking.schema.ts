import { z } from 'zod';

function isValidDate(value: string): boolean {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec(value);
  if (!match) return false;
  const year = Number(match[1]);
  const month = Number(match[2]);
  const day = Number(match[3]);
  const date = new Date(0);
  date.setUTCHours(0, 0, 0, 0);
  date.setUTCFullYear(year, month - 1, day);
  return (
    date.getUTCFullYear() === year &&
    date.getUTCMonth() === month - 1 &&
    date.getUTCDate() === day
  );
}

const BookingFields = z.object({
  room: z.enum(['R301', 'R302', 'R401', 'R402']),
  bookedBy: z.string().trim().min(1).max(80),
  date: z
    .string()
    .regex(/^\d{4}-\d{2}-\d{2}$/, 'date ต้องอยู่ในรูปแบบ YYYY-MM-DD')
    .refine(isValidDate, {
      message: 'date ต้องเป็นวันที่จริงในรูปแบบ YYYY-MM-DD',
    }),
  startHour: z.number().int().min(8).max(18),
  hours: z.number().int().min(1).max(4),
});

export const CreateBookingSchema = BookingFields.refine(
  (booking) => booking.startHour + booking.hours <= 20,
  {
    path: ['hours'],
    message: 'เวลาสิ้นสุดต้องไม่เกิน 20:00 น.',
  },
);

export const UpdateBookingSchema = BookingFields.partial()
  .strict()
  .refine((booking) => Object.keys(booking).length > 0, {
    message: 'ต้องระบุข้อมูลที่ต้องการแก้ไขอย่างน้อย 1 เขตข้อมูล',
  });

export const QueryBookingsSchema = z.object({
  room: BookingFields.shape.room.optional(),
  date: BookingFields.shape.date.optional(),
  page: z.coerce.number().int().min(1).default(1),
  limit: z.coerce.number().int().min(1).max(50).default(10),
});

export const SearchBookingsSchema = z.object({
  q: z.string().trim().min(1, 'ต้องระบุคำค้น q ใน Query String'),
});

export type CreateBookingInput = z.infer<typeof CreateBookingSchema>;
export type UpdateBookingInput = z.infer<typeof UpdateBookingSchema>;
export type QueryBookingsInput = z.infer<typeof QueryBookingsSchema>;
export type SearchBookingsInput = z.infer<typeof SearchBookingsSchema>;
