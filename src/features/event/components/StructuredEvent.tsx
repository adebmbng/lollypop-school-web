import { useEffect } from 'react';
import type { Event } from '../schema';
import { buildEventJsonLd } from '../structured';

/**
 * Injects schema.org Event JSON-LD into the document head for the current
 * public event. Cleaned up on unmount/change. Crawler visibility in a SPA
 * depends on the host rendering this head block; noted for production.
 */
export function StructuredEvent({ event }: { event: Event }) {
  useEffect(() => {
    const script = document.createElement('script');
    script.type = 'application/ld+json';
    script.setAttribute('data-structured-event', '');
    script.textContent = JSON.stringify(buildEventJsonLd(event));
    document.head.appendChild(script);
    return () => {
      script.remove();
    };
  }, [event]);

  return null;
}
