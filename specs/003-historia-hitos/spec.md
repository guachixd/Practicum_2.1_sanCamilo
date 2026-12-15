# Feature Specification: Historia e hitos

**Feature Branch**: `feature/nuevo-diseno`

**Created**: 2026-12-14

**Status**: Implementada, pendiente de validación de la Fundación

**Input**: User description: "Una línea de tiempo que cuente la historia del Hogar con fechas y fuentes, y que avance con el desplazamiento."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Conocer la historia (Priority: P1)

Como visitante, quiero ver los hitos del Hogar en orden, para entender su trayectoria.

**Why this priority**: La trayectoria genera confianza.

**Independent Test**: Leer los hitos desde 2002 hasta 2026 y abrir sus fuentes.

**Acceptance Scenarios**:

1. **Given** que está en Historia, **When** lee un hito, **Then** ve fecha, título, explicación y fuente.
2. **Given** que elige una década, **When** pulsa el enlace, **Then** llega al primer hito de esa década.

---

### User Story 2 - Seguir el recorrido (Priority: P2)

Como visitante, quiero que la línea avance conmigo, para ubicarme en el relato.

**Why this priority**: Hace la lectura más clara, pero no es indispensable.

**Independent Test**: Avanzar y retroceder por la sección y observar la línea.

**Acceptance Scenarios**:

1. **Given** que avanza por la sección, **When** la línea llega a un hito, **Then** el marcador se activa.
2. **Given** que retrocede, **When** la línea deja atrás un hito, **Then** el marcador vuelve a su estado inicial.

---

### Edge Cases

- Si cambia el número o el alto de los hitos, la línea se vuelve a medir.
- Si se prefiere menos movimiento, la línea aparece completa.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Cada hito DEBE mostrar fecha, título, explicación y al menos una fuente.
- **FR-002**: Los hitos DEBEN estar en orden cronológico.
- **FR-003**: La sección DEBE ofrecer accesos por década.
- **FR-004**: La línea DEBE unir el centro del primer marcador con el del último y avanzar en ambos sentidos.
- **FR-005**: Los textos y las fuentes NO DEBEN ocultarse durante la animación.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100 % de los hitos tiene una fuente enlazada.
- **SC-002**: La línea se actualiza como máximo una vez por cuadro y solo mientras la sección es visible.

## Assumptions

- Los hitos actuales son 2002, 2013, 2014, 2017, 2022 y 2026.
- Un hito nuevo necesita una fuente o la confirmación de la Fundación.
