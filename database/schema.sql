-- =========================================================
-- English Master - Esquema de base de datos para Supabase
-- =========================================================
-- Ejecuta este script completo en el SQL Editor de tu proyecto
-- de Supabase (Project > SQL Editor > New query).
-- =========================================================

-- Extensión necesaria para generar UUIDs
create extension if not exists "pgcrypto";

-- =========================================================
-- Tabla: usuarios (perfil extendido, vinculado a auth.users)
-- =========================================================
create table if not exists usuarios (
  id uuid primary key references auth.users(id) on delete cascade,
  nombre text not null,
  correo text not null unique,
  foto_url text,
  nivel text default 'A1',
  xp integer default 0,
  racha_dias integer default 0,
  rol text default 'estudiante' check (rol in ('estudiante', 'admin')),
  creado_en timestamptz default now()
);

-- =========================================================
-- Tabla: cursos
-- =========================================================
create table if not exists cursos (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  descripcion text,
  nivel text not null check (nivel in ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
  categoria text default 'General', -- Gramática, Listening, Speaking, Vocabulary, etc.
  cantidad_lecciones integer default 0,
  duracion text,
  imagen_url text,
  creado_en timestamptz default now()
);

-- =========================================================
-- Tabla: lecciones
-- =========================================================
create table if not exists lecciones (
  id uuid primary key default gen_random_uuid(),
  curso_id uuid references cursos(id) on delete cascade,
  titulo text not null,
  explicacion text,
  ejemplos text[],
  vocabulario jsonb default '[]', -- [{ palabra, traduccion, imagen_url, audio_url }]
  imagen_url text,
  duracion text,
  orden integer default 1,
  creado_en timestamptz default now()
);

-- =========================================================
-- Tabla: ejercicios (asociados a una lección)
-- =========================================================
create table if not exists ejercicios (
  id uuid primary key default gen_random_uuid(),
  leccion_id uuid references lecciones(id) on delete cascade,
  tipo text not null check (tipo in ('seleccion_multiple', 'completar', 'relacionar', 'ordenar', 'traducir')),
  creado_en timestamptz default now()
);

-- =========================================================
-- Tabla: examenes (por nivel) - se crea antes que "preguntas"
-- porque "preguntas" tiene una referencia hacia esta tabla
-- =========================================================
create table if not exists examenes (
  id uuid primary key default gen_random_uuid(),
  titulo text not null,
  nivel text not null check (nivel in ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
  duracion_minutos integer default 20,
  creado_en timestamptz default now()
);

-- =========================================================
-- Tabla: preguntas (contenido de cada ejercicio o examen)
-- =========================================================
create table if not exists preguntas (
  id uuid primary key default gen_random_uuid(),
  ejercicio_id uuid references ejercicios(id) on delete cascade,
  examen_id uuid references examenes(id) on delete cascade,
  enunciado text not null,
  opciones jsonb, -- usado en selección múltiple
  pares jsonb, -- usado en ejercicios de relacionar: [{izquierda, derecha}]
  palabras text[], -- usado en ejercicios de ordenar
  respuesta_correcta text,
  respuestas_alternativas text[],
  creado_en timestamptz default now()
);

-- =========================================================
-- Tabla: respuestas (respuestas individuales de los usuarios)
-- =========================================================
create table if not exists respuestas (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid references usuarios(id) on delete cascade,
  pregunta_id uuid references preguntas(id) on delete cascade,
  respuesta_dada text,
  es_correcta boolean,
  creado_en timestamptz default now()
);

-- =========================================================
-- Tabla: progreso (inscripción y avance del usuario en cursos/lecciones)
-- =========================================================
create table if not exists progreso (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid references usuarios(id) on delete cascade,
  curso_id uuid references cursos(id) on delete cascade,
  leccion_id uuid references lecciones(id) on delete cascade,
  completada boolean default false,
  porcentaje integer default 0,
  completado_en timestamptz,
  creado_en timestamptz default now(),
  unique (usuario_id, leccion_id)
);

-- =========================================================
-- Tabla: resultados (resultado final de cada examen presentado)
-- =========================================================
create table if not exists resultados (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid references usuarios(id) on delete cascade,
  examen_id uuid references examenes(id) on delete cascade,
  nota integer not null,
  respuestas_correctas integer default 0,
  respuestas_incorrectas integer default 0,
  tiempo_segundos integer default 0,
  creado_en timestamptz default now()
);

-- =========================================================
-- Tabla: insignias (badges obtenidas por el usuario)
-- =========================================================
create table if not exists insignias (
  id uuid primary key default gen_random_uuid(),
  usuario_id uuid references usuarios(id) on delete cascade,
  nombre text not null,
  icono text default 'bi-award',
  obtenida_en timestamptz default now()
);

-- =========================================================
-- Tabla: clases (grupos/salones donde el admin agrupa estudiantes
-- y les asigna cursos concretos del catálogo)
-- =========================================================
create table if not exists clases (
  id uuid primary key default gen_random_uuid(),
  nombre text not null,
  descripcion text,
  nivel text default 'A1' check (nivel in ('A1', 'A2', 'B1', 'B2', 'C1', 'C2')),
  profesor_id uuid references usuarios(id) on delete set null,
  codigo_acceso text unique,
  activa boolean default true,
  creado_en timestamptz default now()
);

-- =========================================================
-- Tabla: clase_estudiantes (estudiantes matriculados en una clase)
-- =========================================================
create table if not exists clase_estudiantes (
  id uuid primary key default gen_random_uuid(),
  clase_id uuid references clases(id) on delete cascade,
  usuario_id uuid references usuarios(id) on delete cascade,
  asignado_en timestamptz default now(),
  unique (clase_id, usuario_id)
);

-- =========================================================
-- Tabla: clase_cursos (cursos asignados/habilitados para una clase)
-- =========================================================
create table if not exists clase_cursos (
  id uuid primary key default gen_random_uuid(),
  clase_id uuid references clases(id) on delete cascade,
  curso_id uuid references cursos(id) on delete cascade,
  asignado_en timestamptz default now(),
  fecha_limite date,
  unique (clase_id, curso_id)
);

-- =========================================================
-- Función: sumar_xp (usada al completar lecciones)
-- =========================================================
create or replace function sumar_xp(p_usuario_id uuid, p_xp integer)
returns void as $$
begin
  update usuarios set xp = xp + p_xp where id = p_usuario_id;
end;
$$ language plpgsql security definer;

-- =========================================================
-- Función y trigger: crea automáticamente el perfil en "usuarios"
-- cuando se registra un nuevo usuario en auth.users.
-- Es necesario porque cuando el proyecto tiene "Confirm email"
-- activado, auth.signUp() no crea una sesión hasta que el usuario
-- confirma su correo: si el perfil se intenta insertar desde el
-- cliente en ese momento, auth.uid() aún es null y la política RLS
-- "Usuario se registra" bloquea el insert silenciosamente, dejando
-- al usuario sin fila en "usuarios" para siempre. Este trigger corre
-- con privilegios elevados (security definer) y no depende de sesión.
-- =========================================================
create or replace function public.handle_new_user()
returns trigger as $$
begin
  insert into public.usuarios (id, nombre, correo, nivel, xp)
  values (
    new.id,
    coalesce(new.raw_user_meta_data->>'full_name', split_part(new.email, '@', 1)),
    new.email,
    'A1',
    0
  )
  on conflict (id) do nothing;
  return new;
end;
$$ language plpgsql security definer set search_path = public;

drop trigger if exists on_auth_user_created on auth.users;
create trigger on_auth_user_created
  after insert on auth.users
  for each row execute function public.handle_new_user();

-- =========================================================
-- MIGRACIÓN: sistema de niveles MCER completo (A1-C2)
-- Si ya habías corrido una versión anterior de este script, las tablas
-- "cursos", "examenes" y "clases" quedaron con el check antiguo
-- ('Básico'/'Intermedio'/'Avanzado'). Este bloque:
--   1) normaliza filas existentes al nuevo esquema de 6 niveles, y
--   2) reemplaza los check constraints para permitir A1, A2, B1, B2, C1, C2.
-- Es seguro volver a correrlo las veces que sea necesario.
-- =========================================================
update cursos set nivel = 'A1' where nivel = 'Básico';
update cursos set nivel = 'B1' where nivel = 'Intermedio';
update cursos set nivel = 'C1' where nivel = 'Avanzado';

