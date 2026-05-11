# Garden Quest — Especificaciones del Proyecto

> App personal de gestión de jardín de balcón. Cozy, visual, pixel art inspirado en Pokopia.
> Fecha de inicio: 2026-05-11

---

## Visión

Una aplicación web personal donde puedo gestionar mi jardín de balcón de forma visual e inmersiva.
El balcón es el centro: veo mis macetas, hago click en una planta, y recibo una guía personalizada
para esa semana basada en cuándo la planté y la época del año donde vivo.

Empieza con tomates cherry. Crece poco a poco.

---

## Stack

| Capa | Tecnología |
|------|-----------|
| Framework | Next.js 16+ (App Router) + TypeScript |
| Estilos | Tailwind CSS + design system custom |
| Animaciones | Framer Motion |
| Estado global | Zustand (con persistencia en localStorage) |
| Fechas | date-fns (differenceInDays, formatDistance…) |
| Contenido | Archivos `.ts` hardcodeados (plantas, guías, consejos) |
| Tests unitarios | Vitest + React Testing Library |
| Tests E2E | Playwright |
| Control de versiones | Git + GitHub |
| Deploy | Vercel (deploy automático desde rama `main`) |
| Idioma | Español |
| Sin backend | No hay servidor, no hay base de datos, no hay auth |

---

## Estilo Visual

- **Referencia**: Pokopia — pixel art con tonos pastel suaves
- **Paleta base**:
  - Verde suave: `#A8D5A2`, `#7EC8A4`
  - Tierra/madera: `#D4A574`, `#C17F59`
  - Cielo: `#B8E0F7`, `#E8F4FD`
  - Acento cálido: `#F4C984`, `#F7A8A8`
  - Fondo crema: `#FDF6EC`
- **Tipografía**: Press Start 2P (pixel, títulos) + una sans suave (cuerpo)
- **Sensación**: Cálido, lento, sin urgencia. Cada interacción tiene una pequeña animación

---

## Onboarding

Flujo multi-paso que se ejecuta **solo la primera vez**. Los datos se guardan en `localStorage`.

### Pasos

```
Paso 1 — Bienvenida + nombre/apodo
Paso 2 — Hemisferio (Norte / Sur)
Paso 3 — País o zona climática (selector con búsqueda)
Paso 4 — Tipo de balcón
          ☀️  Sol pleno     (6+ horas de sol directo)
          ⛅  Semisombra   (3–6 horas)
          🌥️  Sombra        (menos de 3 horas)
Paso 5 — Número de macetas (1–6, selector visual de macetas vacías)
Paso 6 — Experiencia previa
          🌱 Primera vez
          🌿 Algo de experiencia
          🍃 Tengo el pulgar verde
Paso 7 — ¡Tu primera planta! (obligatorio — elige una de las disponibles para tu perfil)
          Dos opciones:
          🌱 "Voy a plantar ahora" → fecha de siembra = hoy
          🪴 "Ya tengo una plantada" → selector de fecha pasada (¿cuándo la plantaste?)
Paso 8 — Resumen del jardín + confirmación
```

### Datos resultantes (`gq_profile`)

```ts
interface UserProfile {
  name: string;
  hemisphere: 'north' | 'south';
  country: string;
  balconyType: 'full-sun' | 'semi-shade' | 'shade';
  potCount: number; // 1–6
  experience: 'beginner' | 'intermediate' | 'expert';
  onboardingCompletedAt: string; // ISO date
}
```

---

## Modelo de Datos (localStorage)

```ts
// gq_profile — perfil del usuario (del onboarding)
interface UserProfile { ... } // ver arriba

// gq_garden — mis macetas
interface UserPlant {
  id: string;
  plantId: string;       // referencia al catálogo
  potPosition: number;   // 1–6
  nickname?: string;
  plantedAt: string;     // ISO date — el corazón del sistema de guías
                         // puede ser pasado si el usuario ya tenía la planta
  status: 'growing' | 'harvested' | 'resting';
}

// gq_tasks — tareas completadas
// Guardado como array JSON en localStorage bajo la clave 'gq_tasks'
interface TaskLog {
  userPlantId: string;
  weekNumber: number;
  taskIndex: number;
  completedAt: string; // ISO date
}
```

