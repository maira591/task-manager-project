# REPORTE DE PLAN DE PRUEBAS EJECUTADAS

## TaskManager - Sistema de Gestión de Tareas

---

**Documento:** Reporte de Ejecución de Pruebas  
**Versión:** 1.0  
**Fecha:** 30 de mayo de 2026  
**Responsable:** Aprendiz ADSO - Grupo 3119752  

---

## INTRODUCCIÓN

El presente reporte documenta los resultados obtenidos tras la ejecución del plan de pruebas de software del sistema **TaskManager**. Este documento constituye la evidencia de producto (EV02) de la actividad de aprendizaje GA9-220501096-AA3, correspondiente al programa de formación Tecnólogo en Análisis y Desarrollo de Software.

El reporte consolida la información de todos los casos de prueba ejecutados, incluyendo el estado final de cada uno, las observaciones registradas y las conclusiones generales sobre la calidad del sistema. La trazabilidad aquí presentada permite al equipo de desarrollo identificar áreas de mejora y tomar decisiones informadas sobre acciones correctivas.

---

## OBJETIVOS

- Consolidar los resultados de las pruebas aplicadas a los módulos de autenticación, tareas y dashboard del sistema TaskManager.
- Presentar indicadores cuantitativos (total de casos diseñados, ejecutados, aprobados y fallidos).
- Documentar observaciones y recomendaciones para el equipo de desarrollo.
- Mantener la trazabilidad del comportamiento del software para futuras iteraciones.

---

## ENCABEZADO DEL REPORTE

| Campo | Valor |
|-------|-------|
| **Nombre del sistema** | TaskManager - Sistema de Gestión de Tareas |
| **Versión del sistema** | 1.0 |
| **Fecha de ejecución** | 30 de mayo de 2026 |
| **Responsable de las pruebas** | Aprendiz ADSO - Grupo 3119752 |
| **Entorno de pruebas** | Localhost - Windows 11 Pro - Node.js |
| **Herramienta utilizada** | Script automatizado `run-tests.js` |
| **Duración de la ejecución** | Aproximadamente 2 segundos (12 casos) |

---

## RESUMEN DE EJECUCIÓN

| Indicador | Cantidad |
|-----------|----------|
| **Total de casos diseñados** | 12 |
| **Total de casos ejecutados** | 12 |
| **Casos aprobados** | 12 |
| **Casos fallidos** | 0 |
| **Observaciones** | 0 |
| **Porcentaje de aprobación** | 100% |

---

## RESULTADOS DETALLADOS POR MÓDULO

### Módulo de Autenticación

| ID | Descripción | Precondiciones | Resultado Esperado | Resultado Obtenido | Estado |
|----|-------------|----------------|--------------------|--------------------|--------|
| CP-01 | Login con credenciales válidas | Usuario registrado en BD | `success: true` | `success: true` - Usuario autenticado | ✅ APROBADO |
| CP-02 | Login con contraseña incorrecta | Usuario registrado en BD | `success: false` | `success: false` - Mensaje de error genérico | ✅ APROBADO |
| CP-03 | Login con email no registrado | Email inexistente en BD | `success: false` | `success: false` - Rechazado correctamente | ✅ APROBADO |
| CP-04 | Login con campos vacíos | Sin precondiciones especiales | `success: false` | `success: false` - Rechazado correctamente | ✅ APROBADO |

**Resultado del módulo**: 4/4 APROBADOS ✅

---

### Módulo de Tareas

| ID | Descripción | Precondiciones | Resultado Esperado | Resultado Obtenido | Estado |
|----|-------------|----------------|--------------------|--------------------|--------|
| CP-05 | Listar tareas del usuario | Usuario con tareas registradas | Array con tareas | 3 tareas encontradas | ✅ APROBADO |
| CP-06 | Crear tarea con datos válidos | Usuario autenticado | `success: true` | Tarea creada con ID 4 | ✅ APROBADO |
| CP-07 | Validar título obligatorio | Sin precondiciones especiales | `success: false` | `success: false` - Rechazado con mensaje | ✅ APROBADO |
| CP-08 | Validar título con solo espacios | Sin precondiciones especiales | `success: false` | `success: false` - Rechazado con mensaje | ✅ APROBADO |
| CP-09 | Editar estado de tarea | Tarea ID 1 existe | `success: true` | Estado actualizado correctamente | ✅ APROBADO |
| CP-10 | Eliminar tarea existente | Tarea ID 3 existe | `success: true` | Tarea eliminada correctamente | ✅ APROBADO |
| CP-11 | Eliminar tarea inexistente | ID 999 no existe | `success: false` | Mensaje: "Tarea no encontrada" | ✅ APROBADO |

**Resultado del módulo**: 7/7 APROBADOS ✅

---

### Módulo de Dashboard

