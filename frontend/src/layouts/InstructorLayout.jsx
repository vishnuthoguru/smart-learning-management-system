import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function InstructorLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const menu = [
    { name: "Dashboard", path: "/dashboard/instructor", icon: "📊" },
    { name: "My Courses", path: "/instructor/my-courses", icon: "📚" },
    { name: "Create Course", path: "/instructor/create-course", icon: "➕" },
    { name: "Course Analytics", path: "/instructor/analytics", icon: "📈" },
  ];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-slate-50">

      {/* SIDEBAR */}
      <aside className="w-64 bg-white border-r border-slate-200 p-5">
        <h2 className="text-xl font-bold text-purple-600 mb-6">
          🧑‍🏫 Instructor Panel
        </h2>

        <p className="text-sm text-slate-500 mb-6">
          Welcome, <span className="font-medium">{user?.name}</span>
        </p>

        <nav className="space-y-2">
          {menu.map((item) => (
            <Link
              key={item.path}
              to={item.path}
              className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium transition
                ${
                  location.pathname === item.path
                    ? "bg-purple-50 text-purple-600 border border-purple-200"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
            >
              <span>{item.icon}</span>
              {item.name}
            </Link>
          ))}

          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2 mt-6 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition"
          >
            🚪 Logout
          </button>
        </nav>
      </aside>

      {/* MAIN CONTENT */}
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}
