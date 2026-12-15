# Implementation Plan: Historia e hitos

**Branch**: `feature/nuevo-diseno` | **Date**: 2026-12-14 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/003-historia-hitos/spec.md`

## Summary

Lista ordenada en HTML. El navegador mide los marcadores y la posición de lectura dibuja la línea.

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
specs/003-historia-hitos/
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
| Medir los marcadores en lugar de fijar alturas | Permite agregar hitos sin tocar el código |
| Una sola coordenada para la línea y los marcadores | Evita que se desincronicen |
| Escuchar el desplazamiento solo con la sección visible | Reduce trabajo innecesario |
