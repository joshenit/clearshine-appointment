-- Bookings table
create table public.bookings (
  id uuid primary key default gen_random_uuid(),
  customer_name text not null,
  phone text not null,
  email text not null,
  vehicle_type text not null,
  address text not null,
  notes text,
  service_ids text[] not null default '{}',
  addon_ids text[] not null default '{}',
  total_cents integer not null default 0,
  scheduled_date date not null,
  scheduled_time text not null,
  status text not null default 'pending',
  created_at timestamptz not null default now(),
  unique (scheduled_date, scheduled_time)
);

alter table public.bookings enable row level security;

-- Public can create bookings (the booking form is open to the public)
create policy "Anyone can create a booking"
  on public.bookings for insert
  to anon, authenticated
  with check (true);

-- Public can read only date+time of bookings to compute availability (no PII exposed via dedicated view)
create view public.booked_slots as
  select scheduled_date, scheduled_time from public.bookings where status <> 'cancelled';

grant select on public.booked_slots to anon, authenticated;
