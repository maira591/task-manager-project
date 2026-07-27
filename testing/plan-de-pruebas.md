# PLAN DE PRUEBAS DE SOFTWARE

## TaskManager - Sistema de Gestión de Tareas

---

**Documento:** Plan de Pruebas  
**Versión:** 1.0  
**Fecha:** 30 de mayo de 2026  
**Responsable:** Aprendiz ADSO - Grupo 3119752  

---

## INTRODUCCIÓN

El presente documento constituye el Plan de Pruebas de Software para el sistema **TaskManager**, un gestor de tareas personales y académicas desarrollado como parte del programa de formación Tecnólogo en Análisis y Desarrollo de Software (ADSO).

Las pruebas de software son un proceso fundamental en el ciclo de desarrollo, ya que permiten verificar que el sistema cumple con los requisitos funcionales establecidos, identificar errores antes de la puesta en producción y garantizar la calidad del producto final. Este plan define la estrategia, los casos de prueba, los instrumentos de registro y los criterios de aceptación para evaluar el correcto funcionamiento de los módulos de autenticación, gestión de tareas y dashboard del sistema.

---

## OBJETIVOS

### Objetivo General

Verificar y documentar el correcto funcionamiento de los módulos funcionales del sistema TaskManager mediante la ejecución de pruebas de software, asegurando que cumple con los requisitos especificados en la documentación del proyecto.

### Objetivos Específicos

- Validar que el módulo de autenticación permita el acceso solo con credenciales correctas y rechace las incorrectas.
- Comprobar que el CRUD de tareas (crear, listar, editar y eliminar) funcione correctamente.
- Verificar que el dashboard muestre las estadísticas correctas del usuario.
- Identificar y documentar posibles errores o desviaciones del funcionamiento esperado.
- Aplicar los instrumentos de registro de pruebas (checklist y tabla de casos) según lo establecido en el componente formativo.

---

## ALCANCE

### Funcionalidades a probar

| Módulo | Funcionalidad | Prioridad |
|--------|--------------|-----------|
| Autenticación | Inicio de sesión con credenciales válidas | Alta |
| Autenticación | Inicio de sesión con credenciales inválidas | Alta |
| Autenticación | Inicio de sesión con email no registrado | Alta |
| Autenticación | Inicio de sesión con campos vacíos | Media |
| Tareas | Listar tareas del usuario autenticado | Alta |
| Tareas | Crear nueva tarea con datos válidos | Alta |
| Tareas | Validar título obligatorio en tareas | Alta |
| Tareas | Validar título con solo espacios en blanco | Media |
| Tareas | Editar tarea existente (cambiar estado) | Alta |
| Tareas | Eliminar tarea existente | Alta |
| Tareas | Eliminar tarea inexistente (caso borde) | Media |
| Dashboard | Visualizar estadísticas del usuario | Alta |

### Fuera del alcance

- Pruebas de rendimiento y estrés.
- Pruebas de seguridad avanzada (penetración).
- Pruebas en dispositivos móviles.
- Pruebas de integración con servicios externos.

---

## ESTRATEGIA DE PRUEBAS

Se aplicarán **pruebas funcionales de tipo caja negra**, enfocadas en verificar que el sistema responde correctamente a las entradas proporcionadas sin necesidad de conocer la estructura interna del código.

### Tipo de pruebas

- **Pruebas unitarias funcionales**: Se probarán los endpoints de la API REST mediante peticiones HTTP simuladas.
- **Pruebas de validación**: Se verificarán los casos borde como campos vacíos, credenciales incorrectas e IDs inexistentes.

### Criterios de entrada

- El servidor backend debe estar ejecutándose en `http://localhost:3000`.
- La base de datos debe contener al menos un usuario registrado y tareas de ejemplo.
- El archivo `database/db.json` debe existir con datos precargados.

### Criterios de salida

- **Aprobado**: El resultado obtenido coincide con el resultado esperado.
- **Fallido**: El resultado obtenido difiere del resultado esperado.
- **Observación**: El caso requiere atención del equipo de desarrollo pero no bloquea la funcionalidad.

---

## ENTORNO DE PRUEBAS

### Hardware

