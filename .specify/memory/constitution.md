# Constitución de la Plataforma de Donaciones San Camilo

## Core Principles

### I. Solo herramientas gratuitas
Todo componente DEBE ser de código abierto o tener un plan gratuito suficiente. Un costo fijo no se acepta. Una comisión por donación solo se acepta si la Fundación la aprueba por escrito. Razón: la Fundación no tiene presupuesto para mantener el sistema.

### II. Proteger a residentes y donantes
- El sitio NO DEBE pedir ni guardar datos de tarjetas.
- Solo se piden los datos necesarios para procesar la donación, y se explica para qué se usan.
- Los comprobantes y los datos de donantes NO DEBEN ser públicos ni subirse al repositorio o a una IA.
- No se publican fotos, nombres ni historias de residentes sin autorización de la Fundación.
- Las claves van en variables de entorno.

### III. Información verificable
Cada dato sobre el Hogar DEBE tener una fuente o la confirmación de la Fundación. Lo que no se sabe se marca como pendiente y no se inventa. La cuenta bancaria solo se publica con confirmación directa de la Fundación.

### IV. Accesible y usable en celular
Las pantallas DEBEN funcionar desde 320 px, con teclado y con movimiento reducido. Los errores se explican con texto, no solo con color. Razón: muchos donantes entrarán desde el celular.

### V. La especificación va antes que el código
Ninguna función se programa sin una especificación validada. Cada requisito DEBE poder probarse. Si cambia el alcance, primero cambia la especificación.

### VI. Revisión humana obligatoria
La IA propone y el equipo decide. Quien integra un cambio DEBE entenderlo y poder explicarlo. Cada pull request indica qué partes generó la IA.

### VII. Imagen de menores y residentes
- Ninguna imagen publicada DEBE permitir identificar a un menor de edad o a una residente, aunque exista autorización (Código de la Niñez y Adolescencia, art. 52; COIP, art. 180).
- Si aparecen en segundo plano, sus rostros se pixelan con bloques gruesos o la foto se recorta. Un desenfoque suave no basta.
- Si son protagonistas de la foto, o el contexto (silla de ruedas, ropa, lugar) las identifica, la foto se descarta.
- No se publican fotos de duelos, funerales ni tumbas con nombres.
- Las fotos se publican sin metadatos y sin nombres en el pie, el texto alternativo ni el archivo.
- Cada foto oficial requiere autorización escrita de la Fundación, guardada fuera del repositorio.
Razón: el Hogar acoge a personas en situación de vulnerabilidad y su dignidad está por encima de la difusión.

## Restricciones técnicas

- La landing actual (`hogar-san-camilo/`) usa HTML, CSS y JavaScript sin dependencias.
- El stack propuesto para la plataforma es React con Vite, Tailwind CSS y Supabase, publicado en Cloudflare Pages. Está pendiente de aprobación de la docente.
- El plan de cada función DEBE indicar cómo convive con la landing o cómo la reemplaza.
- Los límites de los planes gratuitos se verifican en la web del proveedor antes de cerrar el plan.

## Flujo de trabajo

1. Especificar, aclarar, planificar, dividir en tareas, analizar e implementar, en ese orden.
2. Cada función se trabaja en una rama propia y entra por pull request.
3. Las reglas de negocio llevan pruebas automáticas. Los flujos del donante se prueban además en un celular.
4. La docente valida los entregables y la Fundación valida que respondan a sus necesidades.

## Governance

Esta constitución prevalece sobre otras prácticas del proyecto. Un cambio requiere acuerdo del equipo, motivo escrito y nueva versión: mayor si se elimina o redefine un principio, menor si se agrega uno y parche si solo se aclara el texto. Cada plan y cada pull request verifica que se cumpla.

**Version**: 1.1.0 | **Ratified**: TODO(RATIFICATION_DATE): pendiente de aprobación del equipo y la docente | **Last Amended**: 2026-12-21

<!-- 1.1.0 (2026-12-21): se agrega el principio VII sobre la imagen de menores y residentes, a raíz de la spec 008-fotos-oficiales. -->

