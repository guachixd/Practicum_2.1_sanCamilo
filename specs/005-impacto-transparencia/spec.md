# Feature Specification: Impacto, transparencia y aliados

**Feature Branch**: `feature/nuevo-diseno`

**Created**: 2026-12-14

**Status**: Implementada, pendiente de validación de la Fundación

**Input**: User description: "Mostrar cifras y apoyos del Hogar con su fuente, y decir con claridad qué información falta."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Comprobar los datos (Priority: P1)

Como posible donante, quiero ver cifras con su fuente, para confiar en lo que leo.

**Why this priority**: Una cifra sin fuente resta credibilidad.

**Independent Test**: Abrir el enlace de cada indicador.

**Acceptance Scenarios**:

1. **Given** que ve un indicador, **When** busca su origen, **Then** encuentra un enlace a la fuente o al hito.
2. **Given** que lee Transparencia, **When** busca los informes de donaciones, **Then** la página indica que aún no están disponibles.

---

### User Story 2 - Reconocer a los aliados (Priority: P2)

Como institución, quiero ver quién apoya al Hogar y cómo, para evaluar una colaboración.

**Why this priority**: Refuerza la confianza, pero depende de la información anterior.

**Independent Test**: Leer el aporte de cada aliado.

**Acceptance Scenarios**:

1. **Given** que está en Aliados, **When** mira un aliado, **Then** lee el nombre, el tipo de colaboración y la fuente.
2. **Given** que una colaboración no está comprobada, **When** lee su descripción, **Then** aparece como por confirmar.

---

### Edge Cases

- Si una cifra cambia, se actualiza junto con su fecha y su fuente.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: Cada indicador DEBE mostrar cifra, significado y fuente.
- **FR-002**: Transparencia DEBE explicar quién dirige, el costo previsto de la casa, los apoyos y el sostenimiento.
- **FR-003**: La página DEBE declarar qué información falta publicar.
- **FR-004**: Cada aliado DEBE mostrar nombre, tipo de colaboración y fuente. NO se usan logotipos sin autorización de la institución, y no se listan aliados sin colaboración confirmada.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100 % de los indicadores tiene una fuente enlazada.
- **SC-002**: La Fundación confirma el 100 % de los aliados antes de publicar.

## Assumptions

- Las cifras provienen de publicaciones de terceros.
- No hay datos de voluntarios activos ni del total histórico de residentes.
