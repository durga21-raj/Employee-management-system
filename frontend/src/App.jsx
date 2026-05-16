import React, { useState, useEffect } from 'react';
import axios from 'axios';
import './App.css';

function App() {
  const [employees, setEmployees] = useState([]);
  const [currentView, setCurrentView] = useState('view');
  const [editingEmployee, setEditingEmployee] = useState(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterDept, setFilterDept] = useState('');

  useEffect(() => {
    fetchEmployees();
  }, []);

  const fetchEmployees = async () => {
    try {
      const response = await axios.get('http://localhost:5000/api/employees');
      setEmployees(response.data);
    } catch (error) {
      console.error('Error fetching employees:', error);
    }
  };

  const addEmployee = async (employee) => {
    try {
      await axios.post('http://localhost:5000/api/employees', employee);
      fetchEmployees();
      setCurrentView('view');
    } catch (error) {
      console.error('Error adding employee:', error);
    }
  };

  const updateEmployee = async (id, employee) => {
    try {
      await axios.put(`http://localhost:5000/api/employees/${id}`, employee);
      fetchEmployees();
      setCurrentView('view');
      setEditingEmployee(null);
    } catch (error) {
      console.error('Error updating employee:', error);
    }
  };

  const deleteEmployee = async (id) => {
    if (window.confirm('Are you sure you want to delete this employee?')) {
      try {
        await axios.delete(`http://localhost:5000/api/employees/${id}`);
        fetchEmployees();
      } catch (error) {
        console.error('Error deleting employee:', error);
      }
    }
  };

  const filteredEmployees = employees.filter(emp => 
    emp.name.toLowerCase().includes(searchTerm.toLowerCase()) &&
    (filterDept === '' || emp.department === filterDept)
  );

  return (
    <div className="app">
      <h1>Employee Management System</h1>
      <nav>
        <button onClick={() => setCurrentView('view')}>View Employees</button>
        <button onClick={() => { setCurrentView('add'); setEditingEmployee(null); }}>Add Employee</button>
      </nav>
      {currentView === 'view' && (
        <ViewEmployees 
          employees={filteredEmployees} 
          onEdit={(emp) => { setEditingEmployee(emp); setCurrentView('add'); }} 
          onDelete={deleteEmployee}
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
          filterDept={filterDept}
          setFilterDept={setFilterDept}
        />
      )}
      {currentView === 'add' && (
        <EmployeeForm 
          employee={editingEmployee} 
          onSubmit={editingEmployee ? updateEmployee : addEmployee} 
          onCancel={() => setCurrentView('view')}
        />
      )}
    </div>
  );
}

export default App;