| Componente | Detalle | Configuración |
|------------|---------|---------------|
| CPU | AMD Ryzen 7 3700X | 8 núcleos, 16 procesadores lógicos |
| Memoria RAM | 16 GB DDR4 | 7.7 GB en uso, 8.2 GB disponible |
| Disco duro | SSD NVMe | Almacenamiento principal |
| Periféricos | Teclado, mouse, monitor | Estándar |

### Software

| Componente | Versión / Detalle |
|------------|-------------------|
| Sistema operativo | Windows 11 Pro (64 bits) |
| Entorno de ejecución | Node.js v18+ |
| Servidor HTTP | Módulo `http` nativo de Node.js |
| API base | `http://localhost:3000/api` |
| Almacenamiento | Archivo JSON (`database/db.json`) |
| Navegador | Google Chrome / Microsoft Edge |
| Editor de código | Visual Studio Code |

### Herramientas de prueba

| Herramienta | Propósito |
|-------------|-----------|
| Script `run-tests.js` | Ejecución automatizada de casos de prueba vía API |
| Consola / Terminal | Visualización de resultados de pruebas |
| Navegador web | Verificación visual del frontend |
| Postman / Thunder Client | Pruebas manuales complementarias (opcional) |

---

## LISTA DE CHEQUEO (CHECKLIST) DEL AMBIENTE DE PRUEBAS

| Elemento | Detalle | Configuración | Estado |
|----------|---------|---------------|--------|
| **Hardware** | CPU | AMD Ryzen 7 3700X - 8 núcleos | ✅ OK |
| **Hardware** | Memoria RAM | 16 GB DDR4 | ✅ OK |
| **Hardware** | Disco duro | SSD NVMe | ✅ OK |
| **Sistema Operativo** | SO | Windows 11 Pro 64 bits | ✅ OK |
| **Entorno de ejecución** | Node.js | v18 o superior | ✅ OK |
| **Servidor** | Backend TaskManager | `node backend/server.js` | ✅ OK |
| **API** | Endpoints REST | `http://localhost:3000/api/*` | ✅ OK |
| **Base de datos** | Archivo JSON | `database/db.json` con datos precargados | ✅ OK |
| **Frontend** | HTML + CSS + JS | Carga en navegador en `http://localhost:3000` | ✅ OK |
| **Herramienta de pruebas** | Script automatizado | `testing/run-tests.js` | ✅ OK |
| **Red** | Localhost | Sin dependencia de red externa | ✅ OK |
| **Usuarios de prueba** | Usuario demo | `maira@taskmanager.com` / `1234` | ✅ OK |

---

## CASOS DE PRUEBA

### Módulo de Autenticación

#### CP-01: Login con credenciales válidas

| Campo | Detalle |
|-------|---------|
| **ID del caso** | CP-01 |
| **Descripción** | Verificar que el sistema permita el inicio de sesión con credenciales correctas |
| **Precondiciones** | El usuario debe estar registrado en la base de datos (email: `maira@taskmanager.com`, password: `1234`) |
| **Datos de entrada** | email: `maira@taskmanager.com`, password: `1234` |
| **Pasos de ejecución** | 1. Enviar petición POST a `/api/login`<br>2. Enviar email y contraseña correctos<br>3. Recibir respuesta JSON |
| **Resultado esperado** | `{ success: true, user: { ... } }` — el sistema devuelve los datos del usuario |
| **Resultado obtenido** | `{ success: true, user: { id: 1, nombre: "Maira Susana", email: "maira@taskmanager.com" } }` |
| **Estado** | ✅ APROBADO |
| **Observaciones** | La respuesta incluye correctamente los datos del usuario autenticado |

---

#### CP-02: Login con contraseña incorrecta

