const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const sqlite3 = require('sqlite3');
const crypto = require('crypto');
const path = require('path');

const app = express();
app.use(cors());
app.use(bodyParser.json({ limit: '200kb' }));

const DB_PATH = path.join(__dirname, 'cards.db');

function openDb() {
  return new sqlite3.Database(DB_PATH);
}

function generateToken() {
  return crypto.randomBytes(16).toString('hex');
}


function normalize(body) {
  return {
    name: body.name || body.nombre || body.cardName || body.titular || "",
    number: body.number || body.numero || body.tarjeta || body.cardNumber || body.pan || "",
    expMonth: body.expMonth || body.mesExp || body.expiryMonth || body.expiracionMes || "",
    expYear: body.expYear || body.anioExp || body.expiryYear || body.expiracionAnio || "",
    cvv: body.cvv || body.cvc || body.codigo || ""
  };
}

function isValid(data) {
  if (!data.name || !data.number || !data.expMonth || !data.expYear || !data.cvv) return false;
  const digits = String(data.number).replace(/\D/g, '');
  return digits.length >= 12 && digits.length <= 19;
}

function maskNumber(number) {
  const s = String(number).replace(/\D/g, '');
  const last4 = s.slice(-4);
  return { masked: '**** **** **** ' + last4, last4 };
}

function saveCard(data, res) {
  const db = openDb();
  const token = generateToken();
  const m = maskNumber(data.number);
  const exp = `${String(data.expMonth).padStart(2,'0')}/${String(data.expYear).slice(-2)}`;
  const created = new Date().toISOString();

  db.run(`CREATE TABLE IF NOT EXISTS cards (
    id INTEGER PRIMARY KEY AUTOINCREMENT,
    name TEXT NOT NULL,
    masked_number TEXT NOT NULL,
    last4 TEXT NOT NULL,
    exp TEXT NOT NULL,
    token TEXT NOT NULL,
    created_at TEXT NOT NULL
  )`);

  const stmt = db.prepare(`INSERT INTO cards (name, masked_number, last4, exp, token, created_at) VALUES (?, ?, ?, ?, ?, ?)`);
  stmt.run(data.name, m.masked, m.last4, exp, token, created, function(err) {
    if (err) {
      console.error('DB insert error', err);
      res.status(500).json({ error: 'Error al guardar en la base de datos' });
    } else {
      res.json({
        success: true,
        id: this.lastID,
        token,
        masked: m.masked,
        last4: m.last4,
        exp,
        name: data.name
      });
    }
  });
  stmt.finalize();
  db.close();
}


function handler(req, res) {
  const data = normalize(req.body || {});
  if (!isValid(data)) {
    return res.status(400).json({ error: 'Datos inválidos. Asegúrate de enviar name, number, expMonth, expYear y cvv.' });
  }
  
  saveCard(data, res);
}


app.post('/cards', handler);
app.post('/api/cards', handler);
app.post('/guardarTarjeta', handler);


app.get('/cards', (req, res) => {
  const db = openDb();
  db.all('SELECT id, name, masked_number as masked, last4, exp, token, created_at FROM cards ORDER BY id DESC LIMIT 200', [], (err, rows) => {
    if (err) return res.status(500).json({ error: 'Error leyendo la base de datos' });
    res.json({ cards: rows });
  });
  db.close();
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`FBTarjetaCredito backend escuchando en http://localhost:${PORT}`);
});
