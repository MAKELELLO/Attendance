// attendanceModel.js
const db = require('../db');

// Create new attendance record
const addAttendance = (attendanceData, callback) => {
  const { employeeName, employeeID, date, status } = attendanceData;
  const sql = 'INSERT INTO Attendance (employeeName, employeeID, date, status) VALUES (?, ?, ?, ?)';
  db.query(sql, [employeeName, employeeID, date, status], (err, result) => {
    if (err) {
      console.error('Error inserting attendance:', err);
      return callback(err, null);
    }
    callback(null, result);
  });
};

// Get all attendance records
const getAllAttendance = (callback) => {
  const sql = 'SELECT * FROM Attendance ORDER BY date DESC';
  db.query(sql, (err, results) => {
    if (err) {
      console.error('Error fetching attendance records:', err);
      return callback(err, null);
    }
    callback(null, results);
  });
};

// (Optional) Delete a record by ID — useful for bonus marks
const deleteAttendance = (id, callback) => {
  const sql = 'DELETE FROM Attendance WHERE id = ?';
  db.query(sql, [id], (err, result) => {
    if (err) {
      console.error('Error deleting attendance record:', err);
      return callback(err, null);
    }
    callback(null, result);
  });
};

module.exports = {
  addAttendance,
  getAllAttendance,
  deleteAttendance
};
