import { useState } from "react";
import { Link, NavLink, Navigate, Outlet, useNavigate } from "react-router-dom";
import {
  FiGrid,
  FiFileText,
  FiPlus,
  FiLogOut,
  FiMenu,
  FiX,
} from "react-icons/fi";
import { toast } from "react-toastify";
import logo from "../assets/Imags/SVG.svg";
import { getToken, removeToken } from "../api/api";

function AdminLayout() {
  let [sidebarOpen, setSidebarOpen] = useState(false);
  let navigate = useNavigate();

  if (!getToken()) {
    return <Navigate to="/auth" replace />;
  }

  function handleLogout() {
    removeToken();
    toast.info("Tizimdan chiqdingiz");
    navigate("/auth");
  }

  let navItems = [
    { to: "/admin", label: "Dashboard", icon: <FiGrid size={18} />, end: true },
    { to: "/admin/posts", label: "Posts", icon: <FiFileText size={18} /> },
    { to: "/admin/creat", label: "Create Post", icon: <FiPlus size={18} /> },
  ];

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-white">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between px-5 py-4 border-b border-slate-200 bg-white sticky top-0 z-30">
        <Link to="/" className="flex items-center gap-2">
          <img src={logo} alt="Blogify logo" className="w-6 h-6" />
          <span className="text-lg font-bold text-[#4F39F6]">Blogify</span>
        </Link>

        <button
          type="button"
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-lg text-slate-600 hover:bg-slate-100 cursor-pointer"
          aria-label="Toggle sidebar"
        >
          {sidebarOpen ? <FiX size={22} /> : <FiMenu size={22} />}
        </button>
      </div>

      {/* Mobile Overlay */}
      {sidebarOpen && (
        <div
          onClick={() => setSidebarOpen(false)}
          className="fixed inset-0 bg-slate-900/30 z-30 md:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`fixed md:sticky top-0 left-0 z-40 h-screen w-[250px] shrink-0 bg-white border-r border-slate-200 flex flex-col justify-between transition-transform duration-200 ${
          sidebarOpen ? "translate-x-0" : "-translate-x-full md:translate-x-0"
        }`}
      >
        <div>
          {/* Brand */}
          <div className="px-6 py-6 border-b border-slate-100">
            <Link to="/" className="flex items-center gap-2.5">
              <img src={logo} alt="Blogify logo" className="w-6 h-6" />
              <span className="text-xl font-bold text-[#4F39F6]">Blogify</span>
            </Link>
            <p className="text-xs text-slate-500 mt-1.5">Admin Panel</p>
          </div>

          {/* Nav Links */}
          <nav className="p-4 flex flex-col gap-1.5">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                end={item.end}
                onClick={() => setSidebarOpen(false)}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-xl text-sm transition-colors ${
                    isActive
                      ? "bg-[#EEF2FF] text-[#4F46E5] font-semibold"
                      : "text-slate-600 hover:bg-slate-50 hover:text-slate-900 font-medium"
                  }`
                }
              >
                {item.icon}
                <span>{item.label}</span>
              </NavLink>
            ))}
          </nav>
        </div>

        {/* Logout */}
        <div className="p-4 border-t border-slate-100">
          <button
            type="button"
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-slate-600 hover:bg-red-50 hover:text-red-600 transition-colors cursor-pointer"
          >
            <FiLogOut size={18} />
            <span>Logout</span>
          </button>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 min-w-0 bg-[#FCFCFD] px-5 py-7 md:px-10 md:py-9">
        <div className="max-w-[1160px] mx-auto">
          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default AdminLayout;
