# Feature Specification: Formas de ayudar y preguntas frecuentes

**Feature Branch**: `feature/nuevo-diseno`

**Created**: 2026-12-14

**Status**: Implementada, pendiente de validación de la Fundación

**Input**: User description: "Orientar a quien quiere donar, ser voluntario o proponer una alianza mientras los pagos en línea no existen."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Elegir cómo ayudar (Priority: P1)

Como persona interesada, quiero conocer las opciones, para elegir la que puedo ofrecer.

**Why this priority**: Convierte el interés en una acción.

**Independent Test**: Llegar desde la portada a una opción y a un contacto.

**Acceptance Scenarios**:

1. **Given** que está en Cómo ayudar, **When** elige voluntariado o alianzas, **Then** llega a los datos de contacto.
2. **Given** que quiere donar en especie, **When** lee la sección, **Then** conoce qué se ha pedido y que debe consultar antes.

---

### User Story 2 - Intentar una donación (Priority: P2)

Como donante, quiero elegir un monto y una forma de pago, para saber qué está disponible.

**Why this priority**: Prepara el camino para donar en línea.

**Independent Test**: Probar los montos y los dos botones.

**Acceptance Scenarios**:

1. **Given** que elige Otro monto, **When** lo marca, **Then** aparece un campo para escribirlo.
2. **Given** que elige Transferencia, **When** se abre el aviso, **Then** sabe que debe coordinar con el Hogar y no ve una cuenta sin confirmar.
3. **Given** que elige Tarjeta, **When** se abre el aviso, **Then** sabe que aún no está disponible.

---

### User Story 3 - Resolver dudas (Priority: P3)

Como visitante, quiero respuestas cortas, para no tener que escribir por todo.

**Why this priority**: Ahorra tiempo a la Fundación.

**Independent Test**: Abrir las cinco preguntas con ratón y teclado.

**Acceptance Scenarios**:

1. **Given** que está en Preguntas frecuentes, **When** abre una con el teclado, **Then** lee la respuesta.

---

### Edge Cases

- Si un aviso está abierto y se pulsa Escape, se cierra y el foco vuelve al botón.
- Si se elige un monto fijo, el campo de otro monto se oculta.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: La página DEBE ofrecer donación, voluntariado, alianzas y ayuda en especie.
- **FR-002**: El donante DEBE poder elegir 10, 25, 50, 100 dólares u otro monto.
- **FR-003**: Los avisos DEBEN explicar qué opción está disponible.
- **FR-004**: La página NO DEBE cobrar, guardar datos ni mostrar una cuenta sin confirmar.
- **FR-005**: Las preguntas DEBEN abrirse con ratón y teclado, también sin JavaScript.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Al menos 4 de 5 personas de prueba entienden que todavía no se puede pagar en línea.
- **SC-002**: El 100 % de los avisos se cierra con teclado y devuelve el foco.

## Assumptions

- El registro de donaciones se desarrolla en `specs/001-donar-transferencia/`.
- Las necesidades en especie se consultan antes de entregar, porque pueden cambiar.
