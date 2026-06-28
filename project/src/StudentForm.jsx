import React, { useState } from 'react';

function StudentForm({ onAddStudent, existingStudents }) {
  const [rollNo, setRollNo] = useState('');
  const [name, setName] = useState('');
  const [marks, setMarks] = useState('');
  const [error, setError] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    setError('');

    // --- Basic Validation ---
    if (!rollNo.trim() || !name.trim() || !marks.trim()) {
      setError('All fields are absolutely required!');
      return;
    }

    // Check if Roll Number already exists
    const isDuplicate = existingStudents.some(student => student.rollNo === rollNo.trim());
    if (isDuplicate) {
      setError('This Roll Number already exists in the system.');
      return;
    }

    // Check if marks are valid (0 to 100)
    const numericMarks = Number(marks);
    if (isNaN(numericMarks) || numericMarks < 0 || numericMarks > 100) {
      setError('Marks must be a valid number between 0 and 100.');
      return;
    }

    // If passed validation, add student
    onAddStudent({
      rollNo: rollNo.trim(),
      name: name.trim(),
      marks: marks.trim()
    });

    // Clear inputs
    setRollNo('');
    setName('');
    setMarks('');
  };

  return (
    <div className="glass-card form-card">
      <h2>Enroll New Student</h2>
      <form onSubmit={handleSubmit} noValidate>
        <div className="input-group">
          <label>Roll Number</label>
          <input 
            type="text" 
            value={rollNo} 
            onChange={(e) => setRollNo(e.target.value)} 
            placeholder="e.g., 103"
          />
        </div>

        <div className="input-group">
          <label>Full Name</label>
          <input 
            type="text" 
            value={name} 
            onChange={(e) => setName(e.target.value)} 
            placeholder="e.g., chaitu"
          />
        </div>

        <div className="input-group">
          <label>Marks (%)</label>
          <input 
            type="number" 
            value={marks} 
            onChange={(e) => setMarks(e.target.value)} 
            placeholder="e.g., 92"
          />
        </div>

        {/* Conditional Rendering for Error Message */}
        {error && <div className="error-message">{error}</div>}

        <button type="submit" className="submit-btn">Add Student</button>
      </form>
    </div>
  );
}

export default StudentForm;