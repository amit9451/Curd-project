import React, { useState, useEffect } from "react";

function StudentForm() {
  const [students, setStudents] = useState([]);
  const [formData, setFormData] = useState({
    id: "",
    name: "",
    studentClass: "",
    address: "",
  });
  const [editId, setEditId] = useState(null);

  // Load from localStorage
  useEffect(() => {
    try {
      const stored = localStorage.getItem("students");
      if (stored) setStudents(JSON.parse(stored));
    } catch {
      localStorage.removeItem("students");
    }
  }, []);

  // Save to localStorage
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!formData.name || !formData.studentClass || !formData.address) {
      alert("Please fill all fields");
      return;
    }

    if (editId) {
      // update existing student
      const updated = students.map((stu) =>
        stu.id === editId ? { ...formData, id: editId } : stu
      );
      setStudents(updated);
      setEditId(null);
    } else {
      // add new student with unique id
      const newStudent = { ...formData, id: crypto.randomUUID() };
      setStudents([...students, newStudent]);
    }

    setFormData({ id: "", name: "", studentClass: "", address: "" });
  };

  const handleEdit = (id) => {
    const student = students.find((s) => s.id === id);
    setFormData(student);
    setEditId(id);
  };

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      setStudents(students.filter((s) => s.id !== id));
    }
  };

  const handleCancel = () => {
    setFormData({ id: "", name: "", studentClass: "", address: "" });
    setEditId(null);
  };

  return (
    <div className="p-6 max-w-xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">Student Form (CRUD)</h2>

      {/* Form */}
      <form onSubmit={handleSubmit} className="space-y-3">
        <input
          type="text"
          name="name"
          placeholder="Student Name"
          value={formData.name}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          name="studentClass"
          placeholder="Class"
          value={formData.studentClass}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />
        <input
          type="text"
          name="address"
          placeholder="Address"
          value={formData.address}
          onChange={handleChange}
          className="w-full p-2 border rounded"
        />

        <div className="space-x-2">
          <button
            type="submit"
            className="bg-blue-500 text-white px-4 py-2 rounded"
          >
            {editId ? "Update Student" : "Add Student"}
          </button>

          {editId && (
            <button
              type="button"
              onClick={handleCancel}
              className="bg-gray-500 text-white px-4 py-2 rounded"
            >
              Cancel
            </button>
          )}
        </div>
      </form>

      {/* Table */}
      <div className="mt-6">
        <h3 className="text-xl font-semibold mb-2">Student List</h3>
        <table className="w-full border">
          <thead>
            <tr className="bg-gray-200">
              <th className="border px-2 py-1">Name</th>
              <th className="border px-2 py-1">Class</th>
              <th className="border px-2 py-1">Address</th>
              <th className="border px-2 py-1">Actions</th>
            </tr>
          </thead>
          <tbody>
            {students.length > 0 ? (
              students.map((stu) => (
                <tr key={stu.id} className="text-center">
                  <td className="border px-2 py-1">{stu.name}</td>
                  <td className="border px-2 py-1">{stu.studentClass}</td>
                  <td className="border px-2 py-1">{stu.address}</td>
                  <td className="border px-2 py-1 space-x-2">
                    <button
                      onClick={() => handleEdit(stu.id)}
                      className="bg-yellow-500 text-white px-2 py-1 rounded"
                    >
                      Edit
                    </button>
                    <button
                      onClick={() => handleDelete(stu.id)}
                      className="bg-red-500 text-white px-2 py-1 rounded"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))
            ) : (
              <tr>
                <td
                  colSpan="4"
                  className="text-center text-gray-500 py-2 border"
                >
                  No students found
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export default StudentForm;
