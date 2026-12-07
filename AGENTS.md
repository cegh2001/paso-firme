# Paso Firme — Guardarraíles de Arquitectura, SOLID y TDD

Restricciones verificables para cualquier agente o colaborador que trabaje en este repositorio.

## Invariantes del Repo

- **Stack:** Next.js 16 (App Router), React 19, TypeScript estricto, Tailwind v4.
- **Arquitectura SOLID:**
  - `app/` contiene exclusivamente rutas y composición de página.
  - `src/modules/routine/` encapsula el catálogo clínico, reglas de seguridad glucémica y políticas de progresión/descanso (dominio puro sin dependencias de React ni navegador).
  - `src/modules/session/` encapsula la máquina de estados de la sesión guiada, temporizadores y puertos/adaptadores de almacenamiento e reloj (`ClockPort`, `SessionRepository`).
  - `src/modules/visuals/` encapsula las ilustraciones biomecánicas SVG y el reproductor interactivo de fases.
  - `src/modules/ui/` encapsula los componentes de interfaz y accesibilidad.
- **Imports y Barriles:** Imports absolutos con `@/`. Prohibidos archivos `index.ts` y re-exportaciones comodín (`export * from ...`). Cruzar fronteras de módulos únicamente vía exportaciones nombradas explícitas.
- **Límite de Tamaño:** Límite estricto de **350 líneas de código por archivo** (forzado por ESLint `max-lines`). Modularizar antes de superar 280 líneas.
- **Tipado Estricto:** Prohibido `any` (`@typescript-eslint/no-explicit-any: "error"`).
- **UI:** Iconos exclusivamente de `lucide-react` (y diagramas SVG propios en `src/modules/visuals/`). Sin emojis en la interfaz. Copy en español neutro y claro, pensado para adultos mayores.

## Testing & TDD Adversario

- **Flujo Red → Green → Refactor:** Escribir pruebas unitarias primero, confirmar que fallan antes de implementar, escribir la implementación mínima limpia y verificar verde.
- **Runner:** `pnpm test:unit [ruta]`.
- **Pruebas Adversarias:** Prohibido mockear la unidad bajo prueba o sus cálculos internos (inyectar únicamente puertos externos como `ClockPort` o `SessionRepository`). Prohibidas aserciones superficiales (`toBeDefined()`, `toBeTruthy()`); asertar payloads exactos, transiciones de estado o texto accesible.

## Comandos Operativos

- `pnpm dev` — Servidor de desarrollo
- `pnpm lint` — Validación determinista de ESLint
- `pnpm typecheck` — Validación estricta de TypeScript (`tsc --noEmit`)
- `pnpm test:unit [ruta]` — Pruebas unitarias con Vitest
- `pnpm build` — Compilación de producción
