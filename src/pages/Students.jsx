import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MoreHorizontal, Search, Edit, Trash2, Plus } from "lucide-react";

const Students = () => {
  const navigate = useNavigate();
  const [searchTerm, setSearchTerm] = useState("");
  const [actionMenuOpen, setActionMenuOpen] = useState(null);
  const [students, setStudents] = useState([
    {
      id: 1,
      name: "John Doe",
      gender: "Male",
      major: "Computer Science",
      shift: "Morning",
      status: "Active",
      phone: "123-456-7890",
      email: "john.doe@example.com",
    },
    // Add more sample students as needed
  ]);

  const handleAddStudent = () => {
    navigate("/add-student");
  };

  const handleEditStudent = (studentId) => {
    navigate(`/edit-student/${studentId}`);
  };

  const handleDeleteStudent = (studentId) => {
    if (window.confirm("Are you sure you want to delete this student?")) {
      setStudents(students.filter((student) => student.id !== studentId));
    }
  };

  const handleViewDetails = (studentId) => {
    navigate(`/student-details/${studentId}`);
  };

  const filteredStudents = students.filter(
    (student) =>
      student.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      student.id.toString().includes(searchTerm) ||
      student.email.toLowerCase().includes(searchTerm.toLowerCase()),
  );

  const getStatusColor = (status) => {
    switch (status.toLowerCase()) {
      case "active":
        return "bg-green-100 text-green-800";
      case "inactive":
        return "bg-red-100 text-red-800";
      case "graduated":
        return "bg-blue-100 text-blue-800";
      default:
        return "bg-gray-100 text-gray-800";
    }
  };
  return (
    <div className="w-full min-h-screen p-8 bg-linear-to-br from-[#f0fef2] to-[#e8f5e9]">
      <div className="max-w-350 mx-auto">
        {/* Header Section */}
        <div className="flex justify-between items-center mb-6">
          <div>
            <h1 className="text-3xl font-bold text-gray-800">
              Students Management
            </h1>
            <p className="text-gray-600 mt-1">
              Manage and view all student information
            </p>
          </div>
          <button
            className="bg-[#2C687B] text-white py-2.5 px-6 rounded-lg hover:bg-[#235a6b] transition-all duration-200 flex items-center gap-2 shadow-md hover:shadow-lg"
            onClick={handleAddStudent}
          >
            <Plus size={18} />
            Add Student
          </button>
        </div>

        {/* Main Content */}
        <div className="bg-white rounded-xl shadow-lg overflow-hidden">
          {/* Search and Filter Section */}
          <div className="p-6 border-b border-gray-200">
            <div className="flex justify-between items-center flex-wrap gap-4">
              <h2 className="text-xl font-semibold text-gray-800">
                Student Information
              </h2>
              <div className="relative">
                <Search
                  className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400"
                  size={18}
                />
                <input
                  type="text"
                  placeholder="Search by name, ID, or email..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg w-80 focus:outline-none focus:ring-2 focus:ring-[#2C687B] focus:border-transparent"
                />
              </div>
            </div>
          </div>

          {/* Students Table */}
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50">
                <tr>
                  <th className="py-3 px-4 text-left text-sm font-semibold text-gray-700">
                    ID
                  </th>
                  <th className="py-3 px-4 text-left text-sm font-semibold text-gray-700">
                    Name
                  </th>
                  <th className="py-3 px-4 text-left text-sm font-semibold text-gray-700">
                    Gender
                  </th>
                  <th className="py-3 px-4 text-left text-sm font-semibold text-gray-700">
                    Major
                  </th>
                  <th className="py-3 px-4 text-left text-sm font-semibold text-gray-700">
                    Shift
                  </th>
                  <th className="py-3 px-4 text-left text-sm font-semibold text-gray-700">
                    Status
                  </th>
                  <th className="py-3 px-4 text-left text-sm font-semibold text-gray-700">
                    Phone
                  </th>
                  <th className="py-3 px-4 text-left text-sm font-semibold text-gray-700">
                    Email
                  </th>
                  <th className="py-3 px-4 text-center text-sm font-semibold text-gray-700">
                    Actions
                  </th>
                  <th className="py-3 px-4 text-center text-sm font-semibold text-gray-700">
                    More
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredStudents.map((student, index) => (
                  <tr
                    key={student.id}
                    className="hover:bg-gray-50 transition-colors duration-150"
                  >
                    <td className="py-3 px-4 text-sm text-gray-900">
                      {student.id}
                    </td>
                    <td className="py-3 px-4">
                      <div className="text-sm font-medium text-gray-900">
                        {student.name}
                      </div>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">
                      {student.gender}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">
                      {student.major}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">
                      {student.shift}
                    </td>
                    <td className="py-3 px-4">
                      <span
                        className={`px-2 py-1 text-xs font-medium rounded-full ${getStatusColor(student.status)}`}
                      >
                        {student.status}
                      </span>
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">
                      {student.phone}
                    </td>
                    <td className="py-3 px-4 text-sm text-gray-600">
                      {student.email}
                    </td>
                    <td className="py-3 px-4 text-center">
                      <div className="flex items-center justify-center gap-2">
                        <button
                          onClick={() => handleEditStudent(student.id)}
                          className="p-1.5 text-blue-600 hover:bg-blue-50 rounded-lg transition-colors duration-200"
                          title="Edit"
                        >
                          <Edit size={16} />
                        </button>
                        <button
                          onClick={() => handleDeleteStudent(student.id)}
                          className="p-1.5 text-red-600 hover:bg-red-50 rounded-lg transition-colors duration-200"
                          title="Delete"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                    <td className="py-3 px-4 text-center">
                      <div className="relative">
                        <button
                          onClick={() =>
                            setActionMenuOpen(
                              actionMenuOpen === student.id ? null : student.id,
                            )
                          }
                          className="p-1.5 text-gray-600 hover:bg-gray-100 rounded-lg transition-colors duration-200"
                        >
                          <MoreHorizontal size={16} />
                        </button>
                        {actionMenuOpen === student.id && (
                          <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg z-10 border border-gray-200">
                            <div className="py-1">
                              <button
                                onClick={() => handleViewDetails(student.id)}
                                className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                              >
                                View Details
                              </button>
                              <button
                                onClick={() => handleEditStudent(student.id)}
                                className="block w-full text-left px-4 py-2 text-sm text-gray-700 hover:bg-gray-100"
                              >
                                Edit Information
                              </button>
                              <hr className="my-1" />
                              <button
                                onClick={() => handleDeleteStudent(student.id)}
                                className="block w-full text-left px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                              >
                                Delete Student
                              </button>
                            </div>
                          </div>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          {/* Empty State */}
          {filteredStudents.length === 0 && (
            <div className="text-center py-12">
              <p className="text-gray-500 text-lg">No students found</p>
              <button
                onClick={handleAddStudent}
                className="mt-4 text-[#2C687B] hover:text-[#235a6b] font-medium"
              >
                Add your first student
              </button>
            </div>
          )}

          {/* Footer with Pagination (Optional) */}
          {filteredStudents.length > 0 && (
            <div className="px-6 py-4 border-t border-gray-200 bg-gray-50">
              <div className="flex justify-between items-center">
                <p className="text-sm text-gray-600">
                  Showing {filteredStudents.length} of {students.length}{" "}
                  students
                </p>
                <div className="flex gap-2">
                  <button
                    className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-100 disabled:opacity-50"
                    disabled
                  >
                    Previous
                  </button>
                  <button className="px-3 py-1 text-sm bg-[#2C687B] text-white rounded-md hover:bg-[#235a6b]">
                    1
                  </button>
                  <button className="px-3 py-1 text-sm border border-gray-300 rounded-md hover:bg-gray-100">
                    Next
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Students;
