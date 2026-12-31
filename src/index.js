const express = require('express');
const { Pool } = require('pg');

const app = express();
app.use(express.json());

const PORT = process.env.PORT || 3000;
const APP_NAME = process.env.APP_NAME || 'Clinica Odontologica';

const pool = new Pool({
  host: process.env.DB_HOST || 'db',
  port: process.env.DB_PORT || 5432,
  user: process.env.DB_USER || 'admin_odonto',
  password: process.env.DB_PASSWORD || 'secret123',
  database: process.env.DB_NAME || 'odontologia_db'
});

async function initDB() {
  try {
    await pool.query(`
      CREATE TABLE IF NOT EXISTS citas (
        id SERIAL PRIMARY KEY,
        paciente VARCHAR(100) NOT NULL,
        odontologo VARCHAR(100) NOT NULL,
        motivo VARCHAR(150) NOT NULL,
        fecha TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log('Base de datos inicializada correctamente.');
  } catch (err) {
    console.error('Error conectando a BD:', err.message);
  }
}

app.get('/', (req, res) => {
  res.json({
    sistema: APP_NAME,
    estado: 'Activo',
    endpoints: ['/citas (GET)', '/citas (POST)']
  });
});

app.get('/citas', async (req, res) => {
  const result = await pool.query('SELECT * FROM citas ORDER BY id DESC');
  res.json(result.rows);
});

app.post('/citas', async (req, res) => {
  const { paciente, odontologo, motivo } = req.body;
  const result = await pool.query(
    'INSERT INTO citas (paciente, odontologo, motivo) VALUES ($1, $2, $3) RETURNING *',
    [paciente, odontologo, motivo]
  );
  res.status(201).json(result.rows[0]);
});

app.listen(PORT, async () => {
  console.log(`${APP_NAME} escuchando en el puerto ${PORT}`);
  setTimeout(initDB, 3000);
});
