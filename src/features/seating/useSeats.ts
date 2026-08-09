import { useEffect, useState } from 'react';
import { fixtureSeatRepository } from './repository';
import type { Seat, VenueLayout } from './schema';

interface SeatsState {
  layout: VenueLayout | null;
  seats: Seat[];
  loading: boolean;
  error: string | null;
}

export function useSeats(): SeatsState {
  const [layout, setLayout] = useState<VenueLayout | null>(null);
  const [seats, setSeats] = useState<Seat[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let cancelled = false;
    Promise.all([fixtureSeatRepository.getLayout(), fixtureSeatRepository.getSeats()])
      .then(([l, s]) => {
        if (cancelled) return;
        setLayout(l);
        setSeats(s);
        setLoading(false);
      })
      .catch(() => {
        if (!cancelled) {
          setError('We could not load the seating map right now.');
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return { layout, seats, loading, error };
}