---

## Estructura de carpetas

```
garden-quest/
├── app/
│   ├── layout.tsx              ← layout raíz (fuentes, providers)
│   ├── page.tsx                ← entry point: redirect a /onboarding o /garden
│   ├── onboarding/
│   │   └── page.tsx
│   ├── garden/
│   │   └── page.tsx
│   ├── catalog/
│   │   ├── page.tsx            ← listado de plantas
│   │   └── [plantId]/
│   │       └── page.tsx        ← ficha de planta
│   └── plant/
│       └── [userPlantId]/
│           ├── page.tsx        ← detalle + guía de la semana
│           └── guide/
│               └── week/
│                   └── [n]/
│                       └── page.tsx   ← guía completa de la semana N
├── components/
│   ├── ui/                     ← componentes genéricos del design system
│   │   ├── Button.tsx
│   │   ├── Card.tsx
│   │   ├── PixelProgressBar.tsx
│   │   ├── StatBar.tsx
│   │   └── Badge.tsx
│   ├── onboarding/             ← pasos del flujo de onboarding
│   ├── garden/                 ← balcón, macetas, sprites
│   ├── plant/                  ← ficha, guía, tareas
│   └── catalog/                ← cards del catálogo
├── lib/
│   ├── store/
│   │   └── useGarden.ts        ← Zustand store con abstracción useGarden()
│   ├── logic/
│   │   ├── season.ts           ← cálculo de temporada actual
│   │   ├── week.ts             ← cálculo de semana de crecimiento
│   │   └── catalog-filter.ts   ← filtro de plantas por perfil
│   └── storage.ts              ← helpers de lectura/escritura en localStorage
├── data/
│   ├── plants/
│   │   └── cherry-tomato.ts    ← ficha + guías semana 1–16
│   └── index.ts                ← exporta todas las plantas y guías
├── types/
│   └── index.ts                ← todos los tipos compartidos (Plant, Guide, etc.)
├── tests/                      ← tests unitarios (Vitest)
└── e2e/                        ← tests E2E (Playwright)
```

---

## Tipos compartidos (`types/index.ts`)

```ts
export type Season = 'spring' | 'summer' | 'autumn' | 'winter'
export type ClimateType = 'mediterranean' | 'temperate' | 'tropical' | 'cold'
export type SubstrateType = 'universal' | 'sandy' | 'clay' | 'compost' | 'perlite'
export type BalconyType = 'full-sun' | 'semi-shade' | 'shade'
export type Hemisphere = 'north' | 'south'
export type Experience = 'beginner' | 'intermediate' | 'expert'
export type PlantStatus = 'growing' | 'harvested' | 'resting' | 'harvest-pending'
export type Difficulty = 'easy' | 'medium' | 'hard'
```

---

## Store Zustand (`lib/store/useGarden.ts`)

La interfaz pública del store — la UI solo usa esto, nunca toca localStorage directamente:

```ts
interface GardenStore {
  // Estado
  profile: UserProfile | null
  plants: UserPlant[]           // macetas del balcón
  taskLogs: TaskLog[]

  // Acciones — perfil
  saveProfile: (profile: UserProfile) => void

  // Acciones — plantas
  addPlant: (plant: UserPlant) => void
  removePlant: (userPlantId: string) => void
  updatePlantStatus: (userPlantId: string, status: PlantStatus) => void

  // Acciones — tareas
  completeTask: (log: TaskLog) => void
  isTaskCompleted: (userPlantId: string, week: number, taskIndex: number) => boolean

  // Computed helpers
  getPlantByPosition: (position: number) => UserPlant | undefined
  hasOnboarded: () => boolean
}
```

La persistencia usa el middleware `persist` de Zustand apuntando a las claves `gq_profile`, `gq_garden`, `gq_tasks`.
Cuando llegue auth, solo cambia la implementación interna del store — la interfaz `GardenStore` no cambia.

---

## Lógica de filtro del catálogo (`lib/logic/catalog-filter.ts`)

Una planta aparece en el catálogo si y solo si cumple **todas** estas condiciones:
1. Su `balconyTypes` incluye el `balconyType` del perfil
2. Si `seasonal === true`, sus `plantingSeasons` incluyen la temporada actual (calculada al vuelo)
3. Si `seasonal === false`, siempre visible

