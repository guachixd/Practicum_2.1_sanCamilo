---
description: "Tareas de Fotos oficiales del Hogar"
---

# Tasks: Fotos oficiales del Hogar

**Input**: Design documents from `/specs/008-fotos-oficiales/`

**Prerequisites**: plan.md, spec.md

**Organization**: Tareas agrupadas por historia. Las marcadas ya están hechas.

## Phase 1: Preparación y autorización (bloquea todo)

- [x] T001 Preseleccionar fotos sin menores ni residentes como protagonistas (FR-004)
- [x] T002 Pixelar rostros en segundo plano y recortar cuando haga falta (FR-005)
- [x] T003 Exportar a WebP en dos tamaños y sin metadatos en hogar-san-camilo/imagenes/oficiales/ (FR-007, SC-004)
- [ ] T004 Pedir a la Fundación autorización escrita de todas las fotos oficiales y guardarla fuera del repositorio; confirmar el autor de la foto de la fachada (FR-008, SC-002)

## Phase 2: User Story 1 - Ver el trabajo real del Hogar (Priority: P1)

**Independent Test**: Recorrer portada, labor, día a día y galería y comprobar pie y texto alternativo.

- [x] T005 [US1] Cambiar la imagen de la portada por voluntarias-evento con su versión móvil en hogar-san-camilo/index.html (FR-001)
- [x] T006 [US1] Cambiar las tarjetas de Alimentación y Acompañamiento emocional en hogar-san-camilo/index.html (FR-002)
- [x] T007 [US1] Cambiar las tres fotos del día a día en hogar-san-camilo/index.html (FR-002)
- [x] T008 [US1] Reemplazar las seis fotos de la galería con pie "Foto oficial del Hogar" en hogar-san-camilo/index.html (FR-003, SC-003)
- [x] T009 [US1] Escribir textos alternativos que describan la actividad sin nombres en hogar-san-camilo/index.html (FR-006, SC-003)

## Phase 3: User Story 2 - Proteger a menores y residentes (Priority: P1)

**Independent Test**: Revisar cada foto publicada y confirmar que no hay rostros reconocibles.

- [ ] T010 [US2] Revisión humana de cada foto a tamaño completo por dos integrantes del equipo (SC-001)
- [ ] T011 [US2] Verificar con exiftool que ninguna foto tiene metadatos (FR-007)
- [x] T012 [US2] Marcar como T008 completada en specs/004-labor-y-casa/tasks.md
- [x] T013 [US1] Usar recortes sin personas para Atención médica, Desarrollo personal y Hogar permanente en hogar-san-camilo/index.html (FR-002)
- [x] T014 [US1] Poner la fachada del Hogar en Historia e hitos, mejorada con superresolución, en hogar-san-camilo/imagenes/oficiales/ (FR-002)

## Dependencies & Execution Order

- T004 bloquea la publicación: sin autorización no se hace merge.
- Depende de la base visual de `specs/002-landing-hogar/` y de la galería de `specs/004-labor-y-casa/`.
- Las historias se pueden probar por separado.
