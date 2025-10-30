const express = require('express');
const router = express.Router();
const db = require('../db');

// ✅ Add attendance (POST)
router.post('/', (req, res) => {
  const { employeeName, employeeID, date, status } = req.body;
  const sql = 'INSERT INTO Attendance (employeeName, employeeID, date, status) VALUES (?, ?, ?, ?)';
  db.query(sql, [employeeName, employeeID, date, status], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Attendance added successfully!' });
  });
});

// ✅ Get all attendance (GET)
router.get('/', (req, res) => {
  const sql = 'SELECT * FROM Attendance ORDER BY date DESC';
  db.query(sql, (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// ✅ Search by name or ID (GET)
router.get('/search', (req, res) => {
  const { q } = req.query;
  const sql = `
    SELECT * FROM Attendance
    WHERE employeeName LIKE ? OR employeeID LIKE ?
    ORDER BY date DESC
  `;
  db.query(sql, [`%${q}%`, `%${q}%`], (err, results) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json(results);
  });
});

// ✅ Delete record (DELETE)
router.delete('/:id', (req, res) => {
  const { id } = req.params;
  const sql = 'DELETE FROM Attendance WHERE id = ?';
  db.query(sql, [id], (err, result) => {
    if (err) return res.status(500).json({ error: err.message });
    res.json({ message: 'Record deleted successfully!' });
  });
});

module.exports = router;
