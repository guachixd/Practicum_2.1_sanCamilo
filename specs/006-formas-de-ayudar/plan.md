# Implementation Plan: Formas de ayudar y preguntas frecuentes

**Branch**: `feature/nuevo-diseno` | **Date**: 2026-12-14 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/006-formas-de-ayudar/spec.md`

## Summary

Tarjetas con enlaces al contacto, selector de montos, dos diálogos nativos y preguntas desplegables del navegador.

## Technical Context

**Language/Version**: HTML, CSS y JavaScript del navegador

**Primary Dependencies**: Ninguna

**Storage**: N/A

**Testing**: Recorrido automatizado en Chromium y revisión manual

**Target Platform**: Navegadores actuales, desde 320 px

**Project Type**: Sitio estático

**Performance Goals**: Entradas que se ejecutan una vez y sin trabajo continuo fuera de Historia

**Constraints**: Recursos locales, sin compilación y con contenido completo sin JavaScript

**Scale/Scope**: Una parte de una página única

## Constitution Check

| Principio | Estado |
|---|---|
| I. Solo herramientas gratuitas | Cumple: no usa servicios |
| II. Proteger a residentes y donantes | Cumple: no recoge datos |
| III. Información verificable | Parcial: falta la validación de la Fundación |
| IV. Accesible y usable en celular | Parcial: falta probar con lector de pantalla |
| V. La especificación va antes que el código | Excepción: esta parte ya estaba construida al escribir la especificación. Los cambios siguientes parten de ella |
| VI. Revisión humana obligatoria | Pendiente de la revisión del equipo |

## Project Structure

### Documentation (this feature)

```text
specs/006-formas-de-ayudar/
├── spec.md
├── plan.md
├── checklists/requirements.md
└── tasks.md
```

### Source Code (repository root)

```text
hogar-san-camilo/
├── index.html
├── estilos.css
├── movimiento.js
└── imagenes/
```

**Structure Decision**: Se trabaja sobre los archivos de la landing. No hay datos guardados ni servicios, por eso no se necesitan `data-model.md` ni `contracts/`.

## Decisiones

| Decisión | Motivo |
|---|---|
| Diálogos nativos | El navegador resuelve el foco y la tecla Escape |
| Mostrar el otro monto con estilos | Funciona sin JavaScript |
| Preguntas con elementos desplegables nativos | No necesitan código adicional |
