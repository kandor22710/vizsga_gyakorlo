
const db = require('../config/database');

const getZenekarok = (req, res) => {
    const sql = 'SELECT * FROM zenekarok';

    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).send(err);
        }

        res.status(200).json(result);
    });
};

const addZenekar = (req, res) => {
    const { nev, stilus_id, orszag, varos, aktiv_evek, tagok, legsikeresebb_album, kep_url } = req.body;

    if (!nev || !stilus_id || !orszag || !varos || !aktiv_evek || !tagok || !legsikeresebb_album || !kep_url) {
        return res.status(400).send('Hiányos adatok.');
    }

    const sql = 'INSERT INTO zenekarok (nev, stilus_id, orszag, varos, aktiv_evek, tagok, legsikeresebb_album, kep_url) VALUES (?, ?, ?, ?, ?, ?, ?, ?)';

    db.query(sql, [nev, stilus_id, orszag, varos, aktiv_evek, tagok, legsikeresebb_album, kep_url], (err, result) => {
        if (err) {
            return res.status(500).send(err);
        }

        res.status(201).json({ id: result.insertId });
    });
};
const getStilusok = (req, res) => {
    const sql = 'SELECT * FROM stilusok';

    db.query(sql, (err, result) => {
        if (err) {
            return res.status(500).send(err);
        }

        res.status(200).json(result);
    });
};

module.exports = {
    getZenekarok,
    addZenekar,
    getStilusok
};
