-- MYROS · JTBD-01 · estructura de la base de datos.
-- Sale del modelo de la tarea 02 (Contexto/JTBD/JTBD-01/Entidades-JTBD-01/E-01.md).
-- Se ejecuta una vez en Supabase (SQL Editor) antes de seed.sql.
-- Las vistas del modelo (Home, listado, panel y filtros) no son tablas: la app las compone.

-- A. Catálogos ---------------------------------------------------------------
create table ambitos (
  id text primary key,
  nombre text not null,
  nivel text not null check (nivel in ('estatal', 'autonomico', 'local')),
  padre_id text references ambitos
);

create table secciones (
  id text primary key,
  nombre text not null,
  slug text unique not null,
  color text not null,                -- modo de color del sistema de diseño
  descripcion_breve text not null,
  tipo_contenido text unique not null check (tipo_contenido in ('termino', 'tema', 'historia', 'recurso')),
  orden int not null,
  extra jsonb not null default '{}'   -- entradilla y bloques propios de cada sección
);

create table aspectos (
  id text primary key,                -- también es el valor del filtro en la URL
  nombre text not null,
  descripcion_breve text,
  orden int not null,
  estado text not null default 'borrador' check (estado in ('borrador', 'publicado'))
);

create table perspectivas (
  id text primary key,
  nombre text not null,
  descripcion text not null,
  orden int not null
);

create table formatos (
  id text primary key,
  nombre text not null
);

-- D. Procedencia (antes que Contenido, porque Recurso la usa) -----------------
create table organizaciones (
  id text primary key,
  nombre text not null,
  tipo text not null,
  web text,
  ambito_id text references ambitos
);

create table fuentes (
  id text primary key,
  titulo text not null,
  organizacion_id text references organizaciones,
  url text,
  fecha_consulta date
);

-- B. Contenido: la ficha base y sus cuatro tipos ----------------------------
create table contenidos (
  id text primary key,                -- slug estable, el mismo de la URL
  seccion_id text not null references secciones,
  titulo text not null,
  que_es text not null,               -- presentación de la ficha
  resumen_card text not null,         -- línea que se ve en la card
  formato_id text references formatos,
  tiempo_lectura int check (tiempo_lectura > 0),
  ambito_id text references ambitos,
  fecha_publicacion date,
  fecha_revision date,
  destacado boolean not null default false,
  recomendado boolean not null default false,  -- «Recomendado para empezar» de la home
  nota_novedad text,                  -- frase de la lista de novedades
  estado text not null default 'borrador' check (estado in ('borrador', 'en_revision', 'publicado', 'archivado'))
);

create table terminos (
  contenido_id text primary key references contenidos on delete cascade,
  variantes text[] not null default '{}',
  cuerpo jsonb not null default '{}'  -- se dice / se evita, apartados y «no confundir con»
);

create table temas (
  contenido_id text primary key references contenidos on delete cascade,
  grupo text,                         -- bloque de la página de Información
  pasos jsonb not null default '[]',
  desarrollo jsonb not null default '[]',
  preguntas_frecuentes jsonb not null default '[]'
);

create table historias (
  contenido_id text primary key references contenidos on delete cascade,
  persona text not null,              -- nombre o seudónimo y edad
  contexto text,                      -- situación que se ve en la card
  momento_vital text,                 -- etapa: filtro propio de la sección
  perspectiva_narradora_id text references perspectivas,
  portada boolean not null default false,
  duracion_audio integer,             -- minutos del audio, si lo hay (la lectura va en contenidos.tiempo_lectura)
  narrativa jsonb not null default '[]',
  cita jsonb,
  preguntas jsonb not null default '[]',
  anonimizada boolean not null default true,
  consentimiento boolean not null default false
);

create table recursos (
  contenido_id text primary key references contenidos on delete cascade,
  tipo_recurso text not null,
  organizacion_id text references organizaciones,
  url_origen text,
  fecha_ultima_comprobacion date,
  documento_aplica_a text,
  documento_fecha text,
  documento_url_pdf text,
  publico text,
  modalidad text,
  cuerpo jsonb not null default '{}'  -- a quién le sirve y alcance
);

create table contenido_aspectos (
  contenido_id text references contenidos on delete cascade,
  aspecto_id text references aspectos,
  orden int not null default 1,
  primary key (contenido_id, aspecto_id)
);

-- Sin filas significa «para todas las perspectivas».
create table contenido_perspectivas (
  contenido_id text references contenidos on delete cascade,
  perspectiva_id text references perspectivas,
  primary key (contenido_id, perspectiva_id)
);

create table contenido_fuentes (
  contenido_id text references contenidos on delete cascade,
  fuente_id text references fuentes,
  orden int not null default 1,
  primary key (contenido_id, fuente_id)
);

-- C. Relaciones y síntesis --------------------------------------------------
create table relaciones (
  id bigint generated always as identity primary key,
  origen_id text not null references contenidos on delete cascade,
  destino_id text not null references contenidos on delete cascade,
  tipo text not null check (tipo in ('para_saber_mas', 'desarrolla', 'relacionado', 'recomienda')),
  orden int not null default 1,
  unique (origen_id, destino_id, tipo),
  check (origen_id <> destino_id)
);

create table lo_esencial (
  aspecto_id text primary key references aspectos,
  revisado_por text,
  fecha_revision date
);

create table lo_esencial_fuentes (
  aspecto_id text references lo_esencial on delete cascade,
  fuente_id text references fuentes,
  primary key (aspecto_id, fuente_id)
);

-- Un punto pertenece a un «Lo esencial» o a una ficha, nunca a los dos.
create table puntos_clave (
  id bigint generated always as identity primary key,
  aspecto_id text references lo_esencial on delete cascade,
  contenido_id text references contenidos on delete cascade,
  orden int not null,
  texto text not null,
  enlace_contenido_id text references contenidos,
  check (num_nonnulls(aspecto_id, contenido_id) = 1)
);

-- Diálogo de Contacto: lo único que el recorrido guarda. No pide datos personales.
create table mensajes (
  id uuid primary key default gen_random_uuid(),
  texto text not null check (char_length(btrim(texto)) between 10 and 2000),
  pagina text,
  creado_en timestamptz not null default now()
);

create index on contenidos (seccion_id);
create index on contenido_aspectos (aspecto_id);
create index on relaciones (destino_id);
create index on puntos_clave (contenido_id);

-- Permisos ------------------------------------------------------------------
-- Cualquiera lee los catálogos y lo publicado; los mensajes se pueden enviar,
-- pero no leer desde la web (solo desde el panel de Supabase).
do $$
declare t text;
begin
  foreach t in array array[
    'ambitos', 'secciones', 'aspectos', 'perspectivas', 'formatos', 'organizaciones', 'fuentes',
    'terminos', 'temas', 'historias', 'recursos', 'contenido_aspectos', 'contenido_perspectivas',
    'contenido_fuentes', 'relaciones', 'lo_esencial', 'lo_esencial_fuentes', 'puntos_clave'
  ] loop
    execute format('alter table %I enable row level security', t);
    execute format('create policy lectura on %I for select to anon, authenticated using (true)', t);
    execute format('grant select on %I to anon, authenticated', t);
  end loop;
end $$;

alter table contenidos enable row level security;
create policy lectura_publicados on contenidos for select to anon, authenticated using (estado = 'publicado');
grant select on contenidos to anon, authenticated;

alter table mensajes enable row level security;
create policy enviar on mensajes for insert to anon, authenticated with check (true);
grant insert (texto, pagina) on mensajes to anon, authenticated;
