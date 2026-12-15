# Feature Specification: Donar por transferencia con comprobante

**Feature Branch**: `001-donar-transferencia`

**Created**: 2026-12-14

**Status**: Draft

**Input**: User description: "Como donante quiero hacer una transferencia y subir mi comprobante para que el Hogar valide mi aporte."

## User Scenarios & Testing *(mandatory)*

### User Story 1 - Registrar una donación (Priority: P1)

Como donante, quiero ver los datos de la cuenta, transferir desde mi banco y subir el comprobante, para que el Hogar reconozca mi aporte sin que yo ingrese datos de tarjeta.

**Why this priority**: Es el valor central del proyecto. Sin esto no hay donación.

**Independent Test**: Completar el formulario con un comprobante de prueba y verificar que aparece un código de seguimiento y que la donación queda pendiente.

**Acceptance Scenarios**:

1. **Given** que el donante está en Donaciones, **When** elige transferencia y un monto, **Then** ve los datos de la cuenta confirmada y puede copiarlos.
2. **Given** que ya transfirió, **When** envía sus datos y un comprobante válido, **Then** recibe un código único y la donación queda en estado Pendiente.
3. **Given** que falta un dato o el archivo no es válido, **When** intenta enviar, **Then** ve qué debe corregir y conserva lo que ya escribió.

---

### User Story 2 - Validar el comprobante (Priority: P2)

Como persona encargada en la Fundación, quiero revisar cada comprobante y aprobarlo o rechazarlo, para llevar un registro confiable de lo recibido.

**Why this priority**: Subir un comprobante no prueba que el dinero llegó. Alguien debe compararlo con la cuenta.

**Independent Test**: Entrar como encargado con donaciones de prueba, aprobar una y rechazar otra, y verificar ambos estados.

**Acceptance Scenarios**:

1. **Given** una donación pendiente, **When** el encargado la aprueba, **Then** pasa a Aprobada y queda registrado quién lo hizo y cuándo.
2. **Given** un comprobante que no coincide, **When** el encargado lo rechaza, **Then** debe escribir un motivo y la donación pasa a Rechazada.
3. **Given** una persona sin sesión autorizada, **When** intenta ver donaciones o comprobantes, **Then** no obtiene acceso.

---

### User Story 3 - Recibir avisos (Priority: P3)

Como donante, quiero recibir un correo al registrar mi donación y otro al validarse, para saber que mi aporte fue recibido.

**Why this priority**: Genera confianza, pero la donación puede funcionar sin correos gracias al código en pantalla.

**Independent Test**: Registrar y aprobar una donación de prueba y comprobar que llegan los dos correos.

**Acceptance Scenarios**:

1. **Given** una donación registrada con correo, **When** queda Pendiente, **Then** el donante recibe el código y la Fundación recibe un aviso.
2. **Given** una donación pendiente, **When** se aprueba o rechaza, **Then** el donante recibe el resultado y, si fue rechazada, el motivo.

### Edge Cases

- Si se pulsa Enviar dos veces, se registra una sola donación.
- Si se pierde la conexión al subir el archivo, se puede reintentar sin volver a escribir todo.
- Si el mismo número de comprobante ya existe, la donación se marca como posible duplicado para revisión.
- Si el correo falla, la donación se conserva y el código sigue visible.
- Si el monto validado no coincide con el declarado, el encargado registra el monto real.
- Si la cuenta aún no está confirmada, no se muestra ninguna cuenta y se invita a contactar al Hogar.

## Requirements *(mandatory)*

### Functional Requirements

- **FR-001**: El sistema DEBE ofrecer montos de 10, 25, 50 y 100 dólares y un monto libre mayor que cero, con máximo dos decimales.
- **FR-002**: El sistema DEBE mostrar los datos bancarios solo cuando la Fundación los haya confirmado. [NEEDS CLARIFICATION: ¿cuál es la cuenta oficial, a nombre de quién está y con qué RUC?]
- **FR-003**: El donante DEBE poder adjuntar un comprobante en JPG, PNG o PDF de hasta 5 MB.
- **FR-004**: El formulario DEBE pedir monto, fecha, número de comprobante y correo. [NEEDS CLARIFICATION: ¿se permiten donaciones anónimas o la Fundación necesita nombre y cédula para emitir un recibo?]
- **FR-005**: El sistema DEBE explicar para qué se usan los datos y pedir la aceptación del donante antes de enviar.
- **FR-006**: El sistema DEBE crear un código único por donación y mostrarlo al terminar.
- **FR-007**: Toda donación nueva DEBE quedar en estado Pendiente.
- **FR-008**: Solo una persona autorizada DEBE poder ver comprobantes y cambiar el estado. [NEEDS CLARIFICATION: ¿quién validará los comprobantes en la Fundación y cuántas personas tendrán acceso?]
- **FR-009**: El sistema DEBE exigir un motivo para rechazar y registrar quién validó, cuándo y el monto confirmado.
- **FR-010**: El sistema DEBE advertir al encargado cuando un número de comprobante esté repetido.
- **FR-011**: El sistema DEBE enviar los avisos de la historia 3 sin bloquear el registro si el correo falla.
- **FR-012**: El formulario DEBE limitar los envíos automáticos.
- **FR-013**: El sistema NO DEBE pedir datos de tarjetas ni claves bancarias.

### Key Entities

- **Donación**: código, monto declarado, monto confirmado, fecha, número de comprobante, estado (Pendiente, Aprobada o Rechazada) y motivo de rechazo.
- **Donante**: correo y los datos de identificación que se definan en FR-004. Puede tener varias donaciones.
- **Comprobante**: archivo privado ligado a una donación.
- **Validación**: encargado, fecha, decisión y monto confirmado de una donación.

## Success Criteria *(mandatory)*

### Measurable Outcomes

- **SC-001**: Un donante que ya transfirió registra su donación en menos de 3 minutos desde un celular.
- **SC-002**: Al menos 4 de 5 personas de prueba completan el registro sin ayuda.
- **SC-003**: El 100 % de las donaciones registradas tiene código, estado y comprobante.
- **SC-004**: Ningún comprobante se puede abrir sin una sesión autorizada.
- **SC-005**: Un encargado revisa una donación en menos de 2 minutos.

## Assumptions

- La transferencia se hace en el banco del donante. El sitio no mueve dinero ni consulta la cuenta.
- La validación es manual: el encargado compara el comprobante con los movimientos del banco.
- Quedan fuera de esta función el pago con tarjeta, PayPal, las donaciones en especie y la emisión de facturas.
- Los límites de 5 MB y los tiempos de los criterios son propuestas del equipo y se pueden ajustar.
- La cuenta publicada en la prensa hace años no se usa sin confirmación de la Fundación.
