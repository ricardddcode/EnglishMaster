# English Master 🇬🇧

Plataforma web moderna para aprender inglés. Construida con **React (JavaScript)**,
**Bootstrap 5**, **React Router** y **Supabase** (autenticación, base de datos y
almacenamiento).

## 🚀 Tecnologías

- React 18 + Vite (JavaScript, sin TypeScript)
- Bootstrap 5 + Bootstrap Icons
- React Router DOM v6
- Supabase (Auth, Database, Storage)
- React Toastify (notificaciones)

## 📁 Estructura del proyecto

```
src/
  components/   Componentes reutilizables (Navbar, Footer, tarjetas, ejercicios...)
  pages/        Páginas de la aplicación (Landing, Dashboard, Cursos, Admin...)
  layouts/      Layouts (público, dashboard, administrador)
  hooks/        Hooks personalizados (useAuth, useTheme, useToast, useDebounce)
  services/     Funciones que hablan con Supabase (auth, cursos, lecciones...)
  context/      Contextos globales (Auth y Theme)
  routes/       Definición centralizada de rutas
  styles/       Estilos globales (paleta azul/blanco/amarillo)
database/
  schema.sql    Script SQL completo para crear todas las tablas en Supabase
```

## ⚙️ Configuración

### 1. Instalar dependencias

```bash
npm install
```

### 2. Crear proyecto en Supabase

1. Ve a [supabase.com](https://supabase.com) y crea un nuevo proyecto.
2. Ve a **SQL Editor** y ejecuta el contenido completo de `database/schema.sql`.
   Esto crea todas las tablas (`usuarios`, `cursos`, `lecciones`, `ejercicios`,
   `preguntas`, `respuestas`, `progreso`, `examenes`, `resultados`, `insignias`),
   sus relaciones, índices, políticas de seguridad (RLS) y el bucket de Storage
   para avatares.
3. Ve a **Project Settings > API** y copia:
   - `Project URL`
   - `anon public key`

### 3. Variables de entorno

Copia `.env.example` a `.env` y coloca tus credenciales:

```bash
cp .env.example .env
```

```
VITE_SUPABASE_URL=https://tu-proyecto.supabase.co
VITE_SUPABASE_ANON_KEY=tu_anon_key_aqui
```

### 4. Habilitar autenticación por correo en Supabase

En **Authentication > Providers**, asegúrate de que **Email** esté habilitado.
En **Authentication > URL Configuration**, agrega tu URL local (ej.
`http://localhost:5173`) como Redirect URL para que funcione la recuperación
de contraseña.

### 5. Crear tu primer usuario administrador

Regístrate normalmente desde la app y luego, en el SQL Editor de Supabase,
ejecuta:

```sql
update usuarios set rol = 'admin' where correo = 'tu@correo.com';
```

### 6. Ejecutar en desarrollo

```bash
npm run dev
```

### 7. Compilar para producción

```bash
npm run build
```

## 🎨 Diseño

Paleta principal: azul (`#1450A3`), blanco y un acento amarillo (`#FFC93C`),
con tarjetas modernas, bordes redondeados, sombras suaves y modo oscuro.

## 🧩 Funcionalidades incluidas

- Registro, login, recuperación de contraseña y logout con Supabase Auth
- Landing page completa (hero, beneficios, estadísticas, opiniones, FAQ, footer)
- Dashboard con progreso, racha, XP, cursos inscritos y próximo examen
- Catálogo de cursos con buscador, filtros por nivel y paginación
- Lecciones con explicación, ejemplos, vocabulario (flashcards + audio), imágenes
- 5 tipos de ejercicios interactivos con puntuación automática
- Exámenes por nivel con nota, respuestas correctas/incorrectas y tiempo
- Perfil editable con foto, XP, insignias y estadísticas
- Ranking de estudiantes por XP
- Panel administrador con CRUD completo de cursos, lecciones, preguntas,
  usuarios y visualización de resultados
- Modo oscuro, animaciones suaves, loader, toasts y validación de formularios

## 📌 Notas

- Este proyecto usa **JavaScript puro** (no TypeScript) como se solicitó.
- Los componentes de ejercicios (`components/Exercise*.jsx`) son genéricos y
  reciben la pregunta desde Supabase, listos para ampliarse.
- Recuerda ajustar las políticas RLS del `schema.sql` según tus necesidades
  reales de seguridad antes de pasar a producción.
