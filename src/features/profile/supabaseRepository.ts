import type { SupabaseClient } from '@supabase/supabase-js';
import type { ProfileRepository } from './repository';
import type { GraduateProfile } from './schema';

interface ResolveProfileResult {
  status: 'ok' | 'invalid' | 'not_found';
  profile?: {
    display_name?: string;
    pronunciation?: string;
    first_memory?: string;
    favorite_activity?: string;
    favorite_book?: string;
    favorite_color?: string;
    strength?: string;
    dream_vignette?: string;
    color_theme?: string;
    portrait_url?: string | null;
  };
  timeline?: { label: string; summary: string }[];
}

/** Supabase-backed profile repository (consent-gated resolver RPC, 0004). */
export function createSupabaseProfileRepository(db: SupabaseClient): ProfileRepository {
  return {
    async resolveProfile(token) {
      const { data, error } = await db.rpc('resolve_profile', {
        p_token: token,
      });
      const result = data as unknown as ResolveProfileResult | null;
      if (error || !result) return { status: 'invalid' };
      if (result.status !== 'ok' || !result.profile) {
        return { status: 'invalid' };
      }

      const profile: GraduateProfile = {
        profileTokenHash: '',
        displayName: result.profile.display_name ?? 'Graduate',
        pronunciation: result.profile.pronunciation,
        firstMemory: result.profile.first_memory,
        favoriteActivity: result.profile.favorite_activity,
        favoriteBook: result.profile.favorite_book,
        favoriteColor: result.profile.favorite_color,
        strength: result.profile.strength,
        dreamVignette: result.profile.dream_vignette,
        portraitUrl: result.profile.portrait_url ?? undefined,
        portraitPlaceholder: !result.profile.portrait_url,
        colorTheme: (result.profile.color_theme as GraduateProfile['colorTheme']) ?? 'story',
        consentGranted: true,
      };
      return {
        status: 'ok',
        profile,
        timeline: { stages: result.timeline ?? [] },
      };
    },
  };
}
