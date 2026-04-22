import React, { children } from "react";
import { NavLink } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  UserCheck,
  BookOpen,
  ClipboardList,
  CalendarCheck,
  BarChart3,
  FileText,
  Bell,
  Settings,
  ChevronDown,
  ChevronUp,
} from "lucide-react";
import { Outlet } from "react-router-dom";
import { useState } from "react";
const Sidebbar = () => {
  const [openMenu, setOpenMenu] = useState(null);
  const menuItems = [
    { name: "Dashboard", path: "/dashboard", icon: LayoutDashboard },
    { name: "Students", path: "/students", icon: Users },
    { name: "Teachers", path: "/teachers", icon: UserCheck },
    {
      name: "Courses",
      icon: BookOpen,
      children: [
        { name: "Course List", path: "/courses_list" },
        { name: "Add Course", path: "/add-course" },
      ],
    },
    { name: "Enrollment", path: "/enrollment", icon: ClipboardList },
    { name: "Attendance", path: "/attendance", icon: CalendarCheck },
    { name: "Scores", path: "/scores", icon: BarChart3 },
    { name: "Reports", path: "/reports", icon: FileText },
    { name: "Notifications", path: "/notifications", icon: Bell },
    { name: "Settings", path: "/settings", icon: Settings },
  ];
  const linkClass = ({ isActive }) =>
    `block w-full py-2.5 px-2 rounded transition-all duration-10 ${
      isActive ? "bg-[#2C687B]" : "hover:bg-[#2C687B]/40"
    }`;
  const linkchild = ({ isActive }) =>
    `block w-full py-2.5 px-2 rounded transition-all duration-10 ${
      isActive ? "text-[#2C687B]" : "hover:text-[#2C687B]/40"
    }`;
  return (
    <>
      <nav className="sidebar h-full w-64 bg-[#8CC7C4] text-amber-50 p-4">
        <section className="logo mt-2">
          <h3>Sidebar</h3>
          <p>Student management system</p>
          <br />
          <hr />
        </section>
        <section className="menu p-4 rounded flex flex-col">
          <ul className="space-y-2 mt-4">
            {menuItems.map((item, index) => {
              const Icon = item.icon;
              const isOpen = openMenu === index;
              return (
                <li key={index}>
                  {item.children ? (
                    <>
                      <button
                        className={`w-full flex items-center justify-between py-2.5 px-2 rounded hover:bg-[#2C687B]/40 ${linkClass}`}
                        onClick={() => setOpenMenu(isOpen ? null : index)}
                      >
                        <div className="flex items-center gap-3 ">
                          <Icon size={18} />
                          <span>{item.name}</span>
                        </div>
                        <span>
                          {isOpen ? (
                            <ChevronUp size={16} />
                          ) : (
                            <ChevronDown size={16} />
                          )}
                        </span>
                      </button>
                      {/* submenu */}
                      {isOpen && (
                        <ul className="pl-6 mt-2 space-y-2">
                          {item.children.map((child, childIndex) => (
                            <li key={childIndex}>
                              <NavLink to={child.path} className={linkchild}>
                                {child.name}
                              </NavLink>
                            </li>
                          ))}
                        </ul>
                      )}
                    </>
                  ) : (
                    <NavLink to={item.path} className={linkClass}>
                      <div className="flex items-center gap-3">
                        <Icon size={18} />
                        <span>{item.name}</span>
                      </div>
                    </NavLink>
                  )}
                </li>
              );
            })}
          </ul>
        </section>
      </nav>
      <main className="flex-1 p-4">
        <Outlet />
      </main>
    </>
  );
};

export default Sidebbar;
