# Feature Specification: Quiénes somos, labor y casa

**Feature Branch**: `feature/nuevo-diseno`

**Created**: 2026-12-14

**Status**: Implementada, pendiente de validación de la Fundación

**Input**: User description: "Explicar quién dirige el Hogar, qué cuidados ofrece y cómo es la casa, con imágenes que respeten a las residentes."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Conocer la labor (Priority: P1)

Como visitante, quiero saber quién dirige el Hogar y qué cuidados ofrece, para entender su trabajo.

**Why this priority**: Es la respuesta principal que busca un posible donante.

**Independent Test**: Leer la misión y los seis ámbitos de atención.

**Acceptance Scenarios**:

1. **Given** que está en Quiénes somos, **When** lee la sección, **Then** sabe a quién acoge y qué congregación lo dirige.
2. **Given** que está en Nuestra labor, **When** recorre las tarjetas, **Then** encuentra seis ámbitos con una explicación breve.

---

### User Story 2 - Conocer la casa y el día a día (Priority: P2)

Como visitante, quiero imaginar la vida en el Hogar, para sentir cercanía sin invadir a las residentes.

**Why this priority**: Da contexto humano a la labor.

**Independent Test**: Leer la descripción de las tres plantas y ver la galería.

**Acceptance Scenarios**:

1. **Given** que está en La casa de Carigán, **When** lee la sección, **Then** conoce los espacios de cada planta.
2. **Given** que ve una imagen, **When** busca qué representa, **Then** la página aclara que es ilustrativa.

---

### Edge Cases

- Si una imagen no carga, su texto alternativo o el título conserva el sentido.
- Si una foto no representa a la población del Hogar, no se usa.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: La página DEBE indicar a quién acoge el Hogar y quién lo dirige.
- **FR-002**: La labor DEBE presentarse en seis ámbitos con imagen, título y explicación.
- **FR-003**: La casa DEBE describirse por planta y con su fuente.
- **FR-004**: Las imágenes ilustrativas DEBEN identificarse y NO DEBEN presentarse como fotos de residentes.
- **FR-005**: La galería DEBE mostrar cada imagen con un pie que la describa.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 100 % de las imágenes informativas tiene texto alternativo.
- **SC-002**: La Fundación autoriza el 100 % de las fotos oficiales antes de publicarlas.

## Assumptions

- Las fotografías actuales son ilustrativas.
- La descripción de terapias y medicación proviene de una presentación antigua del Hogar.
