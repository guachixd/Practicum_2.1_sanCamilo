# Implementation Plan: Fotos oficiales del Hogar

**Branch**: `feature/008-fotos-oficiales` | **Date**: 2026-12-21 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/008-fotos-oficiales/spec.md`

## Summary

Cambiar en `index.html` las rutas de las imágenes ilustrativas por las fotos oficiales ya optimizadas en `imagenes/oficiales/`, actualizar textos alternativos y pies, y dejar marcadas como ilustrativas las que aún no tienen reemplazo.

## Technical Context

**Language/Version**: HTML, CSS y JavaScript del navegador

**Primary Dependencies**: Ninguna. Las fotos se prepararon con Python y Pillow fuera del sitio.

**Storage**: Archivos estáticos en `hogar-san-camilo/imagenes/oficiales/`

**Testing**: Revisión visual foto por foto, Lighthouse en celular y recorrido con teclado

**Target Platform**: Navegadores actuales, desde 320 px

**Project Type**: Sitio estático

**Performance Goals**: Fotos en WebP, ≤ 400 KB escritorio y ≤ 150 KB celular, carga diferida salvo la portada

**Constraints**: Sin servicios externos de imágenes; sin metadatos

**Scale/Scope**: 7 fotos, 4 secciones de la landing

## Constitution Check

| Principio | Estado |
|---|---|
| I. Solo herramientas gratuitas | Cumple: Pillow y WebP son libres |
| II. Proteger a residentes y donantes | Cumple: pixelado fuerte, sin nombres ni metadatos |
| III. Información verificable | Parcial: falta la autorización escrita de la Fundación |
| IV. Accesible y usable en celular | Cumple: versión `-movil` y texto alternativo |
| V. La especificación va antes que el código | Cumple: esta spec se escribe antes de tocar `index.html` |
| VI. Revisión humana obligatoria | Pendiente: el equipo revisa cada foto antes del PR |
| VII. Imagen de menores y residentes | Cumple: ningún rostro reconocible; descartadas las dudosas |

## Project Structure

### Documentation (this feature)

```text
specs/008-fotos-oficiales/
├── spec.md
├── plan.md
├── checklists/requirements.md
└── tasks.md
```

### Source Code (repository root)

```text
hogar-san-camilo/
├── index.html
└── imagenes/
    └── oficiales/
        ├── voluntarias-evento(.webp | -movil.webp)
        ├── hermanas-voluntarias(.webp | -movil.webp)
        ├── voluntarias-cocina(.webp | -movil.webp)
        ├── hermanas-visita(.webp | -movil.webp)
        ├── feria-solidaria(.webp | -movil.webp)
        ├── bazar-solidario(.webp | -movil.webp)
        └── nacimiento-voluntariado(.webp | -movil.webp)   ← con 3 rostros pixelados
```

**Structure Decision**: Las fotos oficiales van en una subcarpeta propia para distinguirlas de las ilustrativas y poder retirarlas fácilmente.

## Mapa de reemplazos

| Sección | Antes (ilustrativa) | Después (oficial) | Pie sugerido |
|---|---|---|---|
| Portada | `hero-care.jpg` / `hero-care-movil.jpg` | `voluntarias-evento` | — |
| Labor · Alimentación | `nutrition.jpg` | `voluntarias-cocina` | — |
| Labor · Acompañamiento emocional | `emotional-support.jpg` | `hermanas-visita` | — |
| Labor · Atención médica | `therapy.jpg` | `sala-terapia` (recorte sin personas) | — |
| Labor · Desarrollo personal | `activities.jpg` | `voluntarios-navidad` (recorte solo adultos) | — |
| Labor · Hogar permanente | `facility.jpg` | `capilla-hogar` (recorte sin personas) | — |
| Labor · Inclusión y cuidado | `hero-care.jpg` | `hermanas-voluntarias` | — |
| Historia e hitos | `facility.jpg` | `fachada-hogar` (exterior, ampliada ×4 con EDSR) | El Hogar San Camilo de Lellis, en Carigán |
| Día a día · principal | `activities.jpg` | `feria-solidaria` | Feria solidaria |
| Día a día · 2 | `nutrition.jpg` | `voluntarias-cocina` | Voluntarias en la cocina |
| Día a día · 3 | `emotional-support.jpg` | `hermanas-visita` | Visita de amigas del Hogar |
| Galería (6) | ilustrativas | `hermanas-voluntarias`, `voluntarias-cocina`, `bazar-solidario`, `feria-solidaria`, `voluntarias-evento`, `hermanas-visita` | Foto oficial del Hogar · actividad |

## Decisiones

| Decisión | Motivo |
|---|---|
| Pixelar con bloques gruesos y no con un desenfoque suave | El desenfoque suave no evita que se reconozca a la persona |
| Descartar fotos donde un menor es protagonista | Ni el pixelado ni la autorización bastan; el contexto lo identifica |
| WebP con versión `-movil` | Menos datos en celular sin perder calidad |
| Subcarpeta `oficiales/` | Separa lo autorizado de lo ilustrativo |
| `nacimiento-voluntariado` queda fuera de la página | Al recortarla para la galería, las residentes pixeladas quedan al centro de la imagen |
| Recortar zonas sin personas para mostrar el centro | Muestra la casa real sin exponer a residentes |
| `object-position` por foto en línea | Cada foto real tiene un encuadre distinto al de las ilustrativas |
