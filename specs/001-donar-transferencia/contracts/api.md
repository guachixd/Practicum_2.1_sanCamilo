# Contracts: Donar por transferencia con comprobante

## obtener_cuenta

Función pública de solo lectura. Devuelve banco, tipo, número, titular y RUC de la cuenta confirmada, o vacío si no existe.

## POST registrar-donacion

Función pública. Recibe `multipart/form-data`.

| Campo | Obligatorio | Regla |
|---|---|---|
| clave_envio | Sí | uuid creado al abrir el formulario |
| monto | Sí | Mayor que 0, máximo 2 decimales |
| fecha_transferencia | Sí | `AAAA-MM-DD`, no futura |
| numero_comprobante | Sí | De 3 a 40 caracteres |
| correo | Sí | Formato válido |
| nombre | No | Máximo 120 caracteres |
| acepta_datos | Sí | `true` |
| verificacion | Sí | Respuesta de Turnstile |
| comprobante | Sí | JPG, PNG o PDF según su contenido, máximo 5 MB |

| Respuesta | Cuándo | Cuerpo |
|---|---|---|
| 201 | Registrada | `{ "codigo": "HSC-7K2M9Q", "estado": "pendiente" }` |
| 200 | La misma `clave_envio` ya se registró | El código original |
| 400 | Datos no válidos | `{ "errores": { "campo": "mensaje" } }` |
| 403 | Verificación fallida | `{ "error": "mensaje" }` |
| 409 | No hay cuenta confirmada | `{ "error": "mensaje" }` |
| 413 | Archivo muy grande | `{ "error": "mensaje" }` |

Si falla el guardado después de subir el archivo, se elimina el archivo. La respuesta nunca indica si el comprobante parece duplicado.

## validar_donacion

Solo para encargados activos. Recibe `donacion_id`, `decision`, `monto_confirmado` y `motivo`.

- Aprobar exige monto y rechazar exige motivo.
- Solo actúa sobre una donación pendiente. Si otra persona ya decidió, devuelve un conflicto.
- Guarda la decisión y cambia el estado en una sola operación.

## enviar-aviso

Función interna de la historia 3. Recibe el identificador y el evento `registrada`, `aprobada` o `rechazada`. Un fallo se registra y no cambia la donación.
