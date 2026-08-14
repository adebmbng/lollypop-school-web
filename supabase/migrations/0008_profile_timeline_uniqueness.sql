-- 0008 — Keep repeated profile seed runs from duplicating timeline chapters.

with ranked as (
  select
    id,
    row_number() over (
      partition by profile_id, position
      order by created_at asc, id asc
    ) as duplicate_rank
  from public.profile_timeline
)
delete from public.profile_timeline timeline
using ranked
where timeline.id = ranked.id
  and ranked.duplicate_rank > 1;

create unique index if not exists profile_timeline_profile_position_key
  on public.profile_timeline (profile_id, position);
