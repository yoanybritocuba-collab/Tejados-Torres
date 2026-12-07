-- =====================================================================
--  TEJADOS Y CUBIERTAS TORRES - Base de datos de Supabase
--  Pégalo ENTERO en: Supabase > SQL Editor > New query > Run
--  Se puede ejecutar más de una vez sin romper nada.
-- =====================================================================

-- 1) ADMINISTRADORES --------------------------------------------------
create table if not exists public.admins (
  user_id uuid primary key references auth.users(id) on delete cascade
);
alter table public.admins enable row level security;

create or replace function public.is_admin()
returns boolean language sql stable security definer set search_path = public as $$
  select exists (select 1 from public.admins where user_id = auth.uid());
$$;
revoke all on function public.is_admin() from public;
grant execute on function public.is_admin() to anon, authenticated;

drop policy if exists "admins_read_self" on public.admins;
create policy "admins_read_self" on public.admins for select using (user_id = auth.uid());

-- 2) CONTENIDO DE LA WEB ----------------------------------------------
create table if not exists public.site_content (
  id text primary key,
  data jsonb not null,
  updated_at timestamptz not null default now()
);
alter table public.site_content enable row level security;
drop policy if exists "content_public_read" on public.site_content;
create policy "content_public_read" on public.site_content for select using (true);
drop policy if exists "content_admin_write" on public.site_content;
create policy "content_admin_write" on public.site_content for all using (public.is_admin()) with check (public.is_admin());

-- 3) ROBOT ANTI-PAUSA ----------------------------------------------------
--    Supabase pausa los proyectos gratuitos con poca actividad en 7 días.
--    Un "robot" (Vercel Cron y/o GitHub Actions) llama a esta función cada
--    día o cada dos días: hace una pequeña escritura que cuenta como actividad.
create table if not exists public.keepalive (
  id int primary key default 1 check (id = 1),
  last_ping timestamptz not null default now(),
  pings bigint not null default 0
);
alter table public.keepalive enable row level security;   -- los visitantes no pueden leerla
drop policy if exists "keepalive_admin_read" on public.keepalive;
create policy "keepalive_admin_read" on public.keepalive for select using (public.is_admin());   -- el panel muestra el último latido

create or replace function public.keepalive_ping()
returns json language plpgsql security definer set search_path = public as $$
begin
  insert into public.keepalive (id, last_ping, pings) values (1, now(), 1)
  on conflict (id) do update set last_ping = now(), pings = keepalive.pings + 1;
  return json_build_object('ok', true, 'at', now());
end;
$$;
revoke all on function public.keepalive_ping() from public;
grant execute on function public.keepalive_ping() to anon, authenticated;

-- 4) FOTOS (Storage) -------------------------------------------------------
insert into storage.buckets (id, name, public) values ('site-media', 'site-media', true)
on conflict (id) do update set public = true;

drop policy if exists "media_public_read" on storage.objects;
create policy "media_public_read" on storage.objects for select using (bucket_id = 'site-media');
drop policy if exists "media_admin_insert" on storage.objects;
create policy "media_admin_insert" on storage.objects for insert with check (bucket_id = 'site-media' and public.is_admin());
drop policy if exists "media_admin_update" on storage.objects;
create policy "media_admin_update" on storage.objects for update using (bucket_id = 'site-media' and public.is_admin());
drop policy if exists "media_admin_delete" on storage.objects;
create policy "media_admin_delete" on storage.objects for delete using (bucket_id = 'site-media' and public.is_admin());

-- 5) DESPUÉS de crear tu usuario, ejecuta supabase/2-crear-administrador.sql
