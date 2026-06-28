import React, { useState } from 'react';
import StudentForm from './StudentForm';
import StudentList from './StudentList';
import './App.css';

function App() {
  const [students, setStudents] = useState([
    // Pre-populating with a couple of records so it doesn't look empty at start
    { rollNo: "101", name: "Alex Mercer", marks: "88" },
    { rollNo: "102", name: "Sophia Vance", marks: "95" }
  ]);

  // Function to add a new student (Passed as a prop to Form)
  const addStudent = (newStudent) => {
    setStudents([...students, newStudent]);
  };

  // Function to delete a student (Passed as a prop to List -> Card)
  const deleteStudent = (rollNo) => {
    setStudents(students.filter(student => student.rollNo !== rollNo));
  };

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>Dashboard</h1>
        <p className="subtitle">Student Management System</p>
      </header>
      
      <main className="app-content">
        <section className="form-section">
          <StudentForm onAddStudent={addStudent} existingStudents={students} />
        </section>
        
        <section className="list-section">
          <StudentList students={students} onDeleteStudent={deleteStudent} />
        </section>
      </main>
    </div>
  );
}

export default App;