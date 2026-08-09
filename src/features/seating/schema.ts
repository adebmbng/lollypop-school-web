import { z } from 'zod';

export const seatStateSchema = z.enum([
  'available',
  'selected',
  'held', // held by someone else
  'occupied', // permanently taken
  'reserved', // organizer-reserved
  'accessible', // accessible seat (also selectable)
]);

export const seatSchema = z.object({
  id: z.string().min(1),
  label: z.string().min(1), // e.g. "A7"
  row: z.string().min(1),
  position: z.number().int().nonnegative(),
  state: seatStateSchema,
  accessible: z.boolean().default(false),
});

export const venueLayoutSchema = z.object({
  id: z.string().min(1),
  name: z.string().min(1),
  stageOrientation: z.enum(['front', 'back', 'left', 'right']),
  rows: z.array(z.string().min(1)), // row labels, top to bottom on stage
  seatsPerRow: z.number().int().positive(),
});

export const seatHoldSchema = z.object({
  /** Server-side hold identifier used to confirm the hold (backend). */
  holdId: z.string().min(1),
  /** Comma-joined seat ids claimed by the hold. */
  seatId: z.string().min(1),
  expiresAt: z.string().datetime(),
  partyLabel: z.string().min(1).optional(),
});

export const seatSelectionSchema = z.object({
  seatIds: z.array(z.string().min(1)).min(1),
});

export type SeatState = z.infer<typeof seatStateSchema>;
export type Seat = z.infer<typeof seatSchema>;
export type VenueLayout = z.infer<typeof venueLayoutSchema>;
export type SeatHold = z.infer<typeof seatHoldSchema>;
export type SeatSelection = z.infer<typeof seatSelectionSchema>;
