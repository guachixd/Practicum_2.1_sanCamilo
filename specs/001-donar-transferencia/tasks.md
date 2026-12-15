---
description: "Tareas para donar por transferencia con comprobante"
---

# Tasks: Donar por transferencia con comprobante

**Input**: Design documents from `/specs/001-donar-transferencia/`

**Prerequisites**: plan.md, spec.md, research.md, data-model.md, contracts/

**Tests**: Incluidas, porque la constitución pide pruebas en las reglas de negocio y en los flujos.

## Phase 1: Setup (Shared Infrastructure)

- [ ] T001 Obtener la aprobación del stack y registrar la decisión en specs/001-donar-transferencia/plan.md
- [ ] T002 Crear la aplicación con React, Vite y TypeScript en plataforma/package.json
- [ ] T003 [P] Configurar Tailwind con los colores de la landing en plataforma/src/estilos.css
- [ ] T004 [P] Configurar ESLint, Prettier, Vitest y Playwright en plataforma/
- [ ] T005 [P] Crear plataforma/.env.example sin claves reales y excluir los archivos .env en .gitignore
- [ ] T006 [P] Ejecutar revisión de código y pruebas en .github/workflows/pruebas.yml

---

## Phase 2: Foundational (Blocking Prerequisites)

- [ ] T007 Crear las tablas y restricciones de data-model.md en supabase/migrations/001_tablas.sql
- [ ] T008 Crear los permisos por fila y el almacenamiento privado en supabase/migrations/002_permisos.sql (FR-008)
- [ ] T009 Crear la función obtener_cuenta en supabase/migrations/003_cuenta.sql (FR-002)
- [ ] T010 [P] Crear el cliente de Supabase en plataforma/src/servicios/supabase.ts
- [ ] T011 Probar que el público no lee tablas ni archivos en supabase/tests/permisos.test.ts (SC-004)

**Checkpoint**: Los datos están protegidos antes de construir pantallas.

---

## Phase 3: User Story 1 - Registrar una donación (Priority: P1) 🎯 MVP

**Goal**: El donante registra su transferencia y obtiene un código.

**Independent Test**: Escenarios 1 a 4 de quickstart.md.

### Tests for User Story 1

- [ ] T012 [P] [US1] Probar montos, fechas y campos en plataforma/tests/unitarias/donacion.test.ts (FR-001, FR-004)
- [ ] T013 [P] [US1] Probar las respuestas de registrar-donacion en supabase/functions/registrar-donacion/index.test.ts
- [ ] T014 [P] [US1] Probar el flujo en celular y con teclado en plataforma/tests/flujos/donar.spec.ts

### Implementation for User Story 1

- [ ] T015 [P] [US1] Definir las reglas del formulario en plataforma/src/esquemas/donacion.ts (FR-001, FR-004, FR-005)
- [ ] T016 [US1] Validar campos, verificación y contenido del archivo en supabase/functions/registrar-donacion/validar.ts (FR-003, FR-012)
- [ ] T017 [US1] Guardar archivo y donación sin duplicar envíos en supabase/functions/registrar-donacion/index.ts (FR-006, FR-007)
- [ ] T018 [P] [US1] Mostrar y copiar los datos de la cuenta en plataforma/src/componentes/DatosCuenta.tsx (FR-002)
- [ ] T019 [US1] Crear el formulario con errores claros y reintento en plataforma/src/paginas/Donar.tsx (FR-005, FR-013)
- [ ] T020 [US1] Mostrar el código final en plataforma/src/componentes/Confirmacion.tsx (FR-006)
- [ ] T021 [US1] Enlazar el botón de transferencia con el formulario en hogar-san-camilo/index.html

**Checkpoint**: Se puede registrar una donación de prueba de principio a fin.

---

## Phase 4: User Story 2 - Validar el comprobante (Priority: P2)

**Goal**: Un encargado aprueba o rechaza cada donación.

**Independent Test**: Escenarios 5 a 9 de quickstart.md.

### Tests for User Story 2

- [ ] T022 [P] [US2] Probar decisiones, motivos y conflictos en supabase/tests/validar_donacion.test.ts (FR-009)
- [ ] T023 [P] [US2] Probar ingreso, aprobación y rechazo en plataforma/tests/flujos/panel.spec.ts

### Implementation for User Story 2

- [ ] T024 [US2] Crear validar_donacion en supabase/migrations/004_validar.sql (FR-008, FR-009)
- [ ] T025 [P] [US2] Crear el ingreso de encargados en plataforma/src/paginas/Ingreso.tsx (FR-008)
- [ ] T026 [US2] Listar donaciones por estado y marcar posibles duplicados en plataforma/src/paginas/Panel.tsx (FR-010)
- [ ] T027 [US2] Abrir el comprobante y registrar la decisión en plataforma/src/componentes/Revision.tsx (FR-009)

**Checkpoint**: Las historias 1 y 2 funcionan juntas.

---

## Phase 5: User Story 3 - Recibir avisos (Priority: P3)

**Goal**: El donante y la Fundación reciben correos.

**Independent Test**: Registrar y decidir una donación de prueba, y recibir los avisos.

- [ ] T028 [US3] Elegir un remitente gratuito y verificado, y anotarlo en specs/001-donar-transferencia/research.md
- [ ] T029 [P] [US3] Probar que un fallo de correo no afecta la donación en supabase/functions/enviar-aviso/index.test.ts (FR-011)
- [ ] T030 [US3] Crear los tres avisos en supabase/functions/enviar-aviso/index.ts (FR-011)
- [ ] T031 [US3] Enviar el aviso al registrar y al decidir desde supabase/functions/registrar-donacion/index.ts y plataforma/src/componentes/Revision.tsx (FR-011)

**Checkpoint**: Todas las historias funcionan por separado.

---

## Phase 6: Polish & Cross-Cutting Concerns

- [ ] T032 Reemplazar los supuestos de research.md con las respuestas de la Fundación y actualizar spec.md
- [ ] T033 [P] Redactar el aviso de uso y conservación de datos en plataforma/src/paginas/Privacidad.tsx (FR-005)
- [ ] T034 [P] Escribir la guía del encargado, con exportación mensual y reactivación, en docs/guia-encargado.md
- [ ] T035 Completar los escenarios de quickstart.md con 5 personas y anotar los resultados (SC-001, SC-002, SC-005)
- [ ] T036 Comprobar que cada donación de prueba tiene código, estado y comprobante en supabase/tests/permisos.test.ts (SC-003)
- [ ] T037 Publicar en Cloudflare Pages y cargar la cuenta solo con confirmación escrita de la Fundación

---

## Dependencies & Execution Order

- La fase 1 va primero y T001 la bloquea. La fase 2 bloquea todas las historias.
- La historia 2 puede probarse con donaciones cargadas a mano.
- La historia 3 depende de T028. Si no hay remitente gratuito, se pospone sin afectar el MVP.
- T032 va antes de T037. No se reciben donaciones reales con supuestos.
- Las tareas con [P] usan archivos distintos y pueden repartirse.

## Implementation Strategy

1. Completar las fases 1 y 2.
2. Terminar la historia 1, probarla y mostrarla a la docente.
3. Agregar la historia 2. Desde aquí el proceso es útil para la Fundación.
4. Agregar los avisos si el remitente está resuelto.
