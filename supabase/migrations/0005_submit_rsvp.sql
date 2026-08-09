-- 0005 — Idempotent RSVP submission (forward-only addition).
--
-- The remote project's schema predates this function (it was added to 0002 in
-- a later edit). This migration adds it cleanly via CREATE OR REPLACE, so it
-- can be applied on its own (e.g. pasted into the Supabase SQL editor, or via
-- `supabase db push` once linked) without touching the existing schema.

-- Idempotent RSVP submission: inserts/updates a response keyed by an
-- idempotency key so repeat submissions cannot duplicate guests, and updates
-- the invitation status accordingly. Security definer; authorized by token.
create or replace function public.submit_rsvp(
  p_token text,
  p_answer text,
  p_guest_names text[],
  p_meal_choice text default 'classic',
  p_allergies text default '',
  p_mobility boolean default false,
  p_note text default '',
  p_idempotency_key text default 'rsvp'
)
returns jsonb
language plpgsql
security definer
set search_path = public
as $$
declare
  v_inv public.invitation;
begin
  if p_answer not in ('yes','no') then
    return jsonb_build_object('status', 'invalid');
  end if;

  select * into v_inv
    from public.invitation
   where invitation_token = public.hash_token(p_token);
  if not found then
    return jsonb_build_object('status', 'unauthorized');
  end if;

  -- Upsert the RSVP response (idempotent by key).
  insert into public.rsvp (
    invitation_id, answer, meal_choice, allergies,
    mobility_assistance, note, idempotency_key, submitted_at
  ) values (
    v_inv.id, p_answer, p_meal_choice, p_allergies,
    p_mobility, p_note, p_idempotency_key, now()
  )
  on conflict (invitation_id, idempotency_key) do update
    set answer = excluded.answer,
        meal_choice = excluded.meal_choice,
        allergies = excluded.allergies,
        mobility_assistance = excluded.mobility_assistance,
        note = excluded.note,
        submitted_at = now();

  -- Sync the invitation status (map yes/no to the table's allowed values).
  update public.invitation
     set status = case when p_answer = 'yes' then 'accepted' else 'declined' end,
         submitted_at = now()
   where id = v_inv.id;

  -- Replace the guest set idempotently.
  delete from public.guest where invitation_id = v_inv.id;
  insert into public.guest (invitation_id, first_name, confirmed)
  select v_inv.id, g, true
  from unnest(p_guest_names) as g;

  return jsonb_build_object('status', 'ok');
end;
$$;

revoke all on function public.submit_rsvp(text, text, text[], text, text, boolean, text, text) from public;
grant execute on function public.submit_rsvp(text, text, text[], text, text, boolean, text, text) to anon;