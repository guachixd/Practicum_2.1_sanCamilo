# Implementation Plan: Galería ampliable con descripción

**Branch**: `feature/008-fotos-oficiales` | **Date**: 2026-12-21 | **Spec**: [spec.md](spec.md)

## Summary

Un único `<dialog>` nativo sirve de visor. El JavaScript convierte cada foto marcada con `data-descripcion` en un botón y la agrupa por sección. Sin JavaScript la página queda como antes.

## Technical Context

**Language/Version**: HTML, CSS y JavaScript del navegador

**Primary Dependencies**: Ninguna

**Storage**: N/A

**Testing**: Recorrido automatizado en Chromium (clic, flechas, Escape) y prueba manual en celular

**Target Platform**: Navegadores actuales, desde 320 px

**Constraints**: Sin librerías; respeta movimiento reducido

## Constitution Check

| Principio | Estado |
|---|---|
| I. Solo herramientas gratuitas | Cumple: código propio |
| II. Proteger a residentes y donantes | Cumple: usa solo las fotos de la spec 008 |
| III. Información verificable | Parcial: descripciones genéricas hasta confirmar con la Fundación |
| IV. Accesible y usable en celular | Cumple: teclado, foco, deslizar y 320 px |
| V. La especificación va antes que el código | Cumple |
| VI. Revisión humana obligatoria | Pendiente de revisión del equipo |
| VII. Imagen de menores y residentes | Cumple: no agrega fotos nuevas |

## Project Structure

```text
hogar-san-camilo/
├── index.html      ← data-titulo y data-descripcion en cada <figure>, y el <dialog id="visor">
├── estilos.css     ← estilos del visor
└── movimiento.js   ← prepararVisor()
```

## Decisiones

| Decisión | Motivo |
|---|---|
| `<dialog>` nativo | Ya se usa en la spec 006; maneja foco, Escape y fondo |
| Botones creados por JavaScript | Sin JavaScript no quedan botones que no hacen nada |
| Navegación por sección | El día a día y la galería son recorridos distintos |
| Textos en atributos `data-` | Se editan junto a cada foto, sin tocar el código |
