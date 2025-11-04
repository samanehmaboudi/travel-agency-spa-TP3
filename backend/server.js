// backend/server.js
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const dotenv = require('dotenv');
const bodyParser = require('body-parser');

dotenv.config();

const app = express();
const port = process.env.PORT || 3000;

// CORS
app.use(cors({
    origin: process.env.CORS_ORIGIN || 'http://localhost:8080',
    credentials: true
}));

app.use(bodyParser.json());

// Connexion MySQL
const pool = mysql.createPool({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3307,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || 'root',
    database: process.env.DB_NAME || 'travel_agency',
    waitForConnections: true,
    connectionLimit: 10,
    queueLimit: 0
});

pool.getConnection((err, connection) => {
    if (err) {
        console.error('Erreur MySQL:', err.message);
        process.exit(1);
    }
    console.log('Connecté à MySQL (travel_agency)');
    connection.release();
});

// === ROUTES CRUD ===

// GET tous
app.get('/api/packages', (req, res) => {
    pool.query('SELECT * FROM packages ORDER BY id DESC', (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.json(results);
    });
});

// GET un
app.get('/api/packages/:id', (req, res) => {
    const id = parseInt(req.params.id);
    pool.query('SELECT * FROM packages WHERE id = ?', [id], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.length === 0) return res.status(404).json({ error: 'Non trouvé' });
        res.json(results[0]);
    });
});

// POST
app.post('/api/packages', (req, res) => {
    const { name, description, price, image, category, currency = 'CAD' } = req.body;
    if (!name || !description || !price || !image || !category) {
        return res.status(400).json({ error: 'Tous les champs sont requis' });
    }
    const query = `
        INSERT INTO packages (name, description, price, image, category, currency) 
        VALUES (?, ?, ?, ?, ?, ?)
    `;
    pool.query(query, [name, description, price, image, category, currency], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        res.status(201).json({ id: results.insertId, ...req.body });
    });
});

// PUT
app.put('/api/packages/:id', (req, res) => {
    const id = parseInt(req.params.id);
    const { name, description, price, image, category, currency = 'CAD' } = req.body;
    if (!name || !description || !price || !image || !category) {
        return res.status(400).json({ error: 'Tous les champs sont requis' });
    }
    const query = `
        UPDATE packages 
        SET name = ?, description = ?, price = ?, image = ?, category = ?, currency = ?, updated_at = NOW()
        WHERE id = ?
    `;
    pool.query(query, [name, description, price, image, category, currency, id], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.affectedRows === 0) return res.status(404).json({ error: 'Non trouvé' });
        res.json({ id, ...req.body });
    });
});

// DELETE
app.delete('/api/packages/:id', (req, res) => {
    const id = parseInt(req.params.id);
    pool.query('DELETE FROM packages WHERE id = ?', [id], (err, results) => {
        if (err) return res.status(500).json({ error: err.message });
        if (results.affectedRows === 0) return res.status(404).json({ error: 'Non trouvé' });
        res.json({ message: 'Forfait supprimé' });
    });
});

// Démarrage
app.listen(port, () => {
    console.log(`API sur http://localhost:${port}`);
    console.log(`Frontend autorisé: ${process.env.CORS_ORIGIN || 'http://localhost:8080'}`);
});