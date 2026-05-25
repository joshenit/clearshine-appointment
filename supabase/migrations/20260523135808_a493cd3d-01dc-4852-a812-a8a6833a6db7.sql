-- No public insert; bookings created only via server function with admin client
drop policy if exists "Anyone can create a booking" on public.bookings;

-- Recreate view with security_invoker so RLS of querying user applies
drop view if exists public.booked_slots;
create view public.booked_slots
  with (security_invoker = true)
  as select scheduled_date, scheduled_time
     from public.bookings
     where status <> 'cancelled';

-- Allow anon/auth to read date+time only via this view (no PII)
create policy "Public can read booked slot times"
  on public.bookings for select
  to anon, authenticated
  using (true);

-- Wait — that would expose all columns. Drop it and rely on a separate approach:
drop policy "Public can read booked slot times" on public.bookings;

-- Instead expose availability through a SECURITY DEFINER function that returns only date+time
create or replace function public.get_booked_slots(from_date date)
returns table(scheduled_date date, scheduled_time text)
language sql
stable
security definer
set search_path = public
as $$
  select scheduled_date, scheduled_time
  from public.bookings
  where status <> 'cancelled'
    and scheduled_date >= from_date;
$$;

grant execute on function public.get_booked_slots(date) to anon, authenticated;

drop view if exists public.booked_slots;
