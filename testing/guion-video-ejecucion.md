# 🎬 GUIÓN PARA LA GRABACIÓN DE VIDEO
## Ejecución de Pruebas de Software - TaskManager

---

### Antes de grabar

Asegurate de tener abiertas DOS ventanas de terminal:
- **Terminal 1**: con el servidor ya corriendo (`node backend\server.js`)
- **Terminal 2**: con el comando listo para ejecutar (`node testing\run-tests.js`)

---

### 🎥 ESCENA 1 — Introducción (10 segundos)

**Lo que decís mirando a cámara o con el rostro en un recuadro:**

"Hola, mi nombre es [TU NOMBRE], aprendiz del programa Tecnólogo en Análisis y Desarrollo de Software, grupo 3119752. A continuación voy a presentar la ejecución de las pruebas de software correspondientes a la evidencia de desempeño Documentar pruebas de software, para el sistema TaskManager, un gestor de tareas personales y académicas."

---

### 🎥 ESCENA 2 — Mostrar el servidor funcionando (15 segundos)

**Mostrás la pantalla, señalando la Terminal 1 con el mouse:**

"Acá tengo el servidor del proyecto TaskManager corriendo en mi equipo local. Podemos ver que está activo en el puerto 3000, y que los tres módulos del sistema están disponibles: el módulo de Login, el módulo de Tareas y el módulo de Dashboard."

**Hacé un paneo con el mouse por los mensajes del servidor.**

---

### 🎥 ESCENA 3 — Mostrar el script de pruebas (15 segundos)

**Cambiás a la Terminal 2 y mostrás el comando:**

"En esta segunda terminal tengo el script de pruebas automatizadas. Este script fue diseñado siguiendo los lineamientos del componente formativo 'Las pruebas de software' del SENA. Contiene 12 casos de prueba que cubren los tres módulos funcionales del sistema."

**Presioná Enter para ejecutar, pero antes mostrá el archivo:**

"Voy a ejecutar las pruebas. Son 12 casos: 4 de autenticación, 7 del módulo de tareas y 1 del módulo de dashboard."

---

### 🎥 ESCENA 4 — Ejecutar las pruebas (30 segundos)

**Presioná Enter y mostrá cómo se ejecutan línea por línea:**

**Cuando aparezca el bloque de AUTENTICACIÓN, decís:**

"Acá comienzan las pruebas del módulo de Autenticación. La primera prueba es con credenciales válidas, usando el usuario de prueba maira@taskmanager.com con contraseña 1234. Como vemos, el resultado es success: true, la prueba fue aprobada."

**Cuando aparezca CP-02:**

"Ahora probamos con una contraseña incorrecta. El sistema rechaza el acceso correctamente y no revela cuál campo está mal, siguiendo buenas prácticas de ciberseguridad."

**Cuando aparezca CP-03:**

"Acá probamos con un email que no existe en la base de datos. El sistema también lo rechaza."

**Cuando aparezca CP-04:**

"Y finalmente probamos con campos vacíos. El sistema lo rechaza también."

---

### 🎥 ESCENA 5 — Pruebas del módulo Tareas (40 segundos)

**Cuando aparezcan los resultados del módulo Tareas:**

"Pasamos al módulo de Tareas. Acá tenemos 7 casos de prueba."

**CP-05 — Listar:**

"El caso 5 verifica que se puedan listar las tareas del usuario. El sistema encuentra 3 tareas, que son las que vienen por defecto en la base de datos."

**CP-06 — Crear:**

"El caso 6 crea una tarea nueva con datos válidos. Como vemos, el resultado es success: true, la tarea se crea correctamente."

**CP-07 — Validar título:**

"El caso 7 es muy importante. Verifica que el sistema no permita crear una tarea sin título. Originalmente esto no estaba validado, pero lo corregí como parte de la actividad. Ahora el sistema rechaza la tarea con el mensaje: 'El título de la tarea es obligatorio'."

**CP-08 — Espacios en blanco:**

"El caso 8 va más allá: verifica que tampoco se permitan títulos que contengan solo espacios en blanco. El sistema también lo rechaza, porque usamos la función trim() para limpiar el texto."

**CP-09 — Editar:**

"El caso 9 edita el estado de una tarea, cambiándola a completada. Funciona correctamente."

**CP-10 y CP-11 — Eliminar:**

"Los casos 10 y 11 verifican la eliminación de tareas. El caso 10 elimina una tarea existente y funciona bien. El caso 11 intenta eliminar una tarea que no existe y el sistema responde correctamente con 'Tarea no encontrada'."

---

### 🎥 ESCENA 6 — Dashboard (10 segundos)

**Cuando aparezca el resultado del Dashboard:**

"Finalmente, el caso 12 verifica el módulo de Dashboard. Acá podemos ver las estadísticas del usuario con los totales actualizados: 3 tareas, 1 pendiente y 1 completada."

---

### 🎥 ESCENA 7 — Resumen final y conclusión (20 segundos)

**Cuando aparezca el resumen, señalá con el mouse:**

"Y acá tenemos el resumen final de la ejecución: 12 casos diseñados, 12 casos ejecutados, 12 casos aprobados y 0 fallidos. Esto nos da un 100 por ciento de aprobación."

**Mirando a cámara o mostrando el rostro:**

"Con esto concluyo la ejecución de las pruebas de software del sistema TaskManager. Todas las funcionalidades críticas operan correctamente, incluyendo las validaciones de seguridad en el login y la nueva validación de título obligatorio en las tareas. Este video, junto con el plan de pruebas y el reporte de ejecución, conforman la evidencia de la actividad. Muchas gracias."

---

### 🎬 Tips de producción

| Elemento | Recomendación |
|----------|--------------|
| **Herramienta de grabación** | Usá la grabadora de pantalla de Windows (Win + G) o OBS Studio |
| **Formato** | MP4 (el instructor dijo que el formato es libre) |
| **Duración estimada** | 2 a 3 minutos |
| **Resolución** | 1920x1080 (full HD) |
| **Audio** | Hablá claro, sin apuro. Si te equivocás, repetí la frase y después editás |
| **Mouse** | Movelo lento y señalar resultados importantes |
| **Letra chica** | Si usás Windows, apretá Win + "+" (lupa) para acercar los resultados si es necesario |