```ts
function isPlantAvailable(plant: Plant, profile: UserProfile, currentSeason: Season): boolean {
  const balconyOk = plant.balconyTypes.includes(profile.balconyType)
  const seasonOk = !plant.seasonal || plant.plantingSeasons.includes(currentSeason)
  return balconyOk && seasonOk
}
```

---

## Contenido (archivos .ts)

### Ficha de planta (tipo videojuego)

Cada planta tiene una ficha completa con sus estadísticas visuales, estilo RPG/videojuego:

```ts
interface Plant {
  id: string;
  name: string;
  emoji: string;
  description: string;
  difficulty: 'easy' | 'medium' | 'hard';
  totalWeeks: number;          // duración del ciclo de vida
  seasonal: boolean;           // true = solo cierta época, false = todo el año

  // Ficha de estadísticas (mostradas como barras o iconos pixel art)
  stats: {
    waterNeeds: 1 | 2 | 3 | 4 | 5;      // 1 = muy poco, 5 = mucho
    sunHours: number;                     // mínimo de horas de sol diarias
    sunHoursMax?: number;                 // rango superior opcional
    climate: ClimateType[];              // 'mediterranean' | 'temperate' | 'tropical' | 'cold'
    substrateType: SubstrateType[];      // 'universal' | 'sandy' | 'clay' | 'compost' | 'perlite'
    substrateNote?: string;              // descripción libre del sustrato ideal
    minPotVolumeLiters: number;          // volumen mínimo de maceta recomendado
  };

  // Compatibilidad con el perfil del usuario
  balconyTypes: BalconyType[];           // 'full-sun' | 'semi-shade' | 'shade'
  plantingSeasons: Season[];             // en qué temporadas se puede plantar
                                         // (según hemisferio del usuario)
}
```

**Ejemplo — Tomate Cherry:**
```ts
{
  id: 'cherry-tomato',
  name: 'Tomate Cherry',
  emoji: '🍅',
  difficulty: 'easy',
  totalWeeks: 16,
  seasonal: true,
  stats: {
    waterNeeds: 4,
    sunHours: 6,
    climate: ['mediterranean', 'temperate'],
    substrateType: ['universal', 'compost'],
    substrateNote: 'Rico en nutrientes, bien drenado. Mezcla de sustrato universal con perlita.',
    minPotVolumeLiters: 10,
  },
  balconyTypes: ['full-sun', 'semi-shade'],
  plantingSeasons: ['spring', 'summer'],
}
```

### Guías semanales

```ts
interface WeeklyGuide {
  plantId: string;
  weekNumber: number;            // semana desde la siembra
  title: string;
  description: string;
  season: Season;                // para qué temporada aplica

  // Siembra / trasplante (solo semanas relevantes)
  sowingInstructions?: SowingStep[];

  // Tareas de mantenimiento
  tasks: Task[];

  // Amenazas y enfermedades a vigilar esta semana
  threats: Threat[];

  // Herramientas necesarias esta semana
  tools: string[];

  // Materiales necesarios esta semana
  materials: string[];

  // Consejos extra
  tips: string[];
}

interface Task {
  index: number;
  label: string;
  emoji: string;
  estimatedMinutes: number;
}

interface SowingStep {
  step: number;
  instruction: string;
  emoji: string;
}

interface Threat {
  name: string;                  // ej. "Mosca blanca", "Oídio"
  emoji: string;
  description: string;           // cómo identificarla
  prevention: string;            // cómo prevenirla
  treatment?: string;            // qué hacer si aparece
}
```

---

## Pantallas

### `/` — Entry point
- Si `gq_profile` existe → redirect a `/garden`
- Si no → redirect a `/onboarding`

### `/onboarding` — Flujo de bienvenida
- Multi-paso con progress bar pixel art
- Animaciones de transición entre pasos
- Paso 7 obliga a plantar la primera planta (con opción de fecha pasada si ya la tiene)
- Al completar → guarda `gq_profile` + primera `UserPlant` y redirige a `/garden`

### `/garden` — Mi balcón (pantalla principal y hub de navegación)
El balcón es el corazón de la app. **Toda la navegación parte de aquí.**
No hay bottom nav ni menú global — el balcón es el punto de entrada a todo.

