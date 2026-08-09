import { useEffect, useState } from 'react';
import { fixtureEventRepository } from './repository';
import type { Event } from './schema';

interface UseEventResult {
  event: Event | null;
  error: Error | null;
}

/** Loads the current event through the repository boundary. */
export function useEvent(): UseEventResult {
  const [event, setEvent] = useState<Event | null>(null);
  const [error, setError] = useState<Error | null>(null);

  useEffect(() => {
    let cancelled = false;
    fixtureEventRepository
      .getCurrentEvent()
      .then((data) => {
        if (!cancelled) setEvent(data);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setError(err instanceof Error ? err : new Error(String(err)));
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  return { event, error };
}
