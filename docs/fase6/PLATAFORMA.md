# Cuentas, resultados y LTI: lo que queda preparado (fase 6)

Hoy el juego funciona **solo en modo invitado**: todo se guarda en el navegador de cada estudiante. No hay cuentas, base de datos ni conexión con la plataforma de la universidad. Esta fase deja definidas las piezas para agregarlas después sin cambiar el juego.

## Piezas en el código

| Archivo | Qué hace hoy | Qué hará después |
|---|---|---|
| `src/platform/tracking.js` | Guarda en la partida las decisiones, los aciertos, los errores por tipo, los días y el tiempo de juego (`S.stats`, `S.playMs`). | Lo mismo; esos datos alimentan los resultados. |
| `src/platform/summary.js` | Calcula el resumen y el puntaje sugerido (60 % precisión, 20 % lecciones, 20 % turnos, con pesos configurables), las estadísticas de la clase y el CSV. Deja fuera las partidas con `S.cheat`. | Lo mismo, del lado del profesor. |
| `src/platform/results.js` | Define `Result` (`user_id`, `class_id`, `activity_id`, `score`, `max_score`, `completed_at`) y la interfaz `ProgressStore`. | Es el contrato entre el juego y cualquier almacenamiento. |
| `src/platform/adapters/local.js` | Modo invitado (localStorage). | Seguirá existiendo aunque haya cuentas. |
| `src/platform/adapters/supabase.js` | Solo una plantilla, sin el SDK. | Auth, Postgres y RLS. |
| `src/platform/lti.js` | Convierte un `Result` en una nota de LTI AGS (`PendingManual`: el profesor confirma). | Se enviará desde un servidor, nunca desde el navegador. |

## Tablas propuestas para Supabase (Postgres)

```sql
create table classes   (id uuid primary key default gen_random_uuid(), name text not null, teacher_id uuid not null references auth.users);
create table enrollments (class_id uuid references classes on delete cascade, user_id uuid references auth.users on delete cascade, primary key (class_id, user_id));
create table saves     (user_id uuid primary key references auth.users on delete cascade, data jsonb not null, schema_version int not null, updated_at timestamptz default now());
create table results   (id bigint generated always as identity primary key, user_id uuid not null references auth.users, class_id uuid not null references classes,
                        activity_id text not null, score numeric not null, max_score numeric not null, completed_at timestamptz not null, detail jsonb);

alter table saves enable row level security;
alter table results enable row level security;
-- each student reads and writes only their own save
create policy own_save on saves for all using (auth.uid() = user_id) with check (auth.uid() = user_id);
-- a student inserts only their own results; the class teacher reads the results of the class
create policy insert_own_result on results for insert with check (auth.uid() = user_id);
create policy read_own_result on results for select using (auth.uid() = user_id);
create policy teacher_reads_class on results for select using (exists (select 1 from classes c where c.id = results.class_id and c.teacher_id = auth.uid()));
```

## LTI 1.3

- La universidad registra la herramienta en su plataforma (Moodle, Canvas, Blackboard, Brightspace…) con LTI 1.3 Advantage.
- Un servidor pequeño (por ejemplo una función de Supabase) recibe el lanzamiento, valida el token y abre el juego con la clase y la actividad.
- Al terminar, el servidor envía la nota con el servicio AGS usando `toAgsScore`. El navegador nunca guarda claves privadas.
- El puntaje es **sugerido**: se envía como `PendingManual` para que el profesor lo confirme. La nota oficial queda en la plataforma.

## Privacidad

- Los datos de ejemplo del panel son ficticios.
- Al agregar una partida real por código, el panel calcula todo en el navegador y no envía nada.
- Antes de activar cuentas hay que definir con la universidad: el consentimiento, el tiempo de conservación de los datos y el cumplimiento de la Ley 1581 de 2012 de protección de datos personales.