- Ilustración del balcón con N macetas (N = `profile.potCount`)
- Macetas vacías muestran un indicador sutil para añadir planta
- Macetas con planta muestran el sprite de la planta + nombre
- Indicador visual si hay tareas pendientes esta semana (pequeña animación)
- Click en maceta con planta → `/plant/:userPlantId`
- Click en maceta vacía → `/catalog`
- Acceso a perfil/ajustes: icono discreto en esquina (no compite con el balcón)

### `/catalog` — Catálogo de plantas
- Solo muestra plantas viables para el perfil del usuario (balcón + temporada actual)
- Cards pixel art por planta con dificultad e icono de agua/sol
- Click en planta → `/catalog/:plantId` (ficha completa)

### `/catalog/:plantId` — Ficha de planta
- Ilustración pixel art de la planta
- Estadísticas visuales estilo videojuego (barras, iconos):
  - Necesidad de agua (1–5 gotas)
  - Horas de sol (icono de sol + número)
  - Tipo de clima (icono)
  - Sustrato recomendado
  - Tamaño mínimo de maceta
  - Temporada / todo el año
  - Dificultad
- Botón "Plantar en mi balcón" → asignar a maceta vacía + elegir fecha de siembra

### `/plant/:userPlantId` — Detalle de planta
- Header con nombre, emoji, semana actual ("Semana 3 desde tu siembra")
- Mini ficha de stats (compacta)
- Resumen de la guía de esta semana
- Lista de tareas con checkbox (se guardan en `gq_tasks`)
- Amenazas a vigilar esta semana (colapsable)
- Botón "Ver guía completa"

### `/guide/:plantId/week/:n` — Guía completa
- Guía detallada de la semana
- Instrucciones de siembra (si aplica)
- Todas las tareas, herramientas, materiales y consejos
- Sección de amenazas y enfermedades con descripción + prevención + tratamiento
- Scroll vertical tipo "carta" o "pergamino" pixel art

---

## Voz, Tono y Copy

El copy es parte del diseño. Cada palabra refuerza la sensación de calma, de tiempo propio,
de que el jardín es un refugio — no una obligación.

### Principios de voz

| Principio | Qué significa |
|-----------|--------------|
| **Calma** | Nunca urgencia. Nunca alertas. Nunca "¡debes!" |
| **Poco a poco** | Las plantas no tienen prisa. Tú tampoco. |
| **Cercano** | Tuteamos siempre. Hablamos como una amiga que sabe de plantas. |
| **Optimista sin ser falso** | Si una planta no va bien, lo decimos con suavidad, no con pánico. |
| **Concreto y suave** | Instrucciones claras, pero en tono de invitación, no de manual técnico. |

---

### Lo que NO hacemos

- ❌ Alertas, exclamaciones de urgencia: *"¡Riega YA tu planta!"*
- ❌ Jerga técnica sin contexto: *"Aplica quelato de hierro EDTA"*
- ❌ Culpabilizar: *"Llevas 3 días sin revisar tus plantas"*
- ❌ Frío y clínico: *"Tarea completada. 3 tareas pendientes."*
- ❌ Infantilizar: *"¡¡Genial!! ¡¡Eres la mejor jardinera del mundo!!"*

---

### Lo que SÍ hacemos

- ✅ Invitaciones gentiles: *"Cuando tengas un momento, tus tomates agradecerían un buen riego"*
- ✅ Celebraciones pequeñas y sinceras: *"Otra semana cuidando tu balcón. Se nota."*
- ✅ Humanizar las plantas: *"Tus tomatitos están empezando a despertar"*
- ✅ Acompañar los errores: *"Algo se ha enredado por aquí. Volvamos a intentarlo."*
- ✅ Contextualizar los consejos: *"El verano es intenso para ellos — un poco más de agua estos días"*

---

### Vocabulario del universo Garden Quest

Usamos un vocabulario consistente que construye el mundo de la app:

