# Implementation Plan: Donar por transferencia con comprobante

**Branch**: `001-donar-transferencia` | **Date**: 2026-12-14 | **Spec**: [spec.md](spec.md)

**Input**: Feature specification from `/specs/001-donar-transferencia/spec.md`

## Summary

El donante ve la cuenta confirmada, registra su transferencia y sube el comprobante. Una persona autorizada lo aprueba o rechaza. La landing se mantiene como está y enlaza a una aplicación pequeña que contiene el formulario y el panel. Los datos y archivos quedan en Supabase, sin acceso público.

## Technical Context

**Language/Version**: TypeScript, en el navegador y en las Edge Functions. Las versiones se fijan al crear el proyecto (T002).

**Primary Dependencies**: React con Vite, Tailwind CSS, React Hook Form, Zod y el cliente de Supabase

**Storage**: PostgreSQL y Storage privado de Supabase

**Testing**: Vitest para reglas de negocio, Playwright para los flujos y pruebas de permisos contra un proyecto de prueba

**Target Platform**: Navegadores actuales, desde 320 px de ancho

**Project Type**: Aplicación web con backend como servicio

**Performance Goals**: Registro en menos de 3 minutos (SC-001) y revisión en menos de 2 (SC-005)

**Constraints**: Solo planes gratuitos, sin datos de tarjetas y con comprobantes privados de hasta 5 MB

**Scale/Scope**: Una fundación, pocos encargados y tres pantallas: donar, ingreso y panel

## Constitution Check

| Principio | Antes de investigar | Después del diseño |
|---|---|---|
| I. Solo herramientas gratuitas | Cumple | Cumple en las historias 1 y 2. La historia 3 está condicionada a un remitente verificado sin costo |
| II. Proteger a residentes y donantes | Cumple | Cumple: archivos privados, permisos por fila y mínimo de datos |
| III. Información verificable | Cumple | Cumple: sin cuenta confirmada no se muestra ninguna |
| IV. Accesible y usable en celular | Cumple | Cumple: se prueba a 320 px y con teclado |
| V. La especificación va antes que el código | Cumple | Cumple. Quedan 3 preguntas para la Fundación, con supuestos provisionales en [research.md](research.md) |
| VI. Revisión humana obligatoria | Pendiente | Pendiente: el equipo debe revisar este plan y la docente aprobar el stack |

**Puerta para implementar**: aprobación del stack y revisión del plan. No hay violaciones que justificar.

## Project Structure

### Documentation (this feature)

```text
specs/001-donar-transferencia/
├── spec.md
├── plan.md
├── research.md
├── data-model.md
├── quickstart.md
├── contracts/api.md
├── checklists/requirements.md
└── tasks.md
```

### Source Code (repository root)

```text
hogar-san-camilo/            # Landing actual, sin cambios de tecnología
plataforma/                  # Aplicación nueva
├── src/
│   ├── paginas/             # Donar, Ingreso y Panel
│   ├── componentes/
│   ├── esquemas/            # Reglas de validación
│   └── servicios/           # Acceso a Supabase
└── tests/
    ├── unitarias/
    └── flujos/
supabase/
├── migrations/              # Tablas, permisos y funciones SQL
├── functions/
│   ├── registrar-donacion/
│   └── enviar-aviso/
└── tests/                   # Pruebas de permisos
```

**Structure Decision**: La aplicación vive en `plataforma/`, separada de `hogar-san-camilo/`. Así la landing sigue funcionando sin compilación y el botón de transferencia pasa a enlazar al formulario.

## Complexity Tracking

Sin violaciones registradas.
