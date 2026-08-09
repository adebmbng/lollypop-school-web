#!/usr/bin/env node
/**
 * Seeds the (remote or local) Supabase project with the dev fixture data,
 * using the SERVICE-ROLE key (bypasses RLS). Server-side only — never bundle
 * this key client-side.
 *
 * Usage:
 *   node supabase/tests/seed-remote.mjs
 * Reads SUPABASE_URL / SUPABASE_SERVICE_ROLE_KEY from env or .env.local.
 */
import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';
import { createClient } from '@supabase/supabase-js';

const envPath = join(dirname(fileURLToPath(import.meta.url)), '..', '..', '.env.local');
try {
  for (const line of readFileSync(envPath, 'utf8').split('\n')) {
    const m = line.match(/^([A-Z_]+)=(.*)$/);
    if (m && !process.env[m[1]]) process.env[m[1]] = m[2];
  }
} catch {
  // rely on env
}

const URL = process.env.SUPABASE_URL;
const SECRET = process.env.SUPABASE_SERVICE_ROLE_KEY;
const TOKEN_HASH = '374c220623021ff8e4cf90b4b30ed432aba9823c6eaa6d00603fb46477f27d9d';
const SLUG = 'kg-graduation-2026';

if (!URL || !SECRET) {
  console.error('SUPABASE_URL and SUPABASE_SERVICE_ROLE_KEY required');
  process.exit(1);
}

const db = createClient(URL, SECRET);

async function step(name, fn) {
  try {
    const result = await fn();
    console.log(`  ok   ${name}`);
    return result;
  } catch (e) {
    console.error(`  FAIL ${name}: ${e.message ?? e}`);
    process.exitCode = 1;
    return null;
  }
}

await step('seed event', async () => {
  const { data, error } = await db
    .from('event')
    .upsert(
      {
        slug: SLUG,
        name: 'The Journey to Tomorrow',
        theme_title: 'The Journey to Tomorrow',
        description:
          'Join us for a joyful morning as our kindergarten graduates take their first big step toward tomorrow.',
        start_at: '2026-06-12T09:00:00+07:00',
        end_at: '2026-06-12T11:00:00+07:00',
        timezone: 'Asia/Jakarta',
        venue_name: 'Lollypop Preschool Bandung',
        venue_address:
          'Jl. Cipaganti No. 47, Pasteur, Sukajadi, Kota Bandung, Jawa Barat, Indonesia',
        map_url:
          'https://www.google.com/maps/search/?api=1&query=Lollypop+Preschool+Bandung%2C+Jl.+Cipaganti+No.+47%2C+Bandung%2C+Jawa+Barat',
      },
      { onConflict: 'slug' },
    )
    .select('id')
    .single();
  if (error) throw error;
  return data.id;
});

const eventId = (await db.from('event').select('id').eq('slug', SLUG).single()).data.id;

await step('seed invitation', async () => {
  const { error } = await db.from('invitation').upsert(
    {
      event_id: eventId,
      invitation_token: TOKEN_HASH,
      household_label: 'The Nguyen family',
      greeting_names: ['Maya', 'Leo'],
      rsvp_deadline: '2026-06-01T23:59:59+07:00',
      max_guests: 4,
      status: 'pending',
    },
    { onConflict: 'invitation_token' },
  );
  if (error) throw error;
});

const invitationId = (
  await db.from('invitation').select('id').eq('invitation_token', TOKEN_HASH).single()
).data.id;

await step('seed guests', async () => {
  const { error } = await db.from('guest').upsert(
    [
      { invitation_id: invitationId, first_name: 'Maya', confirmed: false },
      { invitation_id: invitationId, first_name: 'Leo', confirmed: false },
      { invitation_id: invitationId, first_name: 'You', confirmed: true },
    ],
    { onConflict: 'id', ignoreDuplicates: true },
  );
  if (error) throw error;
});

await step('seed graduate_profile', async () => {
  const { error } = await db.from('graduate_profile').upsert(
    {
      event_id: eventId,
      profile_token: TOKEN_HASH,
      display_name: 'Maya',
      pronunciation: 'MY-uh',
      first_memory: 'Holding the big red ball in the sensory garden.',
      favorite_activity: 'Building castles with the giant wooden blocks.',
      favorite_book: 'The Very Hungry Caterpillar',
      favorite_color: 'Sky blue',
      strength: 'Helping friends find their calm.',
      dream_vignette: 'Maya dreams of flying a rocket made of paper and stardust.',
      color_theme: 'sky',
      consent_granted: true,
    },
    { onConflict: 'profile_token' },
  );
  if (error) throw error;
});

const profileId = (
  await db.from('graduate_profile').select('id').eq('profile_token', TOKEN_HASH).single()
).data.id;

await step('seed profile timeline', async () => {
  const { error } = await db.from('profile_timeline').insert([
    {
      profile_id: profileId,
      position: 0,
      label: 'First steps here',
      summary: 'Arrived in the autumn, curious and bright-eyed.',
    },
    {
      profile_id: profileId,
      position: 1,
      label: 'Learning to share',
      summary: 'Found her favorite blocks and a new best friend.',
    },
    {
      profile_id: profileId,
      position: 2,
      label: 'Growing brave',
      summary: 'Led the class through the story corner.',
    },
    {
      profile_id: profileId,
      position: 3,
      label: 'Ready for tomorrow',
      summary: 'Graduating with a heart full of wonder.',
    },
  ]);
  if (error) throw error;
});

let layoutId;

await step('seed venue_layout (reset)', async () => {
  // Reset idempotently: remove any existing layouts for this event, then
  // insert a fresh one so repeated runs never create duplicates.
  const { error: delError } = await db.from('venue_layout').delete().eq('event_id', eventId);
  if (delError) throw delError;
  const { data, error } = await db
    .from('venue_layout')
    .insert({
      event_id: eventId,
      name: 'Lollypop Preschool Bandung',
      stage_orientation: 'front',
      rows: ['A', 'B', 'C', 'D', 'E'],
      seats_per_row: 8,
    })
    .select('id')
    .single();
  if (error) throw error;
  layoutId = data.id;
});

const seats = [
  { label: 'A1', row: 'A', position: 0, accessible: false, state: 'occupied' },
  { label: 'A2', row: 'A', position: 1, accessible: false, state: 'available' },
  { label: 'A7', row: 'A', position: 6, accessible: true, state: 'available' },
  { label: 'A8', row: 'A', position: 7, accessible: true, state: 'available' },
  { label: 'B1', row: 'B', position: 0, accessible: false, state: 'available' },
  { label: 'C4', row: 'C', position: 3, accessible: false, state: 'reserved' },
  { label: 'E8', row: 'E', position: 7, accessible: false, state: 'occupied' },
];

await step('seed seats (reset to fixture states)', async () => {
  // Delete this layout's seats and re-insert so repeated runs are idempotent
  // and consumed holds are reset to the fixture states.
  const { error: delError } = await db.from('seat').delete().eq('layout_id', layoutId);
  if (delError) throw delError;
  const { error } = await db.from('seat').insert(seats.map((s) => ({ layout_id: layoutId, ...s })));
  if (error) throw error;
});

console.log(process.exitCode ? '\nSeeding incomplete.' : '\nSeeding complete.');
process.exit(process.exitCode ?? 0);