| Concepto | Cómo lo llamamos |
|----------|-----------------|
| El usuario | "tú", "[nombre]" |
| Las plantas | "tus plantas", "tus pequeñas", "ellas" |
| Las tareas | "cuidados de esta semana", "lo que toca esta semana" |
| Completar tarea | "hecho", "listo", "ya está" |
| Semana de crecimiento | "lleváis X semanas juntos", "semana X de su viaje" |
| Error / problema | "algo se ha enredado", "un pequeño tropiezo" |
| Carga / loading | "un momento...", "preparando tu jardín..." |
| Vacío (sin plantas) | "tu balcón te espera", "aún hay espacio para crecer" |

---

### Copy por pantalla — ejemplos

#### Onboarding

```
Paso 1 — Bienvenida
  Título: "Bienvenida a Garden Quest"
  Subtítulo: "Tu pequeño rincón verde empieza aquí. Vamos poco a poco."
  CTA: "Empezar"

Paso 2 — Hemisferio
  Título: "¿Dónde vives?"
  Subtítulo: "Las estaciones nos ayudarán a cuidar tus plantas en el momento justo."

Paso 3 — País / zona climática
  Título: "¿En qué clima creces tú?"
  Subtítulo: "Cada lugar tiene su ritmo. Cuéntame el tuyo."
  Placeholder input: "Busca tu país o zona..."

Paso 4 — Tipo de balcón
  Título: "Cuéntame sobre tu balcón"
  Subtítulo: "El sol que recibe define qué plantas pueden florecer ahí."
  Opción sol pleno: "Le da el sol de lleno — ¡qué suerte!"
  Opción semisombra: "Sol a ratos. Muchas plantas lo prefieren así."
  Opción sombra: "Poca luz directa. Hay más opciones de las que crees."

Paso 5 — Número de macetas
  Título: "¿Cuántas macetas tienes?"
  Subtítulo: "No hace falta tener muchas. Con una sola ya es un jardín."

Paso 6 — Experiencia
  Título: "¿Cómo de verde tienes el pulgar?"
  Subtítulo: "No hay respuesta mala. Solo queremos adaptar los consejos a ti."
  Opción principiante: "Es mi primera vez — necesito que me lo expliques todo"
  Opción intermedio:   "Algo he hecho — sé lo básico pero aprendo cada año"
  Opción experta:      "Tengo el pulgar verde — dame los detalles técnicos"

Paso 7 — Primera planta
  Título: "¿Lista para tu primera planta?"
  Opción A: "Voy a plantar pronto — empezamos desde el principio"
  Opción B: "Ya tengo una plantada — la ponemos en su semana"

Paso 8 — Confirmación
  Título: "Tu jardín está listo, [nombre]"
  Subtítulo: "Todo a su tiempo. Tus plantas te lo agradecerán."
  CTA: "Ver mi balcón"
```

#### Balcón principal

```
Saludo mañana (6–12h):   "Buenos días, [nombre]. ¿Cómo están tus pequeñas hoy?"
Saludo tarde (12–20h):   "Buenas tardes. Un buen momento para asomarse al balcón."
Saludo noche (20–6h):    "Buenas noches. Tus plantas descansan. Tú también puedes."

Maceta vacía (hover):    "Aquí podría crecer algo bonito"
Sin plantas aún:         "Tu balcón te espera. Añade tu primera planta cuando quieras."
Tareas pendientes:       "Esta semana hay algunas cosas que agradecerían tus plantas"
Todo al día:             "Todo en orden por aquí. Buen trabajo."
```

#### Guías semanales

```
Semana 1:  "El principio de todo. Hoy plantamos una semilla — y también un hábito."
Semana 5:  "Hora del gran cambio. Tu planta ya está lista para su maceta definitiva."
Semana 10: "Están floreciendo. Literalmente. Mira qué maravilla."
Semana 16: "Llegó el momento. Ya puedes cosechar tus primeros tomates cherry."
```

#### Estados vacíos y errores

```
Catálogo vacío (sin plantas para tu perfil/temporada):
  "En esta época no hay muchas opciones para tu balcón,
   pero el momento ideal llegará pronto. Mientras tanto, puedes
   preparar la tierra y las macetas."

Error genérico:
  "Algo se ha enredado por aquí. No es culpa tuya — a veces pasa.
   Recarga la página y seguimos."

Carga:
  "Preparando tu jardín..."
  "Un momento, que las plantas no tienen prisa..."
```