| ID | Descripción | Precondiciones | Resultado Esperado | Resultado Obtenido | Estado |
|----|-------------|----------------|--------------------|--------------------|--------|
| CP-12 | Visualizar estadísticas | Usuario con tareas registradas | Objeto con total, pendientes, etc. | `{ total: 3, pendientes: 1, enProgreso: 1, completadas: 1, academicas: 2, personales: 1 }` | ✅ APROBADO |

**Resultado del módulo**: 1/1 APROBADO ✅

---

## TABLA CONSOLIDADA DE CASOS DE PRUEBA

| ID | Descripción | Resultado Esperado | Resultado Obtenido | Estado |
|----|-------------|--------------------|--------------------|--------|
| CP-01 | Login con credenciales válidas | success: true | success: true | ✅ APROBADO |
| CP-02 | Login con contraseña incorrecta | success: false | success: false | ✅ APROBADO |
| CP-03 | Login con email no registrado | success: false | success: false | ✅ APROBADO |
| CP-04 | Login con campos vacíos | success: false | success: false | ✅ APROBADO |
| CP-05 | Listar tareas del usuario | Array con tareas | 3 tareas encontradas | ✅ APROBADO |
| CP-06 | Crear tarea con datos válidos | success: true | success: true | ✅ APROBADO |
| CP-07 | Validar título obligatorio | success: false | success: false - "El título es obligatorio" | ✅ APROBADO |
| CP-08 | Validar título solo espacios | success: false | success: false - "El título es obligatorio" | ✅ APROBADO |
| CP-09 | Editar estado de tarea | success: true | success: true | ✅ APROBADO |
| CP-10 | Eliminar tarea existente | success: true | success: true | ✅ APROBADO |
| CP-11 | Eliminar tarea inexistente | success: false | success: false | ✅ APROBADO |
| CP-12 | Visualizar dashboard | Objeto con stats | Estadísticas correctas | ✅ APROBADO |

---

## RECOMENDACIONES

### Mejora implementada: Validación de título obligatorio

La observación identificada inicialmente en el caso CP-07 fue corregida. Se implementó validación en el backend (`server.js`, función `createTask`) para:
- Rechazar tareas con título vacío
- Rechazar tareas cuyo título contenga solo espacios en blanco (validación con `trim()`)
- Validar que los valores de categoría y prioridad estén dentro de los rangos permitidos

**Código implementado**:
```javascript
function createTask(body) {
  if (!body.titulo || !body.titulo.trim()) {
    return { success: false, message: 'El título de la tarea es obligatorio' };
  }
  // ... resto de la función
}
```

### Recomendaciones a futuro

- Implementar un middleware de validación centralizado para evitar duplicar lógica de validación en cada función.
- Agregar pruebas unitarias con un framework como Jest para automatizar las pruebas en el flujo de desarrollo continuo.
- Considerar migrar de almacenamiento JSON a SQLite (como está documentado en la arquitectura) para garantizar integridad referencial y escalabilidad.

---

## CONCLUSIONES

1. **Cumplimiento general**: El sistema TaskManager superó exitosamente **los 12 casos de prueba**, alcanzando un **100% de funcionalidades operando correctamente** según lo esperado.

2. **Autenticación robusta**: El módulo de login responde adecuadamente a los 4 escenarios evaluados (credenciales válidas, inválidas, usuario inexistente y campos vacíos), incluyendo buenas prácticas de seguridad como el uso de mensajes de error genéricos.

3. **Gestión de tareas funcional**: El CRUD de tareas (crear, listar, editar, eliminar) funciona correctamente en todos los casos estándar y bordes evaluados. Se implementaron y verificaron las validaciones de título obligatorio y detección de espacios en blanco, cumpliendo con el requisito RF-12.

4. **Dashboard informativo**: El módulo de estadísticas presenta datos precisos y en tiempo real sobre el estado de las tareas del usuario.

5. **Calidad del software**: El sistema se encuentra en un estado óptimo para entornos de formación y pruebas. Todas las validaciones críticas están implementadas y funcionando.

6. **Trazabilidad**: La documentación generada en este reporte, junto con el plan de pruebas y el video de ejecución, proporcionan una trazabilidad completa del proceso de pruebas, cumpliendo con los lineamientos establecidos en la guía de aprendizaje.

---

## FIRMA DEL RESPONSABLE

| | |
|---|-----|
| **Elaborado por:** | Aprendiz ADSO - Grupo 3119752 |
| **Fecha:** | 30 de mayo de 2026 |
| **Firma:** | ____________________________ |

---

## REFERENCIAS

- Componente formativo: "Las pruebas de software" - SENA
- Plan de pruebas: `testing/plan-de-pruebas.md`
- Script de pruebas: `testing/run-tests.js`
- Documentación del proyecto: `TaskManager - Documentación.md`
- Requisitos funcionales: `TaskManager - Requisitos.md`
- Guía de aprendizaje GA9-220501096-AA3
- Transcripción de clase del instructor (30 de mayo de 2026)
