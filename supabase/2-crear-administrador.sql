-- =====================================================================
--  PASO 3 (después de crear tu usuario en Authentication > Users)
--  1) Cambia TU_CORREO@EJEMPLO.COM por el correo con el que creaste el usuario.
--  2) Pégalo en Supabase > SQL Editor y pulsa Run.
--  Sin este paso el panel dirá: "Esta cuenta no tiene permisos".
-- =====================================================================
insert into public.admins (user_id)
select id from auth.users where email = 'TU_CORREO@EJEMPLO.COM'
on conflict do nothing;

-- Comprobación (debe salir 1 fila con tu correo):
select u.email, a.user_id from public.admins a join auth.users u on u.id = a.user_id;
