---
description: "Tareas de Portada, navegación y base accesible"
---

# Tasks: Portada, navegación y base accesible

**Input**: Design documents from `/specs/002-landing-hogar/`

**Prerequisites**: plan.md, spec.md

**Organization**: Tareas agrupadas por historia. Las marcadas están en el código y las abiertas siguen pendientes.

## Phase 1: User Story 1 - Entender el Hogar al llegar (Priority: P1)

**Independent Test**: Abrir la página y leer a quién acoge el Hogar sin desplazarse.

- [x] T001 [US1] Definir colores, tipografía, espacios y rejillas en hogar-san-camilo/estilos.css
- [x] T002 [US1] Crear la portada con sus acciones y la imagen para celular en hogar-san-camilo/index.html (FR-001)
- [x] T003 [US1] Animar el título, la foto y el hilo dorado en hogar-san-camilo/estilos.css (FR-001)

## Phase 2: User Story 2 - Moverse por la página (Priority: P2)

**Independent Test**: Abrir cada enlace del menú desde un celular y una computadora.

- [x] T004 [US2] Crear la cabecera, el menú y el enlace de salto en hogar-san-camilo/index.html (FR-002, FR-004)
- [x] T005 [US2] Controlar la apertura, el cierre y el foco del menú en hogar-san-camilo/movimiento.js (FR-003)

## Phase 3: User Story 3 - Usar la página sin barreras (Priority: P3)

**Independent Test**: Recorrer la página a 320 px, con teclado, con movimiento reducido y sin JavaScript.

- [x] T006 [US3] Adaptar la composición a pantallas pequeñas y ventanas bajas en hogar-san-camilo/estilos.css (FR-006)
- [x] T007 [US3] Detener las animaciones con movimiento reducido en hogar-san-camilo/movimiento.js (FR-005)
- [x] T008 [US3] Comprobar anchos, enlaces, errores y recursos externos en hogar-san-camilo/index.html (FR-007, SC-001, SC-002)
- [x] T009 [US3] Medir el contraste de los textos visibles en hogar-san-camilo/estilos.css (SC-003)
- [x] T011 [US3] Abrir los enlaces externos en una pestaña nueva en hogar-san-camilo/index.html (FR-007)
- [x] T012 [US3] Revisar los enlaces externos: quitar la crónica del IVE (error 500) y el video de YouTube (no disponible), y cambiar el PDF de la UTPL por su ficha del repositorio en hogar-san-camilo/index.html (FR-007)
- [ ] T010 [US3] Recorrer la página completa con un lector de pantalla en hogar-san-camilo/index.html (FR-006)

## Dependencies & Execution Order

- Esta es la base de las demás partes de la landing.
- Las historias se pueden probar por separado.
- Las tareas abiertas se completan antes de publicar.
