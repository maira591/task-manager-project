require('dotenv').config();

const app = require('./app');
const { initDatabase } = require('./config/database');

const PORT = process.env.PORT || 3000;

async function start() {
  try {
    await initDatabase();
    console.log('[DB] Base de datos inicializada');

    app.listen(PORT, () => {
      console.log('=========================================');
      console.log('  TASKMANAGER API v2 - ACTIVO');
      console.log('=========================================');
      console.log(`  URL: http://localhost:${PORT}`);
      console.log('  Backend: Express + SQLite + JWT');
      console.log('  Módulos:');
      console.log('    ✓ Autenticación (JWT)');
      console.log('    ✓ Tareas (CRUD + filtros)');
      console.log('    ✓ Categorías (CRUD + unicidad)');
      console.log('=========================================');
    });
  } catch (err) {
    console.error('[FATAL] Error al iniciar:', err);
    process.exit(1);
  }
}

start();
