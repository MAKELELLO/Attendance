import React, { useEffect, useState } from 'react';
import axios from 'axios';

const Attendance = () => {
  const [records, setRecords] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [formData, setFormData] = useState({
    employeeName: '',
    employeeID: '',
    date: '',
    status: ''
  });

  const BASE_URL = 'http://localhost:5000/api/attendance';

  // Fetch all attendance
  const loadAttendance = async () => {
    try {
      const response = await axios.get(BASE_URL);
      setRecords(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  useEffect(() => {
    loadAttendance();
  }, []);

  // Search
  const handleSearch = async () => {
    if (!searchTerm) {
      loadAttendance();
      return;
    }
    try {
      const response = await axios.get(`${BASE_URL}/search?q=${searchTerm}`);
      setRecords(response.data);
    } catch (error) {
      console.error(error);
    }
  };

  // Handle form input
  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  // Add attendance
  const handleAdd = async (e) => {
    e.preventDefault();
    try {
      await axios.post(BASE_URL, formData);
      setFormData({ employeeName: '', employeeID: '', date: '', status: '' });
      loadAttendance();
    } catch (error) {
      console.error(error);
    }
  };

  // Delete attendance
  const handleDelete = async (id) => {
    try {
      await axios.delete(`${BASE_URL}/${id}`);
      loadAttendance();
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div>
      <h2>Attendance Records</h2>

      {/* Search */}
      <input
        type="text"
        placeholder="Search by name or ID"
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
      />
      <button onClick={handleSearch}>Search</button>
      <button onClick={loadAttendance}>Reset</button>

      {/* Add attendance */}
      <form onSubmit={handleAdd} style={{ marginTop: '20px' }}>
        <input name="employeeName" placeholder="Name" value={formData.employeeName} onChange={handleChange} required />
        <input name="employeeID" placeholder="ID" value={formData.employeeID} onChange={handleChange} required />
        <input type="date" name="date" value={formData.date} onChange={handleChange} required />
        <select name="status" value={formData.status} onChange={handleChange} required>
          <option value="">Select Status</option>
          <option value="Present">Present</option>
          <option value="Absent">Absent</option>
        </select>
        <button type="submit">Add</button>
      </form>

      {/* Display records */}
      <table border="1" style={{ marginTop: '20px', width: '100%' }}>
        <thead>
          <tr>
            <th>Name</th>
            <th>ID</th>
            <th>Date</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {records.map((r) => (
            <tr key={r.id}>
              <td>{r.employeeName}</td>
              <td>{r.employeeID}</td>
              <td>{r.date}</td>
              <td>{r.status}</td>
              <td>
                <button onClick={() => handleDelete(r.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default Attendance;