update examenes set nivel = 'A1' where nivel = 'Básico';
update examenes set nivel = 'B1' where nivel = 'Intermedio';
update examenes set nivel = 'C1' where nivel = 'Avanzado';

update clases set nivel = 'A1' where nivel = 'Básico';
update clases set nivel = 'B1' where nivel = 'Intermedio';
update clases set nivel = 'C1' where nivel = 'Avanzado';

update usuarios set nivel = 'A1' where nivel = 'Básico';
update usuarios set nivel = 'B1' where nivel = 'Intermedio';
update usuarios set nivel = 'C1' where nivel = 'Avanzado';

alter table cursos drop constraint if exists cursos_nivel_check;
alter table cursos add constraint cursos_nivel_check check (nivel in ('A1', 'A2', 'B1', 'B2', 'C1', 'C2'));

alter table examenes drop constraint if exists examenes_nivel_check;
alter table examenes add constraint examenes_nivel_check check (nivel in ('A1', 'A2', 'B1', 'B2', 'C1', 'C2'));

alter table clases drop constraint if exists clases_nivel_check;
alter table clases add constraint clases_nivel_check check (nivel in ('A1', 'A2', 'B1', 'B2', 'C1', 'C2'));

alter table usuarios alter column nivel set default 'A1';

-- =========================================================
-- Índices recomendados para mejorar el rendimiento
-- =========================================================
create index if not exists idx_lecciones_curso on lecciones(curso_id);
create index if not exists idx_ejercicios_leccion on ejercicios(leccion_id);
create index if not exists idx_preguntas_ejercicio on preguntas(ejercicio_id);
create index if not exists idx_preguntas_examen on preguntas(examen_id);
create index if not exists idx_progreso_usuario on progreso(usuario_id);
create index if not exists idx_resultados_usuario on resultados(usuario_id);
create index if not exists idx_respuestas_usuario on respuestas(usuario_id);
create index if not exists idx_clase_estudiantes_clase on clase_estudiantes(clase_id);
create index if not exists idx_clase_estudiantes_usuario on clase_estudiantes(usuario_id);
create index if not exists idx_clase_cursos_clase on clase_cursos(clase_id);
create index if not exists idx_clase_cursos_curso on clase_cursos(curso_id);

