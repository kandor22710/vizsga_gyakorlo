
const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
require('dotenv').config();

const app = express();

app.use(cors());
app.use(express.json());

// Adatbázis kapcsolat
const db = mysql.createConnection({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT
});

db.connect((err) => {
    if (err) {
        console.log('Adatbázis kapcsolódási hiba:', err);
        return;
    }

    console.log('Sikeres adatbázis kapcsolat!');
});

const PORT = 3000;

app.listen(PORT, () => {
    console.log(`Szerver fut: http://localhost:${PORT}`);
});

//Apik


app.get('/api/bolygok', (req, res) => {

    const sql = `
        SELECT *
        FROM bolygok b
        INNER JOIN bolygo_tipusok bt
        ON b.tipus_id = bt.tipus_id
    `;

    db.query(sql, (err, eredmeny) => {

        if (err) {
            return res.status(500).json({
                uzenet: 'Adatbázis lekérdezési hiba!'
            });
        }

        res.status(200).json(eredmeny);

    });

});



app.get('/api/bolygok', (req, res) => {

    const sql = `
        SELECT *
        FROM bolygok b
        INNER JOIN bolygo_tipusok bt
        ON b.tipus_id = bt.tipus_id
    `;

    db.query(sql, (err, eredmeny) => {

        if (err) {
            return res.status(500).json({
                uzenet: 'Adatbázis lekérdezési hiba!'
            });
        }

        res.status(200).json(eredmeny);

    });

});