import React, { useState } from "react";
import axios from "axios";

const AttendanceForm = ({ onAdded }) => {
  const [employeeName, setEmployeeName] = useState("");
  const [employeeID, setEmployeeID] = useState("");
  const [date, setDate] = useState("");
  const [status, setStatus] = useState("Present");

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post("http://localhost:5000/api/attendance", {
        employeeName,
        employeeID,
        date,
        status,
      });
      // Reset form
      setEmployeeName("");
      setEmployeeID("");
      setDate("");
      setStatus("Present");
      onAdded(); // Refresh dashboard
    } catch (err) {
      console.error("Error adding attendance:", err);
    }
  };

  return (
    <form onSubmit={handleSubmit} style={{ marginBottom: "20px" }}>
      <input
        type="text"
        placeholder="Employee Name"
        value={employeeName}
        onChange={(e) => setEmployeeName(e.target.value)}
        required
      />
      <input
        type="text"
        placeholder="Employee ID"
        value={employeeID}
        onChange={(e) => setEmployeeID(e.target.value)}
        required
      />
      <input
        type="date"
        value={date}
        onChange={(e) => setDate(e.target.value)}
        required
      />
      <select value={status} onChange={(e) => setStatus(e.target.value)}>
        <option>Present</option>
        <option>Absent</option>
        <option>Leave</option>
      </select>
      <button type="submit">Add Attendance</button>
    </form>
  );
};

export default AttendanceForm;