-- =========================================================
-- Storage: bucket para fotos de perfil
-- =========================================================
insert into storage.buckets (id, name, public)
values ('avatars', 'avatars', true)
on conflict (id) do nothing;

-- =========================================================
-- Row Level Security (RLS)
-- =========================================================
alter table usuarios enable row level security;
alter table progreso enable row level security;
alter table respuestas enable row level security;
alter table resultados enable row level security;
alter table insignias enable row level security;
alter table cursos enable row level security;
alter table lecciones enable row level security;
alter table ejercicios enable row level security;
alter table preguntas enable row level security;
alter table examenes enable row level security;
alter table clases enable row level security;
alter table clase_estudiantes enable row level security;
alter table clase_cursos enable row level security;

-- Lectura pública de contenido educativo
drop policy if exists "Cursos visibles para todos" on cursos;
create policy "Cursos visibles para todos" on cursos for select using (true);
drop policy if exists "Lecciones visibles para todos" on lecciones;
create policy "Lecciones visibles para todos" on lecciones for select using (true);
drop policy if exists "Ejercicios visibles para todos" on ejercicios;
create policy "Ejercicios visibles para todos" on ejercicios for select using (true);
drop policy if exists "Preguntas visibles para todos" on preguntas;
create policy "Preguntas visibles para todos" on preguntas for select using (true);
drop policy if exists "Examenes visibles para todos" on examenes;
create policy "Examenes visibles para todos" on examenes for select using (true);

-- Solo administradores pueden modificar contenido educativo
drop policy if exists "Admins gestionan cursos" on cursos;
create policy "Admins gestionan cursos" on cursos for all using (
  exists (select 1 from usuarios where id = auth.uid() and rol = 'admin')
);
drop policy if exists "Admins gestionan lecciones" on lecciones;
create policy "Admins gestionan lecciones" on lecciones for all using (
  exists (select 1 from usuarios where id = auth.uid() and rol = 'admin')
);
drop policy if exists "Admins gestionan ejercicios" on ejercicios;
create policy "Admins gestionan ejercicios" on ejercicios for all using (
  exists (select 1 from usuarios where id = auth.uid() and rol = 'admin')
);
drop policy if exists "Admins gestionan preguntas" on preguntas;
create policy "Admins gestionan preguntas" on preguntas for all using (
  exists (select 1 from usuarios where id = auth.uid() and rol = 'admin')
);
drop policy if exists "Admins gestionan examenes" on examenes;
create policy "Admins gestionan examenes" on examenes for all using (
  exists (select 1 from usuarios where id = auth.uid() and rol = 'admin')
);

-- Usuarios: el perfil es visible para cualquier usuario autenticado (lo necesitan
-- el ranking público y el panel de administración); solo el dueño puede editarlo
-- (ver política de "update" abajo). La condición anterior (rol = 'admin' AND id =
-- auth.uid()) era equivalente a "auth.uid() = id", por lo que en la práctica nadie
-- -ni siquiera los admins- podía ver perfiles ajenos, rompiendo /ranking y /admin/usuarios.
drop policy if exists "Usuario ve su perfil" on usuarios;
create policy "Usuario ve su perfil" on usuarios for select using (true);

drop policy if exists "Usuario edita su perfil" on usuarios;
create policy "Usuario edita su perfil" on usuarios for update using (auth.uid() = id);

