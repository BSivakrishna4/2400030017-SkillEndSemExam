import React, { useState } from "react";
import "./App.css"; // import the CSS

const StudentMarksTable = () => {
  const [students, setStudents] = useState([
    { name: "Alice", math: 85, science: 92, english: 78 },
    { name: "Bob", math: 70, science: 65, english: 80 },
    { name: "Charlie", math: 95, science: 88, english: 90 },
    { name: "David", math: 60, science: 72, english: 68 },
  ]);

  const [sortConfig, setSortConfig] = useState({ key: null, direction: "asc" });

  // Subject-specific filters
  const [filters, setFilters] = useState({
    subject: "math", // default subject
    min: 0,
    max: 100,
  });

  // New student form state
  const [newStudent, setNewStudent] = useState({
    name: "",
    math: "",
    science: "",
    english: "",
  });

  // Sorting logic
  const sortedStudents = [...students].sort((a, b) => {
    if (!sortConfig.key) return 0;
    if (a[sortConfig.key] < b[sortConfig.key]) {
      return sortConfig.direction === "asc" ? -1 : 1;
    }
    if (a[sortConfig.key] > b[sortConfig.key]) {
      return sortConfig.direction === "asc" ? 1 : -1;
    }
    return 0;
  });

  // Filtering logic (by chosen subject + score range)
  const filteredStudents = sortedStudents.filter(
    (student) =>
      student[filters.subject] >= filters.min &&
      student[filters.subject] <= filters.max
  );

  // Handle sorting
  const requestSort = (key) => {
    let direction = "asc";
    if (sortConfig.key === key && sortConfig.direction === "asc") {
      direction = "desc";
    }
    setSortConfig({ key, direction });
  };

  // Handle filter input change
  const handleFilterChange = (e) => {
    const { name, value } = e.target;
    setFilters({ ...filters, [name]: name === "subject" ? value : Number(value) });
  };

  // Handle new student input
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setNewStudent({ ...newStudent, [name]: value });
  };

  // Add new student
  const addStudent = (e) => {
    e.preventDefault();
    if (!newStudent.name) return;

    setStudents([
      ...students,
      {
        name: newStudent.name,
        math: Number(newStudent.math),
        science: Number(newStudent.science),
        english: Number(newStudent.english),
      },
    ]);

    setNewStudent({ name: "", math: "", science: "", english: "" });
  };

  return (
    <div className="container">
      <h2>🎓 Student Marks Table</h2>

      {/* Filter Section */}
      <div className="filters">
        <h3>Filter by Subject & Score Range</h3>
        <label>
          Subject:
          <select name="subject" value={filters.subject} onChange={handleFilterChange}>
            <option value="math">Math</option>
            <option value="science">Science</option>
            <option value="english">English</option>
          </select>
        </label>
        <label>
          Min:
          <input type="number" name="min" value={filters.min} onChange={handleFilterChange} />
        </label>
        <label>
          Max:
          <input type="number" name="max" value={filters.max} onChange={handleFilterChange} />
        </label>
      </div>

      {/* Add Student Form */}
      <form onSubmit={addStudent} className="add-form">
        <input
          type="text"
          name="name"
          placeholder="Name"
          value={newStudent.name}
          onChange={handleInputChange}
          required
        />
        <input
          type="number"
          name="math"
          placeholder="Math"
          value={newStudent.math}
          onChange={handleInputChange}
          required
        />
        <input
          type="number"
          name="science"
          placeholder="Science"
          value={newStudent.science}
          onChange={handleInputChange}
          required
        />
        <input
          type="number"
          name="english"
          placeholder="English"
          value={newStudent.english}
          onChange={handleInputChange}
          required
        />
        <button type="submit">Add Student</button>
      </form>

      {/* Table */}
      <table>
        <thead>
          <tr>
            <th onClick={() => requestSort("name")}>Name ⬍</th>
            <th onClick={() => requestSort("math")}>Math ⬍</th>
            <th onClick={() => requestSort("science")}>Science ⬍</th>
            <th onClick={() => requestSort("english")}>English ⬍</th>
          </tr>
        </thead>
        <tbody>
          {filteredStudents.map((student, index) => (
            <tr key={index}>
              <td>{student.name}</td>
              <td>{student.math}</td>
              <td>{student.science}</td>
              <td>{student.english}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default StudentMarksTable;