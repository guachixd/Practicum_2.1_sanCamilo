# Feature Specification: Galería ampliable con descripción

**Feature Branch**: `feature/008-fotos-oficiales`

**Created**: 2026-12-21

**Status**: Implementada en local, pendiente de validación del equipo

**Input**: User description: "Cuando se presione una imagen, que se vea en grande y diga más o menos qué se hizo."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Ver una foto en grande con su historia (Priority: P1)

Como visitante, quiero tocar una foto y verla en grande con una breve descripción, para entender qué actividad muestra.

**Why this priority**: Conecta las fotos con el trabajo del Hogar y motiva a donar.

**Independent Test**: Tocar una foto de la galería y leer el título y la descripción.

**Acceptance Scenarios**:

1. **Given** que está en la galería o en el día a día, **When** toca una foto, **Then** se abre en grande con título y descripción.
2. **Given** que el visor está abierto, **When** pulsa Cerrar, Escape o toca fuera de la foto, **Then** se cierra y el foco vuelve a la foto.

---

### User Story 2 - Recorrer las fotos (Priority: P2)

Como visitante, quiero pasar a la foto siguiente o anterior sin cerrar el visor.

**Why this priority**: Hace más cómodo ver toda la galería.

**Independent Test**: Abrir una foto y recorrer la sección con botones, flechas del teclado o deslizando en el celular.

**Acceptance Scenarios**:

1. **Given** que el visor está abierto, **When** pulsa Siguiente o la flecha derecha, **Then** ve la siguiente foto de la misma sección.
2. **Given** que está en la última foto, **When** pulsa Siguiente, **Then** vuelve a la primera.
3. **Given** que usa un celular, **When** desliza a un lado, **Then** cambia de foto.

---

### Edge Cases

- Sin JavaScript, las fotos se ven igual con su pie y no son botones.
- Con movimiento reducido, el visor se abre sin animación.
- Si la descripción no está confirmada, se describe solo lo que se ve en la foto.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Cada foto del día a día y de la galería DEBE poder abrirse en grande.
- **FR-002**: El visor DEBE mostrar la foto, un título, una descripción y la posición ("2 de 6").
- **FR-003**: El visor DEBE cerrarse con un botón, con Escape y tocando fuera de la foto, y devolver el foco a la foto de origen.
- **FR-004**: El visor DEBE permitir pasar de foto con botones, flechas del teclado y gesto de deslizar.
- **FR-005**: Las descripciones NO DEBEN inventar fechas, cifras ni nombres; describen lo que se ve hasta que la Fundación confirme los detalles.
- **FR-006**: El visor NO DEBE usar librerías externas.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100 % de las fotos del día a día y de la galería se abre con mouse, teclado y toque.
- **SC-002**: El visor funciona desde 320 px de ancho.
- **SC-003**: La Fundación revisa el 100 % de las descripciones antes de publicar.

## Assumptions

- Las descripciones iniciales salen de lo que se ve en cada foto; los detalles de cada evento se piden a las hermanas.
