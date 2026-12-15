# Feature Specification: Ubicación, contacto y pie de página

**Feature Branch**: `feature/nuevo-diseno`

**Created**: 2026-12-14

**Status**: Implementada, pendiente de validación de la Fundación

**Input**: User description: "Dar los datos de contacto del Hogar, un mapa y un cierre con enlaces útiles."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Contactar al Hogar (Priority: P1)

Como persona interesada, quiero llamar, escribir o enviar un correo, para coordinar mi ayuda.

**Why this priority**: Hoy es la única vía para concretar una ayuda.

**Independent Test**: Abrir el teléfono, WhatsApp y correo desde un celular.

**Acceptance Scenarios**:

1. **Given** que está en Contacto, **When** pulsa el teléfono, WhatsApp o correo, **Then** se abre la aplicación correspondiente.
2. **Given** que busca el horario, **When** lee la ficha, **Then** sabe que está por confirmar y que debe escribir antes.

---

### User Story 2 - Ubicar el Hogar (Priority: P2)

Como visitante, quiero ver la zona y buscar la dirección, para planificar una visita coordinada.

**Why this priority**: Complementa el contacto.

**Independent Test**: Ampliar el mapa, recorrerlo y cerrarlo con teclado.

**Acceptance Scenarios**:

1. **Given** que pulsa el mapa, **When** se amplía, **Then** puede recorrerlo y cerrarlo con Escape.
2. **Given** que necesita indicaciones, **When** pulsa Buscar en Google Maps, **Then** se abre la búsqueda del Hogar.

---

### Edge Cases

- Si el mapa no carga, la dirección escrita sigue visible.
- Si un dato no está confirmado, se indica como pendiente.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: La página DEBE mostrar dirección, teléfono, WhatsApp, correo y el origen de esos datos.
- **FR-002**: El horario DEBE figurar como pendiente hasta que la Fundación lo confirme.
- **FR-003**: El mapa DEBE ampliarse, recorrerse con teclado y conservar su atribución.
- **FR-004**: El pie DEBE repetir los enlaces principales y la dirección.
- **FR-005**: El boletín DEBE aparecer deshabilitado mientras no exista.
- **FR-006**: Los enlaces de contacto DEBEN tener al menos 24 px de alto en celular.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Al menos 4 de 5 personas de prueba encuentran cómo contactar al Hogar en menos de 1 minuto.
- **SC-002**: La Fundación confirma el 100 % de los datos de contacto antes de publicar.

## Assumptions

- Los datos provienen de la página de Facebook del Hogar.
- El mapa es una imagen general de Loja y no marca el punto exacto.