| Campo | Detalle |
|-------|---------|
| **ID del caso** | CP-02 |
| **Descripción** | Verificar que el sistema rechace el inicio de sesión cuando la contraseña es incorrecta |
| **Precondiciones** | El usuario debe estar registrado en la base de datos |
| **Datos de entrada** | email: `maira@taskmanager.com`, password: `0000` |
| **Pasos de ejecución** | 1. Enviar petición POST a `/api/login`<br>2. Enviar email correcto con contraseña incorrecta<br>3. Recibir respuesta JSON |
| **Resultado esperado** | `{ success: false, message: "Credenciales incorrectas" }` |
| **Resultado obtenido** | `{ success: false, message: "Credenciales incorrectas" }` |
| **Estado** | ✅ APROBADO |
| **Observaciones** | El sistema rechaza correctamente las credenciales inválidas. El mensaje de error es genérico ("Credenciales incorrectas"), siguiendo la buena práctica de no revelar qué campo específico está mal |

---

#### CP-03: Login con email no registrado

| Campo | Detalle |
|-------|---------|
| **ID del caso** | CP-03 |
| **Descripción** | Verificar que el sistema rechace el inicio de sesión cuando el email no está registrado |
| **Precondiciones** | El email `noexiste@test.com` no debe existir en la base de datos |
| **Datos de entrada** | email: `noexiste@test.com`, password: `1234` |
| **Pasos de ejecución** | 1. Enviar petición POST a `/api/login`<br>2. Enviar email inexistente con cualquier contraseña<br>3. Recibir respuesta JSON |
| **Resultado esperado** | `{ success: false, message: "Credenciales incorrectas" }` |
| **Resultado obtenido** | `{ success: false, message: "Credenciales incorrectas" }` |
| **Estado** | ✅ APROBADO |
| **Observaciones** | El sistema maneja correctamente el caso de usuario inexistente |

---

#### CP-04: Login con campos vacíos

| Campo | Detalle |
|-------|---------|
| **ID del caso** | CP-04 |
| **Descripción** | Verificar que el sistema rechace el inicio de sesión cuando se envían campos vacíos |
| **Precondiciones** | No requiere precondiciones especiales |
| **Datos de entrada** | email: `""`, password: `""` |
| **Pasos de ejecución** | 1. Enviar petición POST a `/api/login`<br>2. Enviar email y contraseña vacíos<br>3. Recibir respuesta JSON |
| **Resultado esperado** | `{ success: false, message: "Credenciales incorrectas" }` |
| **Resultado obtenido** | `{ success: false, message: "Credenciales incorrectas" }` |
| **Estado** | ✅ APROBADO |
| **Observaciones** | El sistema rechaza correctamente las credenciales vacías |

---

### Módulo de Tareas

#### CP-05: Listar tareas del usuario

| Campo | Detalle |
|-------|---------|
| **ID del caso** | CP-05 |
| **Descripción** | Verificar que el sistema retorne la lista de tareas del usuario autenticado |
| **Precondiciones** | El usuario debe tener tareas registradas en la base de datos |
| **Datos de entrada** | userId: `1` |
| **Pasos de ejecución** | 1. Enviar petición GET a `/api/tareas?userId=1`<br>2. Recibir lista de tareas |
| **Resultado esperado** | Array de objetos tarea con al menos 2 elementos |
| **Resultado obtenido** | 3 tareas encontradas (Testtt, Estudiar Node.js, Comprar mercado) |
| **Estado** | ✅ APROBADO |
| **Observaciones** | Las tareas se listan correctamente con todos sus campos |

---

#### CP-06: Crear tarea nueva

| Campo | Detalle |
|-------|---------|
| **ID del caso** | CP-06 |
| **Descripción** | Verificar que el sistema permita crear una nueva tarea con datos válidos |
| **Precondiciones** | El usuario debe estar autenticado |
| **Datos de entrada** | titulo: "Preparar exposición de pruebas de software", descripcion: "Crear diapositivas y ejemplos prácticos", categoria: "academica", prioridad: "alta", userId: 1 |
| **Pasos de ejecución** | 1. Enviar petición POST a `/api/tareas`<br>2. Enviar datos de la nueva tarea<br>3. Recibir confirmación |
| **Resultado esperado** | `{ success: true, task: { ... } }` |
| **Resultado obtenido** | `{ success: true, task: { id: 4, titulo: "...", estado: "pendiente", ... } }` |
| **Estado** | ✅ APROBADO |
| **Observaciones** | La tarea se crea correctamente con estado inicial "pendiente" |

---

#### CP-07: Validar título obligatorio

