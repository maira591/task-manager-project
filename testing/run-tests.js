// =====================================================
// SCRIPT DE PRUEBAS AUTOMATIZADAS - TASKMANAGER v2
// =====================================================
// Ejecutar con: node run-tests.js
// Requiere: servidor Node.js en http://localhost:3000
// API v2: Express + SQLite + JWT + bcryptjs
// =====================================================

const BASE_URL = 'http://localhost:3000/api';

let results = [];
let passed = 0;
let failed = 0;
let testCount = 0;

let token = null;                // Token JWT del usuario de prueba
let createdTaskIds = [];         // IDs de tareas creadas durante la prueba
let createdCategoryIds = [];     // IDs de categorías creadas durante la prueba

// ---- UTILIDADES ----

async function api(method, path, data = null, useAuth = false) {
  const opts = {
    method,
    headers: { 'Content-Type': 'application/json' }
  };
  if (useAuth && token) {
    opts.headers['Authorization'] = `Bearer ${token}`;
  }
  if (data) opts.body = JSON.stringify(data);
  const res = await fetch(`${BASE_URL}${path}`, opts);
  return res.json();
}

function printHeader(text) {
  const line = '━'.repeat(65);
  console.log(`\n  ${line}`);
  console.log(`  ${text}`);
  console.log(`  ${line}\n`);
}

function testcase(id, desc, expected, actual, state) {
  testCount++;
  const icon = state === 'APROBADO' ? '✅' : '❌';
  const label = state === 'APROBADO' ? 'APROBADO' : 'FALLIDO';

  console.log(`  ${icon}  ${id}  ${desc}`);
  console.log(`       Esperado: ${expected}`);
  console.log(`       Obtenido: ${actual}`);
  console.log(`       Estado:   ${label}\n`);

  results.push({ id, desc, expected, actual, state });
  if (state === 'APROBADO') passed++;
  else failed++;
}

function printSummary() {
  const total = results.length;
  const barWidth = 30;
  const ok = Math.round((passed / total) * barWidth);
  const bar = '█'.repeat(ok) + '░'.repeat(barWidth - ok);
  const pct = ((passed / total) * 100).toFixed(1);

  console.log(`  ${'═'.repeat(50)}`);
  console.log('  📊  RESUMEN DE EJECUCIÓN');
  console.log(`  ${'═'.repeat(50)}`);
  console.log(`  Total casos diseñados:   ${total}`);
  console.log(`  Total casos ejecutados:  ${total}`);
  console.log(`  ${'✅'.padEnd(3)} Aprobados:            ${passed}`);
  console.log(`  ${'❌'.padEnd(3)} Fallidos:             ${failed}`);
  console.log(`  ${'📌'.padEnd(3)} Observaciones:        0`);
  console.log(`  ${'═'.repeat(50)}`);
  console.log(`  Progreso: ${bar}  ${pct}%`);
  console.log(`  ${'═'.repeat(50)}\n`);
}

function printFinalTable() {
  console.log('  DETALLE COMPLETO DE CASOS:\n');
  const sep = '  ' + '─'.repeat(78);
  console.log(sep);
  console.log(`  │ ID     │ Descripción               │ Resultado          │ Estado     │`);
  console.log(sep);
  results.forEach(r => {
    const icon = r.state === 'APROBADO' ? '✅' : '❌';
    const id = r.id.padEnd(6);
    const desc = r.desc.substring(0, 26).padEnd(26);
    const exp = r.expected.substring(0, 18).padEnd(18);
    console.log(`  │ ${id} │ ${desc} │ ${exp} │ ${icon} ${r.state.padEnd(8)} │`);
  });
  console.log(sep);
}

// ---- PRUEBAS ----

