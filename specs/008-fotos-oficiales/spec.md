# Feature Specification: Fotos oficiales del Hogar

**Feature Branch**: `feature/008-fotos-oficiales`

**Created**: 2026-12-21

**Status**: Implementada en local, pendiente de autorización de la Fundación

**Input**: User description: "Reemplazar las imágenes ilustrativas de la landing por fotos reales del Hogar, usando solo las que no expongan a menores ni a residentes identificables."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Ver el trabajo real del Hogar (Priority: P1)

Como visitante, quiero ver fotos reales de las hermanas, voluntarias y actividades del Hogar, para confiar en que mi donación llega a un lugar que existe.

**Why this priority**: Las fotos reales generan más confianza que las ilustrativas y responden a la tarea pendiente T008 de `004-labor-y-casa`.

**Independent Test**: Recorrer portada, labor, día a día y galería, y comprobar que cada foto real tiene pie y texto alternativo.

**Acceptance Scenarios**:

1. **Given** que abre la portada, **When** carga la imagen principal, **Then** ve una foto real de hermanas o voluntarias del Hogar.
2. **Given** que recorre la galería, **When** mira cada foto, **Then** un pie indica qué actividad muestra y que es una foto oficial del Hogar.
3. **Given** que una sección aún no tiene foto real adecuada, **When** la ve, **Then** sigue la imagen ilustrativa marcada como tal.

---

### User Story 2 - Proteger a menores y residentes (Priority: P1)

Como Fundación, quiero que ninguna foto permita identificar a menores ni a residentes, para cumplir el Código de la Niñez y Adolescencia y cuidar su dignidad.

**Why this priority**: Es un requisito legal y ético. Sin esto, la función no se publica.

**Independent Test**: Revisar cada foto publicada y confirmar que no aparece ningún rostro reconocible de menores ni de residentes.

**Acceptance Scenarios**:

1. **Given** una foto con menores o residentes al fondo, **When** se prepara, **Then** sus rostros se pixelan con bloques gruesos o la foto se recorta.
2. **Given** una foto donde un menor o residente es el centro de la imagen, **When** se evalúa, **Then** se descarta aunque se pueda pixelar.
3. **Given** cualquier foto, **When** se publica, **Then** existe autorización escrita de la Fundación.

---

### Edge Cases

- Si una foto muestra un funeral, una tumba con nombres u otro momento de duelo, se descarta.
- Si un pixelado deja reconocible a la persona por la ropa, la silla de ruedas o el contexto, se descarta la foto.
- Si la Fundación retira una autorización, la foto se quita y vuelve la ilustrativa.
- Si la imagen no carga, el texto alternativo describe la actividad sin nombrar personas.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: La portada DEBE usar una foto oficial de hermanas o voluntarias, con versión para celular.
- **FR-002**: Todas las tarjetas de la labor y la foto de Historia e hitos DEBEN usar fotos oficiales; la de Historia DEBE mostrar el centro.
- **FR-003**: La galería DEBE mostrar solo fotos oficiales, cada una con pie y texto alternativo.
- **FR-004**: Ninguna foto DEBE mostrar el rostro reconocible de un menor o una residente.
- **FR-005**: Los rostros de menores o residentes que aparezcan en segundo plano DEBEN pixelarse; un desenfoque suave no basta.
- **FR-006**: Las fotos NO DEBEN incluir nombres, lugares exactos ni datos de residentes en el pie, el texto alternativo o el nombre del archivo.
- **FR-007**: Las fotos DEBEN publicarse sin metadatos (EXIF/GPS).
- **FR-008**: Cada foto DEBE tener la autorización escrita de la Fundación antes de publicarse.

### Key Entities

- **Foto oficial**: archivo, versión para celular, pie, texto alternativo, sección donde se usa, estado de autorización y si tiene pixelado.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: El 0 % de las fotos publicadas muestra un rostro reconocible de menores o residentes.
- **SC-002**: El 100 % de las fotos oficiales tiene autorización escrita de la Fundación.
- **SC-003**: El 100 % de las fotos tiene texto alternativo y pie.
- **SC-004**: Cada foto pesa menos de 400 KB en escritorio y menos de 150 KB en celular.

## Assumptions

- Las fotos llegaron del Hogar por WhatsApp el 2026-12-21; de 29 se preseleccionaron 7.
- Se descartaron: fotos con menores o residentes como protagonistas, una del cementerio (salen residentes y nombres en las lápidas) y una de la capilla (es un funeral).
- La foto de la fachada la consiguió el equipo; falta confirmar quién la tomó antes de publicar.
- Para mostrar el centro (capilla, interior y sala de terapia) se usan recortes sin personas de fotos descartadas.
