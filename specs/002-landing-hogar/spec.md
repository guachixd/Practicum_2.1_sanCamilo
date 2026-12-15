# Feature Specification: Portada, navegación y base accesible

**Feature Branch**: `feature/nuevo-diseno`

**Created**: 2026-12-14

**Status**: Implementada, pendiente de validación de la Fundación

**Input**: User description: "Una portada que explique de inmediato a quién acoge el Hogar y una navegación que funcione en cualquier pantalla."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Entender el Hogar al llegar (Priority: P1)

Como visitante, quiero leer en la portada a quién acoge el Hogar, para saber si la página me interesa.

**Why this priority**: La primera pantalla decide si la persona se queda.

**Independent Test**: Abrir la página y leer a quién acoge el Hogar sin desplazarse.

**Acceptance Scenarios**:

1. **Given** que abre la página, **When** carga la portada, **Then** lee el propósito y ve los botones Quiero ayudar y Conoce nuestra labor.
2. **Given** que la portada se anima, **When** intenta leer o pulsar un botón, **Then** el texto es legible y los enlaces responden desde el inicio.

---

### User Story 2 - Moverse por la página (Priority: P2)

Como visitante, quiero un menú claro, para llegar rápido a cada sección.

**Why this priority**: La página es larga y tiene varias secciones.

**Independent Test**: Abrir cada enlace del menú desde un celular y una computadora.

**Acceptance Scenarios**:

1. **Given** que está en un celular, **When** pulsa el botón del menú, **Then** se muestran los enlaces.
2. **Given** que el menú está abierto, **When** pulsa Escape, **Then** se cierra y el foco vuelve al botón.

---

### User Story 3 - Usar la página sin barreras (Priority: P3)

Como visitante con teclado, celular o sensibilidad al movimiento, quiero acceder a todo, para no quedar excluido.

**Why this priority**: Es coherente con la misión del Hogar.

**Independent Test**: Recorrer la página a 320 px, con teclado, con movimiento reducido y sin JavaScript.

**Acceptance Scenarios**:

1. **Given** que usa una pantalla de 320 px, **When** recorre la página, **Then** no hay desplazamiento horizontal.
2. **Given** que prefiere menos movimiento, **When** abre la página o cambia la preferencia, **Then** no hay animaciones y el contenido está completo.
3. **Given** que JavaScript no carga, **When** abre la página, **Then** la navegación y los textos siguen visibles.

---

### Edge Cases

- Si el título no cabe, se ajusta sin cortar palabras.
- Si la ventana es baja, la cabecera deja de estar fija para no tapar contenido.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: La portada DEBE mostrar el propósito, dos acciones y una imagen identificada como ilustrativa.
- **FR-002**: La navegación DEBE llegar a Quiénes somos, Historia, Labor, Impacto, Cómo ayudar, Contacto y Donar.
- **FR-003**: El menú DEBE indicar si está abierto y cerrarse con Escape.
- **FR-004**: La página DEBE ofrecer un enlace para saltar al contenido.
- **FR-005**: Las animaciones DEBEN respetar la preferencia de movimiento reducido, incluso si cambia con la página abierta.
- **FR-006**: La página DEBE funcionar desde 320 px y sin JavaScript.
- **FR-007**: La página NO DEBE cargar recursos de otros sitios.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Cero desbordes horizontales a 320, 390, 768 y 1440 px.
- **SC-002**: Cero enlaces internos rotos y cero errores al cargar.
- **SC-003**: Todos los textos alcanzan un contraste mínimo de 4,5 a 1, o 3 a 1 si son grandes.

## Assumptions

- Los colores y la tipografía de esta parte se usan en las demás.
