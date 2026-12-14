const express = require('express');
const path = require('node:path');
const db = require('./db');

const app = express();
app.use(express.json());

app.use(express.static(path.join(__dirname, 'public')));

app.get('/api/productos', async (req, res) => {
  try {
    const [productos] = await db.query(
      'SELECT id, nombre, stock FROM productos ORDER BY id'
    );

    res.json(productos);
  } catch (error) {
    console.error('Error al consultar productos:', error.message);
    res.status(500).json({ error: 'No se pudieron consultar los productos' });
  }
});

app.post('/api/productos', async (req, res) => {
  const nombre = typeof req.body?.nombre === 'string'
    ? req.body.nombre.trim()
    : '';

  if (nombre.length === 0 || nombre.length > 100) {
    return res.status(400).json({
      error: 'El nombre debe tener entre 1 y 100 caracteres.',
    });
  }

  try {
    const [resultado] = await db.execute(
      'INSERT INTO productos (nombre) VALUES (?)',
      [nombre]
    );

    res.status(201).json({ id: resultado.insertId, nombre, stock: 0 });
  } catch (error) {
    console.error('Error al registrar el producto:', error.message);
    res.status(500).json({ error: 'No se pudo registrar el producto.' });
  }
});

app.get('/api/trabajadores', async (req, res) => {
  try {
    const [trabajadores] = await db.query(
      'SELECT id, nombre FROM trabajadores ORDER BY id'
    );

    res.json(trabajadores);
  } catch (error) {
    console.error('Error al consultar trabajadores:', error.message);
    res.status(500).json({ error: 'No se pudieron consultar los trabajadores.' });
  }
});

app.post('/api/trabajadores', async (req, res) => {
  const nombre = typeof req.body?.nombre === 'string'
    ? req.body.nombre.trim()
    : '';

  if (nombre.length === 0 || nombre.length > 100) {
    return res.status(400).json({
      error: 'El nombre debe tener entre 1 y 100 caracteres.',
    });
  }

  try {
    const [resultado] = await db.execute(
      'INSERT INTO trabajadores (nombre) VALUES (?)',
      [nombre]
    );

    res.status(201).json({ id: resultado.insertId, nombre });
  } catch (error) {
    console.error('Error al registrar el trabajador:', error.message);
    res.status(500).json({ error: 'No se pudo registrar el trabajador.' });
  }
});

app.listen(3000, () => {
  console.log('StockClaro está disponible en http://localhost:3000');
});