-- ======================================
-- UNIFIX - ARREGLO DE PERMISOS (RLS)
-- Ejecutar en: Supabase Dashboard > SQL Editor > New query > Run
-- ======================================

-- --------------------------------------
-- 1. INCIDENCIAS
-- --------------------------------------
alter table public.incidencias enable row level security;

-- Fecha automática al crear una incidencia
alter table public.incidencias alter column creado_en set default now();
alter table public.incidencias alter column estado set default 'pendiente';

-- Borrar políticas antiguas (por si existen)
drop policy if exists "lectura_publica" on public.incidencias;
drop policy if exists "insertar_incidencia" on public.incidencias;
drop policy if exists "actualizar_incidencia" on public.incidencias;
drop policy if exists "borrar_incidencia" on public.incidencias;

-- Cualquier usuario (logueado o no) PUEDE VER las incidencias
-- Esto resuelve: "no me aparece la incidencia que registró otro usuario"
create policy "lectura_publica"
on public.incidencias for select
to authenticated, anon
using (true);

-- Un usuario autenticado PUEDE REGISTRAR solo con su propio id
-- Esto resuelve: "cada que registro una incidencia no se registra"
create policy "insertar_incidencia"
on public.incidencias for insert
to authenticated
with check (auth.uid() = usuario_id);

-- Los usuarios autenticados pueden actualizar estado/descripción
-- (necesario para que el administrador cambie pendiente -> solucionada)
create policy "actualizar_incidencia"
on public.incidencias for update
to authenticated
using (true)
with check (true);

-- Los usuarios autenticados pueden eliminar incidencias
create policy "borrar_incidencia"
on public.incidencias for delete
to authenticated
using (true);

-- --------------------------------------
-- 2. PERFILES
-- --------------------------------------
alter table public.perfiles enable row level security;

drop policy if exists "lectura_perfiles" on public.perfiles;
drop policy if exists "insertar_perfil" on public.perfiles;
drop policy if exists "actualizar_perfil" on public.perfiles;

-- Todos pueden ver los perfiles (necesario para listar usuarios)
create policy "lectura_perfiles"
on public.perfiles for select
to authenticated, anon
using (true);

-- Cada usuario crea SU propio perfil (id = su id de auth)
create policy "insertar_perfil"
on public.perfiles for insert
to authenticated
with check (auth.uid() = id);

-- Cada usuario actualiza SU propio perfil
create policy "actualizar_perfil"
on public.perfiles for update
to authenticated
using (auth.uid() = id)
with check (auth.uid() = id);

-- ======================================
-- FIN DEL ARREGLO
-- ======================================
