import { eventFixture } from '@/content/fixtures/event';
import type { Event } from './schema';

/** Repository boundary for public event reads; a backend replaces this. */
export interface EventRepository {
  getCurrentEvent(): Promise<Event>;
}

/** Development repository backed by the fictional fixture. */
export const fixtureEventRepository: EventRepository = {
  async getCurrentEvent() {
    return eventFixture;
  },
};
