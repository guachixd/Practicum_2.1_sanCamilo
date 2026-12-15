# Quickstart: Donar por transferencia con comprobante

Guía para comprobar la función cuando esté implementada. Hoy `plataforma/` todavía no existe.

## Preparación

1. Crear un proyecto de prueba en Supabase, distinto del real.
2. Copiar `plataforma/.env.example` a `plataforma/.env.local` y completar los valores de prueba.
3. Aplicar las migraciones de `supabase/migrations/`.
4. Cargar una cuenta bancaria **ficticia** y un encargado de prueba.
5. Ejecutar `npm install` y `npm run dev` dentro de `plataforma/`.

## Escenarios

| # | Pasos | Resultado esperado |
|---|---|---|
| 1 | Donar 25 dólares con un JPG válido | Código en pantalla y donación pendiente |
| 2 | Enviar sin correo o con un archivo `.exe` renombrado a `.jpg` | Error claro y datos conservados |
| 3 | Pulsar Enviar dos veces | Una sola donación |
| 4 | Quitar la confirmación de la cuenta | No se ve ninguna cuenta y aparece el contacto del Hogar |
| 5 | Abrir el panel o un comprobante sin sesión | Sin acceso |
| 6 | Entrar con una cuenta que no es encargada | Sin acceso |
| 7 | Aprobar con un monto distinto | Queda el monto real y quién lo validó |
| 8 | Rechazar sin motivo | No se permite |
| 9 | Repetir un número de comprobante | El panel lo marca como posible duplicado |
| 10 | Repetir 1 a 320 px y solo con teclado | Se completa sin bloqueos |

Los campos y respuestas están en [contracts/api.md](contracts/api.md) y las reglas en [data-model.md](data-model.md).
