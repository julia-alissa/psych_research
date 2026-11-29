-- Run once in a NEW Supabase project using SQL Editor.
-- Pilot data only. No participant names, emails, or account required.
begin;
create table public.study_researchers (
  user_id uuid primary key references auth.users(id) on delete cascade
);
create table public.study_records (
  participant_id uuid primary key,
  submitted_at timestamptz not null default now(),
  record jsonb not null,
  constraint record_size check (octet_length(record::text) <= 2500000)
);
alter table public.study_researchers enable row level security;
alter table public.study_records enable row level security;
revoke all on table public.study_researchers, public.study_records from public, anon, authenticated;
grant select on public.study_researchers, public.study_records to authenticated;
create policy researcher_self on public.study_researchers for select to authenticated
  using (user_id = (select auth.uid()));
create policy researcher_reads on public.study_records for select to authenticated
  using (exists(select 1 from public.study_researchers where user_id = (select auth.uid())));

-- Store all completed trials atomically, with retry-safe participant UUID.
-- No anonymous read/update/delete access to underlying tables.
create function public.save_study_record(p_record jsonb)
returns uuid language plpgsql security definer set search_path = ''
as $$
declare
  pid uuid;
  t jsonb;
  q jsonb;
  prev_time double precision;
  tm double precision;
  idx integer := 0;
begin
  if p_record is null or jsonb_typeof(p_record) <> 'object'
      or octet_length(p_record::text) > 2500000 then
    raise exception 'Invalid submission' using errcode='22023';
  end if;
  pid := (p_record->>'participant_id')::uuid;
  if pid is null
      or p_record->>'status' is distinct from 'pilot_experiment_only'
      or p_record->>'consent' is distinct from 'true'
      or p_record->>'device' is distinct from 'external_mouse'
      or coalesce(p_record->>'gender','') not in ('female','male')
      or coalesce(p_record->>'hand','') not in ('right','left')
      or coalesce((p_record->>'age')::integer,0) not between 18 and 120
      or coalesce(length(p_record->>'version'),0) not between 1 and 100
      or coalesce((p_record->>'threshold')::numeric,0) not between 0.000001 and 0.1
      or jsonb_typeof(p_record->'trials') is distinct from 'array' then
    raise exception 'Invalid participant' using errcode='22023';
  end if;
  if jsonb_array_length(p_record->'trials') not between 1 and 400
      or jsonb_array_length(p_record->'trials') is distinct from (p_record->>'expected_trial_count')::integer then
    raise exception 'Invalid trial count' using errcode='22023';
  end if;
  for t in select value from jsonb_array_elements(p_record->'trials') loop
    idx := idx + 1;
    if (t->>'trial_index')::integer is distinct from idx
        or coalesce(t->>'word_type','') not in ('threat','neutral')
        or coalesce(t->>'text_color','') not in ('white','yellow')
        or coalesce(t->>'response','') not in ('left_box','right_box')
        or jsonb_typeof(t->'samples') is distinct from 'array' then
      raise exception 'Invalid trial' using errcode='22023';
    end if;
    if jsonb_array_length(t->'samples') not between 2 and 20000 then
      raise exception 'Invalid trajectory length' using errcode='22023';
    end if;
    prev_time := -1;
    for q in select value from jsonb_array_elements(t->'samples') loop
      if jsonb_typeof(q->'x') is distinct from 'number'
         or jsonb_typeof(q->'y') is distinct from 'number'
         or jsonb_typeof(q->'t') is distinct from 'number'
         or abs((q->>'x')::double precision)>10 or abs((q->>'y')::double precision)>10 then
        raise exception 'Invalid sample' using errcode='22023';
      end if;
      tm := (q->>'t')::double precision;
      if tm<0 or tm<prev_time or tm>300000 then
        raise exception 'Invalid timestamp' using errcode='22023';
      end if;
      prev_time := tm;
    end loop;
  end loop;
  insert into public.study_records(participant_id,record) values(pid,p_record)
  on conflict(participant_id) do nothing;
  if not exists(select 1 from public.study_records where participant_id=pid and record=p_record) then
    raise exception 'Submission conflict' using errcode='22023';
  end if;
  return pid;
end;
$$;
revoke all on function public.save_study_record(jsonb) from public, anon, authenticated;
grant execute on function public.save_study_record(jsonb) to anon;
commit;

-- AFTER creating researcher user in Authentication > Users:
-- Copy THEIR User UID (not email) and execute this separate statement:
-- insert into public.study_researchers(user_id) values ('REPLACE-WITH-USER-UUID');
-- Do not enable public registration. Participants never need accounts.