#### Task tracking

```
Al completar una tarea:   "Hecho ✓"  (sin exclamaciones)
Al completar la semana:   "Todos los cuidados de esta semana, listos. Bien hecho."
Tarea ya hecha:           "Ya lo hiciste. Descansa."
```

---

### Tono según el contexto

| Contexto | Tono |
|----------|------|
| Onboarding | Cálido, acogedor, pausado |
| Guías semanales | Instructivo pero amable, como una amiga que explica |
| Tareas del día | Suave, sin presión |
| Errores | Tranquilizador, nunca alarmante |
| Logros / hitos | Orgulloso pero contenido — no eufórico |
| Amenazas/enfermedades | Informativo y sereno — no catastrofista |

---

## Lógica de Temporadas

```
Hemisferio Norte:
  Primavera: marzo–mayo
  Verano: junio–agosto
  Otoño: septiembre–noviembre
  Invierno: diciembre–febrero

Hemisferio Sur: (invertido)
  Primavera: septiembre–noviembre
  Verano: diciembre–febrero
  Otoño: marzo–mayo
  Invierno: junio–agosto
```

La temporada actual se calcula al vuelo a partir de `profile.hemisphere` + fecha del sistema.

---

## Lógica de Semana de Crecimiento

```ts
// lib/logic/week.ts — usa date-fns
import { differenceInDays } from 'date-fns'

export function getCurrentWeek(plantedAt: string): number {
  const days = differenceInDays(new Date(), new Date(plantedAt))
  return Math.floor(days / 7) + 1
}
```

Permite fechas pasadas → si el usuario ya tenía la planta plantada, se calcula en qué semana
de su ciclo está y se muestra la guía correcta.

La guía que se muestra: `guides.find(g => g.plantId === id && g.weekNumber === currentWeek)`.

### Desbordamiento de ciclo (currentWeek > totalWeeks)

Si `currentWeek > plant.totalWeeks`, la planta ha completado su ciclo.
La app lo detecta automáticamente y lo gestiona con suavidad:

```
Estado → 'harvest-pending'

Mensaje en el balcón (sobre la maceta):
  "Parece que [nombre de la planta] ya habrá dado todo lo que tenía.
   ¿La cosechaste? Cuéntame."

Opciones:
  ✅ "Sí, la cosechamos" → status = 'harvested', maceta queda libre
  🔄 "Seguimos un poco más" → se muestra la última guía disponible (semana totalWeeks)
```

### Catálogo vacío por temporada (ej. invierno)

Si no hay plantas disponibles para el perfil + temporada actual, se muestra un estado vacío
sin opciones de plantación. El "Modo Planificación" (ver qué plantar en próximas temporadas)
queda reservado como **funcionalidad futura**.

---

## Workflow de Git

- Rama principal: `main` (auto-deploy a Vercel)
- Una rama por ciclo: `ciclo/0-setup`, `ciclo/1-onboarding`, etc.
- Merge a `main` al terminar cada ciclo + pasar todos los tests
- Commits en imperativo y en español: *"añade componente Button"*, *"corrige cálculo de semana"*

---

## Ciclos de Desarrollo

Cada ciclo sigue este orden: **Tests → Implementación → Revisión**

| Ciclo | Feature | Estado |
|-------|---------|--------|
| **0** | Setup del proyecto + Design System (paleta, fuentes, componentes base) | En curso |
| **1** | Onboarding completo (multi-paso, primera planta, localStorage) | Pendiente |
| **2** | Ficha de planta + Catálogo (filtrado por perfil) | Pendiente |
| **3** | Balcón visual (SVG/ilustración interactiva con N macetas) | Pendiente |
| **4** | Guías semanales — contenido tomate cherry (semanas 1–16) | Pendiente |
| **5** | Task tracking (checkboxes, persistencia, progreso visual) | Pendiente |
| **6** | Recomendaciones de temporada | Pendiente |

### Ciclo 0 — Desglose

El objetivo es tener el design system operativo y la estructura de carpetas creada.
No hay UI funcional al terminar — solo componentes base testeados y la paleta aplicada.

