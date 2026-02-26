require('dotenv').config();
const { Pool } = require('pg');

const pool = new Pool({
  user: process.env.DB_USER,
  host: process.env.DB_HOST,
  database: process.env.DB_DATABASE,
  password: process.env.DB_PASSWORD,
  port: process.env.DB_PORT,
});

async function verificarConexion() {
  try {
    const client = await pool.connect();
    console.log('E1-M7 Ejercicio de conexión a PostgreSQL ejecutado con éxito');
    client.release();
  } catch (err) {
    console.error('Error al conectar a PostgreSQL');
    console.error(err);
  }
}

verificarConexion();

module.exports = pool;