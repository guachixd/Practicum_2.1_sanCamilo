---
description: "Tareas de Historia e hitos"
---

# Tasks: Historia e hitos

**Input**: Design documents from `/specs/003-historia-hitos/`

**Prerequisites**: plan.md, spec.md

**Organization**: Tareas agrupadas por historia. Las marcadas están en el código y las abiertas siguen pendientes.

## Phase 1: User Story 1 - Conocer la historia (Priority: P1)

**Independent Test**: Leer los hitos desde 2002 hasta 2026 y abrir sus fuentes.

- [x] T001 [US1] Escribir los seis hitos con fecha y fuente en hogar-san-camilo/index.html (FR-001, FR-002, SC-001)
- [x] T002 [US1] Agregar los accesos por década en hogar-san-camilo/index.html (FR-003)
- [x] T003 [US1] Dar formato a fechas, marcadores y línea en hogar-san-camilo/estilos.css (FR-004)
- [ ] T004 [US1] Confirmar los hitos con la Fundación y abrir cada fuente en hogar-san-camilo/index.html (SC-001)

## Phase 2: User Story 2 - Seguir el recorrido (Priority: P2)

**Independent Test**: Avanzar y retroceder por la sección y observar la línea.

- [x] T005 [US2] Medir los marcadores y dibujar el avance en hogar-san-camilo/movimiento.js (FR-004, SC-002)
- [x] T006 [US2] Comprobar avance, retroceso y lectura sin animación en hogar-san-camilo/movimiento.js (FR-005)

## Dependencies & Execution Order

- Depende de la base visual de `specs/002-landing-hogar/`.
- Las historias se pueden probar por separado.
- Las tareas abiertas se completan antes de publicar.