**Entregables:**
- `types/index.ts` — todos los tipos compartidos
- `lib/store/useGarden.ts` — store Zustand con persist
- `lib/logic/season.ts` + `lib/logic/week.ts` + `lib/logic/catalog-filter.ts`
- `tailwind.config.ts` — paleta pastel + fuentes configuradas
- Componentes UI base en `components/ui/`:
  - `Button` — variantes: primary, secondary, ghost. Con animación Framer Motion al click.
  - `Card` — contenedor pixel art con borde y sombra suave
  - `PixelProgressBar` — barra de progreso estilo pixel art (para onboarding y semanas)
  - `StatBar` — fila de iconos para mostrar estadísticas de planta (agua, sol…)
  - `Badge` — etiqueta pequeña (dificultad, temporada)
- Smoke test E2E: la app arranca y carga sin errores
- Smoke test unitario: `getCurrentWeek` y `getCurrentSeason` funcionan correctamente

---

## Contenido Inicial — Tomate Cherry

El tomate cherry es la planta piloto. Su ciclo completo dura ~16 semanas desde la siembra.
Las guías se adaptarán por temporada (no se siembra en invierno; hay variaciones en riego según calor).

### Fases del ciclo

| Semanas | Fase | Contenido clave |
|---------|------|----------------|
| 1–2 | Siembra y germinación | Instrucciones de siembra, sustrato, humedad, temperatura |
| 3–4 | Primeras hojas verdaderas | Aclareo, primera fertilización, vigilar hongos |
| 5–6 | Trasplante a maceta definitiva | Cómo trasplantar sin dañar raíces, tutor inicial |
| 7–9 | Crecimiento vegetativo | Riego regular, poda de chupones, tutoraje |
| 10–12 | Floración | Polinización manual, vigilar mosca blanca y pulgón |
| 13–14 | Cuajado del fruto | Reducir nitrógeno, aumentar potasio, vigilar botritis |
| 15–16 | Cosecha | Cómo identificar madurez, técnica de recolección |

### Amenazas a documentar
- Mosca blanca (*Bemisia tabaci*)
- Pulgón (*Aphis gossypii*)
- Oídio (*Leveillula taurica*)
- Botritis (*Botrytis cinerea*)
- Araña roja (*Tetranychus urticae*)
- Alternaria (*Alternaria solani*)

---

## Decisiones de arquitectura con futuro en mente

### Auth (previsto para el futuro)
La app arranca sin auth pero la estructura de datos está preparada para migrarlo:
- `UserProfile` en localStorage → fácil de mover a una tabla `users` en base de datos
- `UserPlant` y `TaskLog` ya tienen `userPlantId` como clave → se añade `userId` cuando llegue el momento
- El store de Zustand se diseñará con una capa de abstracción (`useGarden()`) que oculta
  si los datos vienen de localStorage o de una API — el switch no requiere reescribir la UI

Cuando se añada auth: Next.js + Supabase Auth es la ruta natural (PostgreSQL ya esperando).

### Diagnóstico por fotografía (previsto para el futuro)
Herramienta que analiza una foto de la planta para detectar enfermedades o carencias.
Implementación futura: integración con Claude API (vision) o modelo de clasificación de imágenes.
La sección de "Amenazas" en las guías sienta las bases del vocabulario y los datos necesarios.

---

## Lo que NO entra (por ahora)

- Auth / login / registro (previsto para fase futura)
- Backend / base de datos (cuando llegue auth)
- Panel de administración
- Notificaciones push o email
- Diagnóstico por fotografía (previsto para fase futura)
- Modo Planificación en invierno (previsto para fase futura)
- Modo offline / PWA
- Más de una planta en el catálogo (solo tomate cherry en MVP)
- Notas libres del usuario

---

## Decisiones cerradas — registro

| # | Pregunta | Decisión |
|---|----------|----------|
| 1 | Idioma | Español |
| 2 | Deploy | Vercel (auto desde `main`) |
| 3 | Navegación | Hub & spoke desde el balcón. Sin nav bar global. |
| 4 | currentWeek > totalWeeks | Estado `harvest-pending` con mensaje suave + opciones |
| 5 | Invierno sin plantas | Catálogo vacío. Modo Planificación = futura feature. |
| 6 | Contenido de guías | Se redactan juntas, ciclo a ciclo |
