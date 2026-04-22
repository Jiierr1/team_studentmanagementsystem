import React from "react";
import Sidebbar from "./compoments/layout/Sidebbar";
import Students from "./pages/Students";
import Teacher from "./pages/Teacher";
import Courses from "./pages/courses/Courses";
import { Routes, Route } from "react-router-dom";
function App() {
  return (
    <div className="app flex h-screen">
      <Routes>
        <Route path="/" element={<Sidebbar />}>
          <Route path="/students" element={<Students />} />
          <Route path="/teachers" element={<Teacher />} />
          <Route path="/courses_list" element={<Courses />} />
          {/* <Route path="/courses_list" element={<Courses />} /> */}
        </Route>
      </Routes>
      {/* <main>
        <h1>Student Management System</h1>
        <p>Welcome to the app!</p>
      </main> */}
    </div>
  );
}

export default App;
