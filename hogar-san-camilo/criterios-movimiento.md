# Hogar San Camilo de Lellis · Prácticum 2.1 UTPL

Landing institucional para conocer la labor del Hogar en Loja y encontrar cómo ayudar. Base local del PR #1, `84a56f4`. Spec Kit está configurado en la raíz del repositorio y sus especificaciones están en `specs/`.

## Plan y criterios de aceptación

1. Componer la portada con Georgia, azul institucional, papel cálido y una fotografía local. Al cargar, coordinar el trazo dorado y el acercamiento dentro del marco con el titular, el resumen y las acciones. El texto se lee y los enlaces responden desde el primer cuadro.
2. Retomar el dorado en Historia. El desplazamiento natural dibuja y borra la línea. Cada marca responde al paso de la punta por su centro, aunque cambien el alto o la cantidad de hitos. Los relatos, las fechas y las fuentes nunca se ocultan. Reencuadrar las fotos al llegar sin atribuirles carácter documental.
3. Activar una sola vez al entrar en pantalla las filas de Nuestra labor (cada tarjeta en móvil), las fotos del relato y el título y los grupos de Impacto. Conservar cifras, fuentes y pendientes. En móvil, ordenar título, relato, foto principal y pareja secundaria. Mantener pies e identificación de las imágenes ilustrativas.
4. Al enfocar o apuntar con precisión en Cómo ayudar se desplaza solo la flecha. Con hover se amplía solo el interior de la foto de Galería. Al elegir Otro monto aparece el campo. Mantener $10, $25, $50 y $100. Tarjeta abre el diálogo con «Estamos trabajando en ello». Transferencia abre otro que invita a coordinar con el Hogar, sin publicar una cuenta. Cerrar y Escape restituyen el foco. Boletín deshabilitado.
5. Usar recursos locales y limitar la actualización continua a Historia, como máximo una vez por cuadro. Sin bucles, bloqueo del desplazamiento, 3D, CDN ni compilación. Respetar movimiento reducido al cargar y al cambiar la preferencia. Sin JavaScript, mantener el recorrido completo, la navegación y los controles nativos.
6. Probar en Chrome local a 320, 390, 768 y 1440 px, con y sin movimiento. Comprobar teclado, recortes, desbordes, avance y retroceso, activación única y donaciones. Capturar portada, historia y relato a 390 y 1440 px con inicio, mitad y final del trazo.

## Referencias de composición y movimiento

La vista previa de [Ancient Oath / Obol](https://motionsites.ai/3d-websites?prompt=ancient-oath) es un vídeo. Muestra una moneda entre titulares de gran escala y cambios de imagen. La sincronización con el desplazamiento es una decisión propia de esta landing. [Velia](https://motionsites.ai/design/velia) orienta el uso de luz cálida y márgenes claros. [Pies Descalzos](https://www.fundacionpiesdescalzos.com/) relaciona la misión, las maneras de participar y los resultados. Aquí el relato cotidiano precede a los indicadores y las acciones. [Anime.js](https://animejs.com/) sirve de referencia para escalonar entradas y sincronizar el dibujo. Se implementará con las API del navegador.