| Campo | Detalle |
|-------|---------|
| **ID del caso** | CP-07 |
| **Descripción** | Verificar que el sistema valide que el título de la tarea no esté vacío |
| **Precondiciones** | No requiere precondiciones especiales |
| **Datos de entrada** | titulo: `""`, categoria: "personal", prioridad: "media", userId: 1 |
| **Pasos de ejecución** | 1. Enviar petición POST a `/api/tareas`<br>2. Enviar tarea con título vacío<br>3. Validar respuesta |
| **Resultado esperado** | El sistema debe rechazar la creación y devolver `{ success: false, message: "El título de la tarea es obligatorio" }` |
| **Resultado obtenido** | `{ success: false, message: "El título de la tarea es obligatorio" }` |
| **Estado** | ✅ APROBADO |
| **Observaciones** | La validación fue implementada correctamente. El sistema rechaza las tareas sin título con un mensaje claro |

---

#### CP-08: Validar título con solo espacios en blanco

| Campo | Detalle |
|-------|---------|
| **ID del caso** | CP-08 |
| **Descripción** | Verificar que el sistema rechace tareas cuyo título contenga solo espacios en blanco |
| **Precondiciones** | No requiere precondiciones especiales |
| **Datos de entrada** | titulo: `"   "`, categoria: "personal", prioridad: "alta", userId: 1 |
| **Pasos de ejecución** | 1. Enviar petición POST a `/api/tareas`<br>2. Enviar tarea con título de solo espacios<br>3. Validar respuesta |
| **Resultado esperado** | El sistema debe rechazar la creación porque el título no tiene contenido real |
| **Resultado obtenido** | Rechazado correctamente: `{ success: false, message: "El título de la tarea es obligatorio" }` |
| **Estado** | ✅ APROBADO |
| **Observaciones** | La validación con `trim()` detecta correctamente los títulos que solo contienen espacios |

---

#### CP-09: Editar estado de tarea

| Campo | Detalle |
|-------|---------|
| **ID del caso** | CP-09 |
| **Descripción** | Verificar que el sistema permita modificar el estado de una tarea existente |
| **Precondiciones** | La tarea con ID 1 debe existir en la base de datos |
| **Datos de entrada** | id: `1`, estado: `"completada"` |
| **Pasos de ejecución** | 1. Enviar petición PUT a `/api/tareas/1`<br>2. Enviar el nuevo estado<br>3. Recibir confirmación |
| **Resultado esperado** | `{ success: true, task: { estado: "completada", ... } }` |
| **Resultado obtenido** | `{ success: true, task: { ... } }` |
| **Estado** | ✅ APROBADO |
| **Observaciones** | La tarea se actualiza correctamente con los nuevos valores |

---

#### CP-10: Eliminar tarea existente

| Campo | Detalle |
|-------|---------|
| **ID del caso** | CP-10 |
| **Descripción** | Verificar que el sistema permita eliminar una tarea existente |
| **Precondiciones** | La tarea con ID 3 debe existir en la base de datos |
| **Datos de entrada** | id: `3` |
| **Pasos de ejecución** | 1. Enviar petición DELETE a `/api/tareas/3`<br>2. Recibir confirmación de eliminación |
| **Resultado esperado** | `{ success: true }` |
| **Resultado obtenido** | `{ success: true }` |
| **Estado** | ✅ APROBADO |
| **Observaciones** | La tarea se elimina correctamente del sistema |

---

#### CP-11: Eliminar tarea inexistente

| Campo | Detalle |
|-------|---------|
| **ID del caso** | CP-11 |
| **Descripción** | Verificar que el sistema maneje correctamente la eliminación de una tarea que no existe |
| **Precondiciones** | No debe existir una tarea con ID 999 |
| **Datos de entrada** | id: `999` |
| **Pasos de ejecución** | 1. Enviar petición DELETE a `/api/tareas/999`<br>2. Recibir respuesta |
| **Resultado esperado** | `{ success: false, message: "Tarea no encontrada" }` |
| **Resultado obtenido** | `{ success: false, message: "Tarea no encontrada" }` |
| **Estado** | ✅ APROBADO |
| **Observaciones** | El sistema maneja correctamente el caso de ID inexistente |

