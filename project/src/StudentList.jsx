import React from 'react';

// Sub-component for individual Student Cards (Props demonstration)
function StudentCard({ student, onDelete }) {
  // Simple logic to add badge styling depending on performance
  const getPerformanceClass = (marks) => {
    if (marks >= 85) return 'grade-excellent';
    if (marks >= 60) return 'grade-average';
    return 'grade-poor';
  };

  return (
    <div className="student-card glass-card">
      <div className="card-accent"></div>
      <span className="roll-badge">#{student.rollNo}</span>
      <h3>{student.name}</h3>
      <div className="marks-display">
        <span className="label">Score:</span>
        <span className={`marks-value ${getPerformanceClass(Number(student.marks))}`}>
          {student.marks}%
        </span>
      </div>
      <button className="delete-btn" onClick={() => onDelete(student.rollNo)}>
        Remove Record
      </button>
    </div>
  );
}

function StudentList({ students, onDeleteStudent }) {
  return (
    <div className="list-wrapper">
      <h2>Registered Students</h2>
      
      {/* Conditional Rendering if list is empty */}
      {students.length === 0 ? (
        <div className="empty-state glass-card">
          <p>No student records found. Use the enrollment form to add records.</p>
        </div>
      ) : (
        <div className="student-grid">
          {students.map((student) => (
            <StudentCard 
              key={student.rollNo} 
              student={student} 
              onDelete={onDeleteStudent} 
            />
          ))}
        </div>
      )}
    </div>
  );
}

export default StudentList;