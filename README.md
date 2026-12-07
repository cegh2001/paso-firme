# Paso Firme

Guía web didáctica e interactiva para acompañar el entrenamiento de fuerza segura en casa con mancuernas livianas, diseñada específicamente para adultos mayores con diabetes y neuropatía.

Sustituye los documentos estáticos y enlaces rotos en teléfono por una experiencia clara, de alto contraste, con diagramas biomecánicos integrados, temporizadores reales y control de seguridad previo a cada sesión.

## Qué incluye la aplicación

- **1.0 Seguridad y control glucémico**: lista de verificación previa (calzado deportivo, medias sin costuras, revisión de pies, silla apoyada en pared, agua y carbohidrato rápido) junto con un evaluador de lectura de glucosa (`mg/dL`) que alerta ante hipoglucemia (`< 70 mg/dL`) o valores elevados.
- **2.0 Calentamiento guiado (5 min)**: 4 movimientos sentados o con apoyo (hombros, manos/muñecas, movilidad de tobillos para circulación y marcha suave de 2 minutos) con cronómetro propio.
- **3.0 Bloque principal (6 ejercicios)**:
  1. Sentarse y levantarse de una silla (Sentadilla asistida, con progresión opcional con mancuerna).
  2. Press de hombros sentado con agarre neutro.
  3. Remo a un brazo con apoyo en silla o mesa.
  4. Flexiones en pared (Opción B accesible) o Press de pecho en el piso (Opción A).
  5. Curl de bíceps sentado con bajada lenta de 2 a 3 segundos.
  6. Elevación de talones con apoyo en silla o variante sentado con mancuernas en rodillas.
  - Cada ejercicio cuenta con un **diagrama SVG interactivo** (`Inicio` / `Esfuerzo`, pausa/reproducción respetando `prefers-reduced-motion`), guía visual de respiración fluida, ajuste de peso en pasos de `0.5 kg`, registro de series y temporizador automático de descanso (`60` / `75` / `90` segundos), además de enlace secundario a YouTube.
- **4.0 Vuelta a la calma e historial local**: estiramientos suaves sentado, revisión obligatoria de pies al terminar, progresión automática de `Semanas 1 y 2` (`2 × 10–12`) a `Semana 3 en adelante` (`3 × 10–12`), consejo de días de descanso y botón de **Texto grande** persistente en el navegador.

## Arquitectura (SOLID + TDD)

El código sigue límites estrictos de responsabilidad y tamaño (`<= 350` líneas por archivo, cero `any`, cero archivos barril `index.ts` ni `export *`):

- `src/modules/routine/`: catálogo clínico, evaluador de seguridad glucémica y políticas de progresión y descanso (`ProgressionPolicy`).
- `src/modules/session/`: máquina de estados (`sessionReducer`), motor de temporizadores (`timer-engine`), puertos (`ClockPort`, `SessionRepository`) y adaptadores (`InMemorySessionRepository`, `LocalStorageSessionRepository` validado con `zod`).
- `src/modules/visuals/`: 6 diagramas biomecánicos en SVG puro y el componente `ExerciseVisualPlayer`.
- `src/modules/ui/`: interfaz accesible basada en componentes de flujo narrativo (`Narrative Workflow`) y sistema de tokens OKLCH en `tokens.css`.
- `app/`: composición Next.js 16 (App Router) y hojas de estilo globales.

## Comandos locales

```bash
pnpm install
pnpm dev          # Servidor local de desarrollo
pnpm test:unit    # Pruebas unitarias y de integración (Vitest + Testing Library)
pnpm lint         # Verificación ESLint (max-lines, no-explicit-any, sin aserciones superficiales)
pnpm typecheck    # Verificación estricta de TypeScript
pnpm build        # Compilación de producción
```

## Aviso médico

Esta aplicación tiene fines exclusivamente educativos y de acompañamiento de hábitos. Antes de iniciar cualquier rutina de fuerza en presencia de diabetes o neuropatía, se debe contar con confirmación médica previa (especialmente para descartar hipertensión no controlada o retinopatía diabética).
