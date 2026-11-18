-- Real impact numbers for the "Our impact so far" band. Safe to re-run.
-- security definer lets the public site read only these totals (not anyone's orders).
create or replace function public.impact_stats()
returns json
language sql
security definer
set search_path = public
as $$
  select json_build_object(
    'products_sold', coalesce((select sum((i->>'qty')::int) from public.orders o, jsonb_array_elements(o.items) i), 0),
    'orders',        (select count(*) from public.orders),
    'contributed',   coalesce((select sum(impact) from public.orders), 0),
    'artisans',      (select count(*) from public.artisans)
  );
$$;
grant execute on function public.impact_stats() to anon, authenticated;