async function runTests() {
  console.log('\n');
  console.log('  ╔══════════════════════════════════════════════════════╗');
  console.log('  ║      EJECUCIÓN DE PRUEBAS DE SOFTWARE              ║');
  console.log('  ║           TASKMANAGER v2 - SISTEMA DE GESTIÓN      ║');
  console.log('  ╚══════════════════════════════════════════════════════╝');

  // Crear un usuario de prueba único para no interferir con datos existentes
  const testEmail = `pruebas_${Date.now()}@taskmanager.com`;
  let res = await api('POST', '/auth/register', {
    name: 'Usuario de Prueba', email: testEmail, password: '1234'
  });
  token = res.success && res.data ? res.data.token : null;
  console.log(`  🧪  Usuario de prueba: ${testEmail}\n`);

  // =============================================
  // MÓDULO: AUTENTICACIÓN
  // =============================================
  printHeader('MÓDULO 1: AUTENTICACIÓN (JWT)');

  // CP-01
  res = await api('POST', '/auth/login', {
    email: testEmail, password: '1234'
  });
  testcase('CP-01', 'Login con credenciales correctas',
    'success: true', `success: ${res.success}`,
    res.success ? 'APROBADO' : 'FALLIDO');

  // CP-02
  res = await api('POST', '/auth/login', {
    email: testEmail, password: '0000'
  });
  testcase('CP-02', 'Login con contraseña incorrecta',
    'success: false', `success: ${res.success}`,
    !res.success ? 'APROBADO' : 'FALLIDO');

  // CP-03
  res = await api('POST', '/auth/login', {
    email: 'noexiste@test.com', password: '1234'
  });
  testcase('CP-03', 'Login con email no registrado',
    'success: false', `success: ${res.success}`,
    !res.success ? 'APROBADO' : 'FALLIDO');

  // CP-04
  res = await api('POST', '/auth/login', {
    email: '', password: ''
  });
  testcase('CP-04', 'Login con campos vacíos',
    'success: false', `success: ${res.success}`,
    !res.success ? 'APROBADO' : 'FALLIDO');

  // CP-05: Registro (ya realizado para crear el usuario de prueba)
  testcase('CP-05', 'Registro de usuario nuevo',
    'success: true', `success: ${Boolean(token)} (token generado)`,
    token ? 'APROBADO' : 'FALLIDO');

  // =============================================
  // MÓDULO: CATEGORÍAS
  // =============================================
  printHeader('MÓDULO 2: CATEGORÍAS (CRUD)');

  // CP-06: Listar categorías
  res = await api('GET', '/categories', null, true);
  const categories = res.success && Array.isArray(res.data) ? res.data : [];
  testcase('CP-06', 'Listar categorías del usuario autenticado',
    'success: true', `success: ${res.success} (${categories.length} categorías)`,
    res.success ? 'APROBADO' : 'FALLIDO');

  // CP-07: Crear categoría con datos válidos
  res = await api('POST', '/categories', { name: 'Académica', color: '#4CAF50' }, true);
  const createdCategoryId = res.success && res.data ? res.data.id : null;
  if (createdCategoryId) createdCategoryIds.push(createdCategoryId);
  testcase('CP-07', 'Crear categoría nueva con datos válidos',
    'success: true', `success: ${res.success} (ID: ${createdCategoryId})`,
    res.success ? 'APROBADO' : 'FALLIDO');

  // CP-08: Validar nombre obligatorio
  res = await api('POST', '/categories', { name: '' }, true);
  testcase('CP-08', 'Validar nombre de categoría obligatorio',
    'success: false', `success: ${res.success} - "${res.error}"`,
    !res.success ? 'APROBADO' : 'FALLIDO');

  // CP-09: Validar categoría duplicada
  res = await api('POST', '/categories', { name: 'Académica' }, true);
  testcase('CP-09', 'Validar nombre de categoría duplicado',
    'success: false', `success: ${res.success} - "${res.error}"`,
    !res.success ? 'APROBADO' : 'FALLIDO');

  // CP-10: Editar categoría existente
  res = await api('PUT', `/categories/${createdCategoryId}`, { color: '#2196F3' }, true);
  testcase('CP-10', 'Editar categoría existente',
    'success: true', `success: ${res.success}`,
    res.success ? 'APROBADO' : 'FALLIDO');

  // =============================================
  // MÓDULO: TAREAS
  // =============================================
  printHeader('MÓDULO 3: TAREAS (CRUD)');

  // CP-11: Listar tareas
  res = await api('GET', '/tasks', null, true);
  const tasks = res.success && Array.isArray(res.data) ? res.data : [];
  testcase('CP-11', 'Listar todas las tareas del usuario autenticado',
    'success: true', `success: ${res.success} (${tasks.length} tareas)`,
    res.success ? 'APROBADO' : 'FALLIDO');

  // CP-12: Crear tarea con datos válidos
  res = await api('POST', '/tasks', {
    title: 'Preparar exposición de pruebas de software',
    description: 'Crear diapositivas y ejemplos prácticos',
    category_id: createdCategoryId, priority: 'high'
  }, true);
  const createdTaskId = res.success && res.data ? res.data.id : null;
  if (createdTaskId) createdTaskIds.push(createdTaskId);
  testcase('CP-12', 'Crear tarea nueva con datos válidos',
    'success: true', `success: ${res.success} (ID: ${createdTaskId})`,
    res.success ? 'APROBADO' : 'FALLIDO');

  // CP-13: Validar título vacío
  res = await api('POST', '/tasks', {
    title: '', description: 'Tarea sin título',
    category_id: createdCategoryId, priority: 'medium'
  }, true);
  testcase('CP-13', 'Validar título obligatorio (vacío)',
    'success: false', `success: ${res.success} - "${res.error}"`,
    !res.success ? 'APROBADO' : 'FALLIDO');

  // CP-14: Validar título con solo espacios
  res = await api('POST', '/tasks', {
    title: '   ', description: 'Solo espacios',
    category_id: createdCategoryId, priority: 'high'
  }, true);
  testcase('CP-14', 'Validar título con solo espacios en blanco',
    'success: false', `success: ${res.success} - "${res.error}"`,
    !res.success ? 'APROBADO' : 'FALLIDO');

  // CP-15: Validar categoría obligatoria
  res = await api('POST', '/tasks', {
    title: 'Tarea sin categoría', priority: 'medium'
  }, true);
  testcase('CP-15', 'Validar categoría obligatoria en tareas',
    'success: false', `success: ${res.success} - "${res.error}"`,
    !res.success ? 'APROBADO' : 'FALLIDO');

  // CP-16: Editar estado de tarea existente
  res = await api('PUT', `/tasks/${createdTaskId}`, { status: 'completed' }, true);
  testcase('CP-16', 'Editar estado de tarea a completada',
    'success: true', `success: ${res.success}`,
    res.success ? 'APROBADO' : 'FALLIDO');

  // CP-17: Crear tarea temporal y eliminarla
  const tempTask = await api('POST', '/tasks', {
    title: 'Tarea temporal para prueba de eliminación',
    category_id: createdCategoryId, priority: 'low'
  }, true);
  const tempId = tempTask.success && tempTask.data ? tempTask.data.id : null;
  res = await api('DELETE', `/tasks/${tempId}`, null, true);
  testcase('CP-17', 'Eliminar tarea existente (creada para la prueba)',
    'success: true', `success: ${res.success}`,
    res.success ? 'APROBADO' : 'FALLIDO');

  // CP-18: Eliminar tarea inexistente
  res = await api('DELETE', '/tasks/999', null, true);
  testcase('CP-18', 'Eliminar tarea con ID inexistente',
    'success: false', `success: ${res.success} - "${res.error}"`,
    !res.success ? 'APROBADO' : 'FALLIDO');

  // =============================================
  // MÓDULO: SEGURIDAD, PERFIL Y RECORDATORIOS
  // =============================================
  printHeader('MÓDULO 4: SEGURIDAD, PERFIL Y RECORDATORIOS');

  // CP-19: Acceso a recurso protegido sin token
  res = await api('GET', '/tasks', null, false);
  testcase('CP-19', 'Acceso a tareas sin token JWT',
    'success: false', `success: ${res.success} - "${res.error || 'sin token'}"`,
    !res.success ? 'APROBADO' : 'FALLIDO');

  // CP-20: Acceso a recurso protegido con token inválido
  const optsInv = {
    method: 'GET',
    headers: { Authorization: 'Bearer token-invalido' }
  };
  const resInv = await fetch(`${BASE_URL}/tasks`, optsInv);
  const bodyInv = await resInv.json();
  testcase('CP-20', 'Acceso a tareas con token inválido',
    'success: false', `success: ${bodyInv.success} - "${bodyInv.error || 'token inválido'}"`,
    !bodyInv.success ? 'APROBADO' : 'FALLIDO');

  // CP-21: Obtener perfil del usuario autenticado
  res = await api('GET', '/auth/profile', null, true);
  testcase('CP-21', 'Obtener perfil del usuario autenticado',
    'success: true', `success: ${res.success} - "${res.data && res.data.email}"`,
    res.success ? 'APROBADO' : 'FALLIDO');

  // CP-22: Consultar recordatorios de tareas
  res = await api('GET', '/tasks/reminders', null, true);
  testcase('CP-22', 'Consultar recordatorios de tareas (API v2)',
    'success: true', `success: ${res.success}`,
    res.success ? 'APROBADO' : 'FALLIDO');

  // =============================================
  // LIMPIEZA
  // =============================================
  console.log(`\n  ${'═'.repeat(50)}`);
  console.log('  🧹  LIMPIEZA DE DATOS DE PRUEBA');
  console.log(`  ${'═'.repeat(50)}`);

  // Eliminar tareas creadas durante la prueba
  for (const id of createdTaskIds) {
    await api('DELETE', `/tasks/${id}`, null, true);
  }
  console.log(`  ✅  ${createdTaskIds.length} tarea(s) de prueba eliminada(s).`);

  // Eliminar categorías creadas durante la prueba
  for (const id of createdCategoryIds) {
    await api('DELETE', `/categories/${id}`, null, true);
  }
  console.log(`  ✅  ${createdCategoryIds.length} categoría(s) de prueba eliminada(s).`);
  console.log('  🧹  Estado original restaurado correctamente.\n');

  // =============================================
  // RESUMEN
  // =============================================
  printSummary();
  printFinalTable();
}

runTests().catch(err => {
  console.error('\n  ❌ ERROR:', err.message);
  console.log('\n  ¿El servidor está corriendo? Ejecute primero: node backend/server.js\n');
});
