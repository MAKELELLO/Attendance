import React, { useEffect, useState } from "react";
import axios from "axios";

const AttendanceDashboard = () => {
  const [attendance, setAttendance] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  useEffect(() => {
    fetchAttendance();
  }, []);

  const fetchAttendance = async () => {
    const res = await axios.get("/api/attendance");
    setAttendance(res.data);
  };

  const handleSearch = async () => {
    const res = await axios.get(`/api/attendance/search?q=${searchQuery}`);
    setAttendance(res.data);
  };

  const handleDelete = async (id) => {
    await axios.delete(`/api/attendance/${id}`);
    fetchAttendance();
  };

  return (
    <div className="dashboard">
      <h2>Attendance Dashboard</h2>

      <div className="search-bar">
        <input
          type="text"
          placeholder="Search by name or ID"
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
        <button onClick={fetchAttendance}>Refresh</button>
      </div>

      <table>
        <thead>
          <tr>
            <th>ID</th>
            <th>Name</th>
            <th>Employee ID</th>
            <th>Date</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {attendance.map((item) => (
            <tr key={item.id}>
              <td>{item.id}</td>
              <td>{item.employeeName}</td>
              <td>{item.employeeID}</td>
              <td>{item.date}</td>
              <td>{item.status}</td>
              <td>
                <button onClick={() => handleDelete(item.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default AttendanceDashboard;
