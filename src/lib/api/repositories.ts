import { createSupabaseClient } from './supabase';
import { fixtureInvitationRepository } from '@/features/invitation/repository';
import { createSupabaseInvitationRepository } from '@/features/invitation/supabaseRepository';
import { fixtureProfileRepository } from '@/features/profile/repository';
import { createSupabaseProfileRepository } from '@/features/profile/supabaseRepository';
import { fixtureSeatRepository } from '@/features/seating/repository';
import { createSupabaseSeatRepository } from '@/features/seating/supabaseRepository';
import { fixtureEventRepository } from '@/features/event/repository';
import { createSupabaseEventRepository } from '@/features/event/supabaseRepository';

/**
 * Central repository selection: use the Supabase adapters when the client is
 * configured (production/live), otherwise the clearly-labeled fixtures (dev).
 */
const supabase = createSupabaseClient();

export const invitationRepository = supabase
  ? createSupabaseInvitationRepository(supabase)
  : fixtureInvitationRepository;

export const profileRepository = supabase
  ? createSupabaseProfileRepository(supabase)
  : fixtureProfileRepository;

export const seatRepository = supabase
  ? createSupabaseSeatRepository(supabase)
  : fixtureSeatRepository;

export const eventRepository = supabase ? createSupabaseEventRepository() : fixtureEventRepository;
