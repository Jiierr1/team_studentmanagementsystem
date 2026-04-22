import React, { useState } from "react";
import {
  BookOpenIcon,
  UserPlusIcon,
  AcademicCapIcon,
} from "@heroicons/react/24/solid";
const Courses = () => {
  const [courses, setCourses] = useState([
    {
      id: 1,
      name: "React Basics",
      instructor: "John Doe",
      Status: "6 weeks",
      enrolled: 45,
    },
    {
      id: 2,
      name: "Advanced JavaScript",
      instructor: "Jane Smith",
      Status: "8 weeks",
      enrolled: 38,
    },
    {
      id: 3,
      name: "UI/UX Design",
      instructor: "Mike Johnson",
      Status: "5 weeks",
      enrolled: 52,
    },
    {
      id: 4,
      name: "Node.js Mastery",
      instructor: "Sarah Williams",
      Status: "10 weeks",
      enrolled: 29,
    },
  ]);

  const [searchTerm, setSearchTerm] = useState("");
  const [showModal, setShowModal] = useState(false);
  const [newCourse, setNewCourse] = useState({
    name: "",
    instructor: "",
    Status: "",
    enrolled: "",
  });

  const totalCourses = courses.length;
  const newenroll = courses.reduce((sum, course) => sum + course.enrolled, 0);
  const operationcourse = Math.round(
    courses.reduce((sum, course) => sum + parseInt(course.Status), 0) /
      totalCourses,
  );
  const achievescourses = courses.filter((c) => c.enrolled > 20).length;
  const filteredCourses = courses.filter(
    (course) =>
      course.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      course.id.toString().includes(searchTerm),
  );
  const handleAddCourse = () => {
    if (
      newCourse.name &&
      newCourse.instructor &&
      newCourse.Status &&
      newCourse.enrolled
    ) {
      setCourses([
        ...courses,
        {
          id: courses.length + 1,
          ...newCourse,
          enrolled: parseInt(newCourse.enrolled),
        },
      ]);
      setNewCourse({ name: "", instructor: "", Status: "", enrolled: "" });
      setShowModal(false);
    }
  };

  const handleDeleteCourse = (id) => {
    setCourses(courses.filter((course) => course.id !== id));
  };
  const handleEditCourse = (id) => {
    // Implement edit functionality here (e.g., open a modal with course details)
    alert(`Edit functionality for course ID ${id} is not implemented yet.`);
  };

  return (
    <div className="min-h-screen bg-[#f0fef2] p-6">
      {/* Header Section */}
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-gray-800">Course Management</h1>
        <p className="text-gray-600 mt-2">Manage and track all your courses</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
        <div className="bg-[#e7b95f] from-blue-500 to-blue-600 rounded-xl shadow-lg p-6 text-white transform hover:scale-105 transition-transform Status-300">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-blue-100 font-bold tracking-wide">
                Total Courses
              </h1>
              <p className="text-3xl font-bold mt-2">{totalCourses}</p>
            </div>
            <div className="text-4xl opacity-80">
              <BookOpenIcon className="h-10 w-10" />
            </div>
          </div>
        </div>

        <div className="bg-linear-to-br from-green-500 to-green-600 rounded-xl shadow-lg p-6 text-white transform hover:scale-105 transition-transform Status-300">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-green-100 font-bold tracking-wide">
                New Enrollments
              </h1>
              <p className="text-2xl font-bold mt-2">{newenroll}</p>
            </div>
            <div className="text-4xl opacity-80">
              <UserPlusIcon className="h-10 w-10" />
            </div>
          </div>
        </div>

        <div className="bg-linear-to-br from-purple-500 to-purple-600 rounded-xl shadow-lg p-6 text-white transform hover:scale-105 transition-transform Status-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-purple-100 font-bold tracking-wide">
                Operation Course
              </p>
              <p className="text-2xl font-bold mt-2">{operationcourse}</p>
            </div>
            <div className="text-4xl opacity-80">
              <AcademicCapIcon className="h-10 w-10" />
            </div>
          </div>
        </div>

        <div className="bg-linear-to-br from-orange-500 to-orange-600 rounded-xl shadow-lg p-6 text-white transform hover:scale-105 transition-transform Status-300">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-orange-100 font-bold tracking-wide">
                Achieves Courses
              </p>
              <p className="text-2xl font-bold mt-2">{achievescourses}</p>
            </div>
            <div className="text-4xl opacity-80">🎯</div>
          </div>
        </div>
      </div>

      {/* Course List Section */}
      <div className="bg-white rounded-xl shadow-lg overflow-hidden">
        <div className="p-6 border-b border-gray-200">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <h2 className="text-2xl font-bold text-gray-800">Course List</h2>
            <div className="flex gap-4 w-full md:w-auto">
              <div className="relative flex-1 md:w-80">
                <input
                  type="text"
                  placeholder="Search by course name or ID..."
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="w-full px-4 py-2 pl-10 pr-4 text-gray-700 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-200 transition-all"
                />
                <svg
                  className="absolute left-3 top-2.5 w-4 h-4 text-gray-400"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z"
                  ></path>
                </svg>
              </div>
              <button
                onClick={() => setShowModal(true)}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors Status-200 flex items-center gap-2"
              >
                <svg
                  className="w-5 h-5"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 4v16m8-8H4"
                  ></path>
                </svg>
                Add Course
              </button>
            </div>
          </div>
        </div>

        {/* Course Table */}
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500  tracking-wider">
                  ID
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500  tracking-wider">
                  Course Name
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500  tracking-wider">
                  Instructor
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500  tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500  tracking-wider">
                  Enrolled
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500  tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {filteredCourses.map((course) => (
                <tr
                  key={course.id}
                  className="hover:bg-gray-50 transition-colors Status-200"
                >
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {course.id}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm font-medium text-gray-900">
                      {course.name}
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {course.instructor}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                    {course.Status}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                        <div
                          className="bg-green-500 rounded-full h-2"
                          style={{ width: `${(course.enrolled / 100) * 100}%` }}
                        ></div>
                      </div>
                      <span className="text-sm text-gray-600">
                        {course.enrolled}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm">
                    <button
                      onClick={() => handleEditCourse(course.id)}
                      className="mr-2 text-blue-600 hover:text-blue-800 transition-colors Status-200"
                    >
                      Edit
                    </button>

                    <button
                      onClick={() => handleDeleteCourse(course.id)}
                      className="text-red-600 hover:text-red-800 transition-colors Status-200"
                    >
                      Delete
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
          {filteredCourses.length === 0 && (
            <div className="text-center py-8 text-gray-500">
              No courses found matching your search.
            </div>
          )}
        </div>
      </div>

      {/* Add Course Modal */}
      {showModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-xl shadow-xl max-w-md w-full transform transition-all">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-xl font-bold text-gray-800">
                Add New Course
              </h3>
            </div>
            <div className="p-6 space-y-4">
              <input
                type="text"
                placeholder="Course Name"
                value={newCourse.name}
                onChange={(e) =>
                  setNewCourse({ ...newCourse, name: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
              <input
                type="text"
                placeholder="Instructor"
                value={newCourse.instructor}
                onChange={(e) =>
                  setNewCourse({ ...newCourse, instructor: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
              <input
                type="text"
                placeholder="Status (e.g., 6 weeks)"
                value={newCourse.Status}
                onChange={(e) =>
                  setNewCourse({ ...newCourse, Status: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
              <input
                type="number"
                placeholder="Enrolled Students"
                value={newCourse.enrolled}
                onChange={(e) =>
                  setNewCourse({ ...newCourse, enrolled: e.target.value })
                }
                className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
              />
            </div>
            <div className="p-6 border-t border-gray-200 flex justify-end gap-3">
              <button
                onClick={() => setShowModal(false)}
                className="px-4 py-2 text-gray-600 hover:text-gray-800 transition-colors"
              >
                Cancel
              </button>
              <button
                onClick={handleAddCourse}
                className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
              >
                Add Course
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Courses;
