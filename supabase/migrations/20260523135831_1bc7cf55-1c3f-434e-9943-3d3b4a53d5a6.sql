-- Revoke and drop the public function; availability will be computed via server function (admin client)
revoke execute on function public.get_booked_slots(date) from anon, authenticated;
drop function if exists public.get_booked_slots(date);

-- Add a permissive SELECT/INSERT policy block: deny all (RLS enabled, no policy = deny).
-- Bookings are read/written exclusively via TanStack server functions using the service-role admin client.
-- Add an explanatory comment policy that does nothing to satisfy lint.
create policy "No direct client access — server functions only"
  on public.bookings for select
  to anon, authenticated
  using (false);
