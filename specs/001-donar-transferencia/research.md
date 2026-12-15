# Research: Donar por transferencia con comprobante

**Fecha de consulta de los límites**: 2026-12-14. Deben revisarse otra vez antes de publicar.

## 1. Base de datos, acceso y archivos

- **Decision**: Supabase en su plan gratuito.
- **Rationale**: Reúne base de datos, ingreso y archivos. El plan gratuito incluye 500 MB de base de datos, 1 GB de archivos y 2 proyectos activos.
- **Riesgos**: El proyecto se pausa con poca actividad durante una semana. El plan gratuito no incluye copias de seguridad automáticas. Con archivos de 5 MB, 1 GB alcanza para unos 200 comprobantes.
- **Mitigación**: Exportar los datos cada mes, reducir las imágenes antes de subirlas y acordar con la Fundación quién reactiva el proyecto.
- **Alternatives considered**: Un servidor propio, descartado por costo y mantenimiento.
- **Fuentes**: https://supabase.com/pricing y https://supabase.com/kb/faqs/platform/free-project-pausing

## 2. Correos de aviso

- **Decision**: Dejar los correos para la historia 3 y no depender de ellos. El código en pantalla es la confirmación principal.
- **Rationale**: Resend permite 100 correos al día gratis, pero para escribir a otras personas exige verificar un dominio propio. El dominio de prueba solo envía al correo de la cuenta. Un subdominio gratuito como `pages.dev` no es un dominio propio, así que el stack del documento inicial no alcanza por sí solo.
- **Alternatives considered**: Pedir a la congregación un registro en su dominio `servidoras.org`, o evaluar Brevo, que ofrece 300 correos al día. Falta comprobar si Brevo acepta un remitente sin dominio propio con buena entrega.
- **Fuentes**: https://resend.com/docs/knowledge-base/403-error-resend-dev-domain, https://resend.com/docs/knowledge-base/resend-sending-limits y https://www.brevo.com/free-smtp-server

## 3. Publicación

- **Decision**: Cloudflare Pages con subdominio gratuito.
- **Rationale**: Publica desde GitHub y permite 500 compilaciones al mes.
- **Alternatives considered**: GitHub Pages, válido para la landing pero con menos control de cabeceras.
- **Fuente**: https://developers.cloudflare.com/pages/platform/limits/

## 4. Envíos automáticos

- **Decision**: Cloudflare Turnstile, verificado en el servidor.
- **Rationale**: El plan gratuito incluye hasta 20 widgets y verificaciones ilimitadas.
- **Fuente**: https://developers.cloudflare.com/turnstile/plans

## 5. Registro de donantes sin cuenta

- **Decision**: El formulario envía todo a una función del servidor. El navegador nunca escribe directo en las tablas ni en los archivos.
- **Rationale**: Permite comprobar el contenido real del archivo, el tamaño y la verificación antiautomática antes de guardar.
- **Alternatives considered**: Permitir subidas anónimas directas, descartado porque abriría el almacenamiento a cualquiera.

## 6. Respuestas provisionales

La especificación conserva sus tres preguntas. Mientras la Fundación responde, se diseña con esto:

| Pregunta | Supuesto provisional | Qué cambia si la respuesta es otra |
|---|---|---|
| Cuenta oficial (FR-002) | Sin cuenta cargada, el formulario queda cerrado e invita a contactar al Hogar | Solo se cargan los datos |
| Donaciones anónimas (FR-004) | El correo es obligatorio y el nombre opcional. No se pide cédula | Se agrega identificación y una regla para protegerla |
| Quién valida (FR-008) | Hasta 3 encargados con cuenta individual y el mismo permiso | Se agregan roles |
