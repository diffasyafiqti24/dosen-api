const express = require('express');
const router = express.Router();
const db = require('../db');

/* GET semua dosen */
router.get('/', (req, res) => {
  db.query('SELECT * FROM dosen', (err, results) => {
    if (err) throw err;
    res.json(results);
  });
});

/* GET dosen by NIDN */
router.get('/:nidn', (req, res) => {
  db.query(
    'SELECT * FROM dosen WHERE nidn = ?',
    [req.params.nidn],
    (err, results) => {
      if (err) throw err;
      res.json(results[0]);
    }
  );
});

/* POST tambah dosen */
router.post('/', (req, res) => {
  const data = req.body;
  db.query('INSERT INTO dosen SET ?', data, (err) => {
    if (err) throw err;
    res.json({ message: 'Data dosen berhasil ditambahkan' });
  });
});

/* PUT update dosen */
router.put('/:nidn', (req, res) => {
  const data = req.body;
  db.query(
    'UPDATE dosen SET ? WHERE nidn = ?',
    [data, req.params.nidn],
    (err) => {
      if (err) throw err;
      res.json({ message: 'Data dosen berhasil diupdate' });
    }
  );
});

/* DELETE dosen */
router.delete('/:nidn', (req, res) => {
  db.query(
    'DELETE FROM dosen WHERE nidn = ?',
    [req.params.nidn],
    (err) => {
      if (err) throw err;
      res.json({ message: 'Data dosen berhasil dihapus' });
    }
  );
});

module.exports = router;
