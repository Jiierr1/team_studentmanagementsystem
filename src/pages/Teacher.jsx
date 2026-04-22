import React from "react";
import { useNavigate } from "react-router-dom";
const Teacher = () => {
  const Navigate = useNavigate();
  const handleAddTeacher = () => {
    // Logic to add a new teacher
    Navigate("/add-teacher");
  };
  return (
    <>
      <nav className="w-full h-screen p-10 bg-[#f0fef2] text-black rounded-2xl">
        <section className="students p-4 flex justify-between">
          <h1 className="text-2xl">Teachers List</h1>
          <button
            onClick={handleAddTeacher}
            className={`bg-[#2C687B] text-white py-2 px-4 rounded hover:bg-[#2C687B]/80`}
          >
            Add Teacher
          </button>
        </section>
        <section className="bg-[#d5fedb] p-2 rounded-2xl">
          <div className="flex justify-between items-center px-4">
            <h1 className="text-2xl">Teacher Information</h1>
            <input
              type="text"
              placeholder="search teacher by name or ID"
              className="border-2 p-3 rounded-2xl w-80 mt-4 mb-4"
            />
          </div>
          <table className="w-full mt-4 border-collapse">
            <thead>
              <tr className="bg-[#8CC7C4] text-left">
                <th className="py-2 px-4 border-b">ID</th>
                <th className="py-2 px-4 border-b">Name</th>
                <th className="py-2 px-4 border-b">Gender</th>
                <th className="py-2 px-4 border-b">Department</th>
                <th className="py-2 px-4 border-b">Phone</th>
                <th className="py-2 px-4 border-b">Email</th>
                <th className="py-2 px-4 border-b">Actions</th>
              </tr>
            </thead>
            <tbody>
              <tr className="hover:bg-[#c1e7d0]">
                <td className="py-2 px-4 border-b">1</td>
                <td className="py-2 px-4 border-b">Jane Smith</td>
                <td className="py-2 px-4 border-b">Female</td>
                <td className="py-2 px-4 border-b">Mathematics</td>
                <td className="py-2 px-4 border-b">987-654-3210</td>
                <td className="py-2 px-4 border-b">jane.smith@example.com</td>
                <td className="py-2 px-4 border-b">
                  <button className="bg-[#2C687B] text-white py-1 px-3 rounded hover:bg-[#2C687B]/80">
                    Edit
                  </button>
                  <button className="bg-red-500 text-white py-1 px-3 rounded hover:bg-red-500/80 ml-2">
                    Delete
                  </button>
                </td>
              </tr>
            </tbody>
          </table>
        </section>
      </nav>
    </>
  );
};

export default Teacher;
