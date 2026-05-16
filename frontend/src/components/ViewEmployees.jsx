import React, { useState } from 'react';

function ViewEmployees({ employees, onEdit, onDelete, searchTerm, setSearchTerm, filterDept, setFilterDept }) {
  const [viewMode, setViewMode] = useState('table');

  const departments = [...new Set(employees.map(emp => emp.department))];

  return (
    <div className="view-employees">
      <div className="controls">
        <input 
          type="text" 
          placeholder="Search by name..." 
          value={searchTerm} 
          onChange={(e) => setSearchTerm(e.target.value)} 
        />
        <select value={filterDept} onChange={(e) => setFilterDept(e.target.value)}>
          <option value="">All Departments</option>
          {departments.map(dept => <option key={dept} value={dept}>{dept}</option>)}
        </select>
        <button onClick={() => setViewMode(viewMode === 'table' ? 'card' : 'table')}>
          Switch to {viewMode === 'table' ? 'Card' : 'Table'} View
        </button>
      </div>
      {viewMode === 'table' ? (
        <table>
          <thead>
            <tr>
              <th>ID</th>
              <th>Name</th>
              <th>Email</th>
              <th>Phone</th>
              <th>Department</th>
              <th>Designation</th>
              <th>Salary</th>
              <th>Date of Joining</th>
              <th>Actions</th>
            </tr>
          </thead>
          <tbody>
            {employees.map(emp => (
              <tr key={emp._id}>
                <td>{emp.employeeId}</td>
                <td>{emp.name}</td>
                <td>{emp.email}</td>
                <td>{emp.phone}</td>
                <td>{emp.department}</td>
                <td>{emp.designation}</td>
                <td>{emp.salary}</td>
                <td>{new Date(emp.dateOfJoining).toLocaleDateString()}</td>
                <td>
                  <button onClick={() => onEdit(emp)}>Edit</button>
                  <button onClick={() => onDelete(emp._id)}>Delete</button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      ) : (
        <div className="card-container">
          {employees.map(emp => (
            <div key={emp._id} className="employee-card">
              <h3>{emp.name}</h3>
              <p>ID: {emp.employeeId}</p>
              <p>Email: {emp.email}</p>
              <p>Phone: {emp.phone}</p>
              <p>Department: {emp.department}</p>
              <p>Designation: {emp.designation}</p>
              <p>Salary: {emp.salary}</p>
              <p>Joined: {new Date(emp.dateOfJoining).toLocaleDateString()}</p>
              <div className="actions">
                <button onClick={() => onEdit(emp)}>Edit</button>
                <button onClick={() => onDelete(emp._id)}>Delete</button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

export default ViewEmployees;