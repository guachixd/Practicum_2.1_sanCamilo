---
description: "Tareas de Ubicación, contacto y pie de página"
---

# Tasks: Ubicación, contacto y pie de página

**Input**: Design documents from `/specs/007-ubicacion-contacto/`

**Prerequisites**: plan.md, spec.md

**Organization**: Tareas agrupadas por historia. Las marcadas están en el código y las abiertas siguen pendientes.

## Phase 1: User Story 1 - Contactar al Hogar (Priority: P1)

**Independent Test**: Abrir el teléfono, WhatsApp y correo desde un celular.

- [x] T001 [US1] Crear las fichas con enlaces directos y su origen en hogar-san-camilo/index.html (FR-001, FR-002)
- [x] T002 [US1] Dar altura suficiente a los enlaces de contacto en hogar-san-camilo/estilos.css (FR-006)
- [ ] T003 [US1] Confirmar contacto y horario con la Fundación en hogar-san-camilo/index.html (FR-002, SC-002)
- [ ] T004 [US1] Probar con 5 personas que encuentran el contacto en hogar-san-camilo/index.html (SC-001)

## Phase 2: User Story 2 - Ubicar el Hogar (Priority: P2)

**Independent Test**: Ampliar el mapa, recorrerlo y cerrarlo con teclado.

- [x] T005 [US2] Crear el mapa ampliable con atribución en hogar-san-camilo/index.html (FR-003)
- [x] T006 [US2] Centrar el mapa al ampliarlo en hogar-san-camilo/movimiento.js (FR-003)
- [x] T007 [US2] Crear el pie y el boletín deshabilitado en hogar-san-camilo/index.html (FR-004, FR-005)

## Dependencies & Execution Order

- Depende de la base visual de `specs/002-landing-hogar/`.
- Las historias se pueden probar por separado.
- Las tareas abiertas se completan antes de publicar.