drop policy if exists "Usuario se registra" on usuarios;
create policy "Usuario se registra" on usuarios for insert with check (auth.uid() = id);
drop policy if exists "Admin elimina usuarios" on usuarios;
create policy "Admin elimina usuarios" on usuarios for delete using (
  exists (select 1 from usuarios u where u.id = auth.uid() and u.rol = 'admin')
);

-- Progreso: cada usuario ve y gestiona su propio progreso
drop policy if exists "Usuario gestiona su progreso" on progreso;
create policy "Usuario gestiona su progreso" on progreso for all using (auth.uid() = usuario_id);

-- Respuestas: cada usuario gestiona sus propias respuestas
drop policy if exists "Usuario gestiona sus respuestas" on respuestas;
create policy "Usuario gestiona sus respuestas" on respuestas for all using (auth.uid() = usuario_id);

-- Resultados: usuario ve los suyos, admin ve todos
drop policy if exists "Usuario ve sus resultados" on resultados;
create policy "Usuario ve sus resultados" on resultados for select using (
  auth.uid() = usuario_id or exists (select 1 from usuarios where id = auth.uid() and rol = 'admin')
);
drop policy if exists "Usuario crea sus resultados" on resultados;
create policy "Usuario crea sus resultados" on resultados for insert with check (auth.uid() = usuario_id);

-- Insignias: usuario ve las suyas, admin ve todas
drop policy if exists "Usuario ve sus insignias" on insignias;
create policy "Usuario ve sus insignias" on insignias for select using (
  auth.uid() = usuario_id or exists (select 1 from usuarios where id = auth.uid() and rol = 'admin')
);

-- =========================================================
-- Clases: el admin (o el profesor asignado) gestiona todo; un
-- estudiante solo ve las clases y asignaciones de curso donde
-- él mismo está matriculado.
-- =========================================================
drop policy if exists "Admin gestiona clases" on clases;
create policy "Admin gestiona clases" on clases for all using (
  exists (select 1 from usuarios where id = auth.uid() and rol = 'admin')
);
drop policy if exists "Profesor ve su clase" on clases;
create policy "Profesor ve su clase" on clases for select using (
  auth.uid() = profesor_id
  or exists (select 1 from clase_estudiantes ce where ce.clase_id = id and ce.usuario_id = auth.uid())
);

drop policy if exists "Admin gestiona matriculas" on clase_estudiantes;
create policy "Admin gestiona matriculas" on clase_estudiantes for all using (
  exists (select 1 from usuarios where id = auth.uid() and rol = 'admin')
);
drop policy if exists "Estudiante ve su matricula" on clase_estudiantes;
create policy "Estudiante ve su matricula" on clase_estudiantes for select using (
  auth.uid() = usuario_id
  or exists (select 1 from clases c where c.id = clase_id and c.profesor_id = auth.uid())
);

drop policy if exists "Admin gestiona cursos de clase" on clase_cursos;
create policy "Admin gestiona cursos de clase" on clase_cursos for all using (
  exists (select 1 from usuarios where id = auth.uid() and rol = 'admin')
);
drop policy if exists "Miembro ve cursos de su clase" on clase_cursos;
create policy "Miembro ve cursos de su clase" on clase_cursos for select using (
  exists (
    select 1 from clase_estudiantes ce
    where ce.clase_id = clase_cursos.clase_id and ce.usuario_id = auth.uid()
  )
  or exists (select 1 from clases c where c.id = clase_cursos.clase_id and c.profesor_id = auth.uid())
);

-- =========================================================
-- Datos de ejemplo (opcional) - descomenta para poblar cursos base
-- =========================================================
-- insert into cursos (titulo, descripcion, nivel, categoria, cantidad_lecciones, duracion) values
-- ('Inglés Básico', 'Fundamentos del idioma inglés para principiantes.', 'Básico', 'General', 10, '5 horas'),
-- ('Inglés Intermedio', 'Refuerza tu gramática y vocabulario intermedio.', 'Intermedio', 'General', 12, '6 horas'),
-- ('Inglés Avanzado', 'Domina estructuras complejas y fluidez avanzada.', 'Avanzado', 'General', 14, '7 horas'),
-- ('Gramática Esencial', 'Reglas gramaticales explicadas de forma práctica.', 'Intermedio', 'Gramática', 8, '4 horas'),
-- ('Listening Activo', 'Mejora tu comprensión auditiva con audios reales.', 'Intermedio', 'Listening', 10, '5 horas'),
-- ('Speaking con Confianza', 'Practica tu pronunciación y fluidez al hablar.', 'Avanzado', 'Speaking', 10, '5 horas'),
-- ('Vocabulary Builder', 'Amplía tu vocabulario con tarjetas interactivas.', 'Básico', 'Vocabulary', 12, '4 horas');
