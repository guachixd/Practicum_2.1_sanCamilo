# Data Model: Donar por transferencia con comprobante

## donaciones

| Campo | Tipo | Regla |
|---|---|---|
| id | uuid | Clave primaria |
| codigo | texto | Único, aleatorio y no secuencial. Ejemplo: `HSC-7K2M9Q` |
| clave_envio | uuid | Única. Evita registrar dos veces el mismo envío |
| monto_declarado | decimal(10,2) | Mayor que 0 |
| monto_confirmado | decimal(10,2) | Vacío hasta aprobar, luego mayor que 0 |
| fecha_transferencia | fecha | No puede ser futura |
| numero_comprobante | texto | Obligatorio. Se comparan sin espacios ni mayúsculas |
| posible_duplicado | booleano | Verdadero si el número ya existe |
| correo | texto | Obligatorio y con formato válido |
| nombre | texto | Opcional, según el supuesto provisional |
| acepta_datos_en | fecha y hora | Obligatoria |
| archivo_ruta | texto | Ruta privada, sin datos personales |
| estado | texto | `pendiente`, `aprobada` o `rechazada` |
| creada_en | fecha y hora | Automática |

El Donante de la especificación se identifica por `correo`. No tiene tabla propia porque no inicia sesión.

## validaciones

| Campo | Tipo | Regla |
|---|---|---|
| id | uuid | Clave primaria |
| donacion_id | uuid | Referencia a `donaciones`, única |
| encargado_id | uuid | Referencia a `encargados` |
| decision | texto | `aprobada` o `rechazada` |
| motivo | texto | Obligatorio al rechazar |
| monto_confirmado | decimal(10,2) | Obligatorio al aprobar |
| decidida_en | fecha y hora | Automática |

## encargados

`usuario_id` (cuenta de acceso), `nombre` y `activo`. Tener una cuenta no da acceso si no existe aquí y está activo.

## cuenta_bancaria

`banco`, `tipo`, `numero`, `titular`, `ruc`, `confirmada_por` y `confirmada_en`. Solo se muestra si tiene confirmación. Los datos reales nunca se escriben en el repositorio.

## Estados

```text
pendiente ──aprobar (monto confirmado)──▶ aprobada
    └──────rechazar (motivo)────────────▶ rechazada
```

Una decisión no se edita desde el panel.

## Permisos

| Recurso | Público | Encargado activo |
|---|---|---|
| donaciones y validaciones | Sin acceso | Leer. Decide solo con `validar_donacion` |
| encargados | Sin acceso | Leer su propio registro |
| cuenta_bancaria | Solo la confirmada, con `obtener_cuenta` | Leer |
| comprobantes | Sin acceso | Enlace temporal de 60 segundos |