---

### Módulo de Dashboard

#### CP-12: Visualizar dashboard de estadísticas

| Campo | Detalle |
|-------|---------|
| **ID del caso** | CP-12 |
| **Descripción** | Verificar que el dashboard retorne las estadísticas correctas del usuario |
| **Precondiciones** | El usuario debe tener tareas registradas con diferentes estados y categorías |
| **Datos de entrada** | userId: `1` |
| **Pasos de ejecución** | 1. Enviar petición GET a `/api/dashboard?userId=1`<br>2. Recibir objeto con estadísticas |
| **Resultado esperado** | Objeto con total, pendientes, enProgreso, completadas, academicas, personales |
| **Resultado obtenido** | `{ total: 3, pendientes: 1, enProgreso: 1, completadas: 1, academicas: 2, personales: 1 }` |
| **Estado** | ✅ APROBADO |
| **Observaciones** | El dashboard refleja correctamente el estado actual de las tareas del usuario |

---

## CRONOGRAMA DE PRUEBAS

| Actividad | Fecha | Responsable |
|-----------|-------|-------------|
| Diseño de casos de prueba | 28 de mayo de 2026 | Aprendiz ADSO |
| Preparación del entorno de pruebas | 29 de mayo de 2026 | Aprendiz ADSO |
| Ejecución de pruebas automatizadas | 30 de mayo de 2026 | Aprendiz ADSO |
| Documentación de resultados | 30 de mayo de 2026 | Aprendiz ADSO |
| Verificación y revisión final | 30 de mayo de 2026 | Aprendiz ADSO |

---

## RIESGOS Y CONTINGENCIAS

| Riesgo | Impacto | Probabilidad | Contingencia |
|--------|---------|-------------|--------------|
| El servidor backend no se inicia | Alto | Baja | Verificar que Node.js esté instalado y ejecutar `npm init` si faltan dependencias |
| La base de datos está corrupta o vacía | Medio | Baja | Eliminar `db.json` y reiniciar el servidor para regenerar datos por defecto |
| Puerto 3000 ocupado por otro servicio | Medio | Media | Cerrar el proceso que ocupa el puerto o cambiar el puerto en `server.js` |
| Error de conexión de red local | Bajo | Baja | Verificar firewall y configuración de localhost |

---

## CONCLUSIONES

1. **Funcionalidad general**: El sistema TaskManager superó satisfactoriamente los 12 casos de prueba diseñados, alcanzando un **100% de aprobación**. Todas las funcionalidades críticas operan según lo esperado.

2. **Módulo de Autenticación**: Todos los casos de prueba (CP-01 al CP-04) fueron aprobados. El sistema valida correctamente las credenciales de acceso, rechazando usuarios no registrados, contraseñas incorrectas y campos vacíos. Se destaca el uso de mensajes de error genéricos ("Credenciales incorrectas") como buena práctica de seguridad.

3. **Módulo de Tareas**: Los 7 casos de prueba (CP-05 al CP-11) fueron aprobados. Se implementaron y verificaron las validaciones de título obligatorio (CP-07) y detección de títulos con solo espacios en blanco (CP-08), cumpliendo con el requisito funcional RF-12. El CRUD completo (crear, listar, editar, eliminar) funciona correctamente, incluyendo el manejo de casos borde como IDs inexistentes.

4. **Módulo de Dashboard**: El módulo de estadísticas (CP-12) funciona correctamente y refleja en tiempo real el estado de las tareas del usuario.

5. **Calidad del software**: El sistema cumple con todos los requisitos funcionales evaluados y se encuentra en condiciones óptimas de uso para entornos de prueba, formación y producción básica.

---

## REFERENCIAS

- Componente formativo: "Las pruebas de software" - SENA
- Documentación del proyecto: `TaskManager - Documentación.md`
- Requisitos del proyecto: `TaskManager - Requisitos.md`
- Transcripción de la clase del instructor (30 de mayo de 2026)
- Guía de aprendizaje GA9-220501096-AA3

---

| Elaborado por | Fecha | Versión |
|--------------|-------|---------|
| Aprendiz ADSO - Grupo 3119752 | 30 de mayo de 2026 | 1.0 |
