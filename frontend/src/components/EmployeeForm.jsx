import React, { useState, useEffect } from 'react';

function EmployeeForm({ employee, onSubmit, onCancel }) {
  const [formData, setFormData] = useState({
    employeeId: '',
    name: '',
    email: '',
    phone: '',
    department: '',
    designation: '',
    salary: '',
    dateOfJoining: ''
  });
  const [errors, setErrors] = useState({});

  useEffect(() => {
    if (employee) {
      setFormData({
        ...employee,
        dateOfJoining: employee.dateOfJoining ? employee.dateOfJoining.split('T')[0] : ''
      });
    }
  }, [employee]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const validate = () => {
    const newErrors = {};
    if (!formData.employeeId) newErrors.employeeId = 'Employee ID is required';
    if (!formData.name) newErrors.name = 'Name is required';
    if (!formData.email) newErrors.email = 'Email is required';
    else if (!/\S+@\S+\.\S+/.test(formData.email)) newErrors.email = 'Email is invalid';
    if (!formData.phone) newErrors.phone = 'Phone is required';
    if (!formData.department) newErrors.department = 'Department is required';
    if (!formData.designation) newErrors.designation = 'Designation is required';
    if (!formData.salary) newErrors.salary = 'Salary is required';
    else if (isNaN(formData.salary)) newErrors.salary = 'Salary must be numeric';
    if (!formData.dateOfJoining) newErrors.dateOfJoining = 'Date of Joining is required';
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      onSubmit(employee ? employee._id : null, formData);
    }
  };

  return (
    <form onSubmit={handleSubmit} className="employee-form">
      <h2>{employee ? 'Edit Employee' : 'Add Employee'}</h2>
      <div className="form-group">
        <label>Employee ID:</label>
        <input type="text" name="employeeId" value={formData.employeeId} onChange={handleChange} />
        {errors.employeeId && <span className="error">{errors.employeeId}</span>}
      </div>
      <div className="form-group">
        <label>Name:</label>
        <input type="text" name="name" value={formData.name} onChange={handleChange} />
        {errors.name && <span className="error">{errors.name}</span>}
      </div>
      <div className="form-group">
        <label>Email:</label>
        <input type="email" name="email" value={formData.email} onChange={handleChange} />
        {errors.email && <span className="error">{errors.email}</span>}
      </div>
      <div className="form-group">
        <label>Phone:</label>
        <input type="text" name="phone" value={formData.phone} onChange={handleChange} />
        {errors.phone && <span className="error">{errors.phone}</span>}
      </div>
      <div className="form-group">
        <label>Department:</label>
        <input type="text" name="department" value={formData.department} onChange={handleChange} />
        {errors.department && <span className="error">{errors.department}</span>}
      </div>
      <div className="form-group">
        <label>Designation:</label>
        <input type="text" name="designation" value={formData.designation} onChange={handleChange} />
        {errors.designation && <span className="error">{errors.designation}</span>}
      </div>
      <div className="form-group">
        <label>Salary:</label>
        <input type="number" name="salary" value={formData.salary} onChange={handleChange} />
        {errors.salary && <span className="error">{errors.salary}</span>}
      </div>
      <div className="form-group">
        <label>Date of Joining:</label>
        <input type="date" name="dateOfJoining" value={formData.dateOfJoining} onChange={handleChange} />
        {errors.dateOfJoining && <span className="error">{errors.dateOfJoining}</span>}
      </div>
      <div className="form-actions">
        <button type="submit">{employee ? 'Update' : 'Add'} Employee</button>
        <button type="button" onClick={onCancel}>Cancel</button>
      </div>
    </form>
  );
}

export default EmployeeForm;