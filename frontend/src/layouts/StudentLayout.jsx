import { Link, Outlet, useLocation, useNavigate } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function StudentLayout() {
  const { user, logout } = useAuth();
  const location = useLocation();
  const navigate = useNavigate();

  const menu = [
    { name: "Dashboard", path: "/dashboard/student", icon: "🏠" },
    { name: "My Courses", path: "/student/my-courses", icon: "📚" },
    { name: "Browse Courses", path: "/student/catalog", icon: "🔍" },

    { name: "Learning Analytics", path: "/student/analytics", icon: "📊" },
    { name: "Payment History", path: "/student/payments", icon: "💳" },
    { name: "Certificates", path: "/student/certificates", icon: "🏅" },

    // 🔥 NEW
    { name: "My Profile", path: "/student/profile", icon: "👤" },
    { name: "Help Desk", path: "/student/help", icon: "❓" },
    { name: "AI Help Chatbot", path: "/student/chatbot", icon: "🤖" },
  ];

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  return (
    <div className="flex min-h-screen bg-slate-50">

      {/* LEFT SIDEBAR */}
      <aside className="w-64 bg-white border-r border-slate-200 p-5">
        <h2 className="text-xl font-bold text-indigo-600 mb-6">
          🎓 Student Panel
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
                    ? "bg-indigo-50 text-indigo-600 border border-indigo-200"
                    : "text-slate-600 hover:bg-slate-100"
                }`}
            >
              <span>{item.icon}</span>
              {item.name}
            </Link>
          ))}

          {/* LOGOUT */}
          <button
            onClick={handleLogout}
            className="w-full flex items-center gap-3 px-4 py-2 mt-6 rounded-lg text-sm font-medium text-red-600 hover:bg-red-50 transition"
          >
            🚪 Logout
          </button>
        </nav>
      </aside>

      {/* RIGHT CONTENT */}
      <main className="flex-1 p-6">
        <Outlet />
      </main>
    </div>
  );
}

// import { Link, Outlet, useLocation } from "react-router-dom";
// import { useAuth } from "../context/AuthContext";

// export default function StudentLayout() {
//   const { user } = useAuth();
//   const location = useLocation();
// const menu = [
//   { name: "Dashboard", path: "/dashboard/student", icon: "🏠" },
//   { name: "My Courses", path: "/student/my-courses", icon: "📚" },
//   { name: "Browse Courses", path: "/student/catalog", icon: "🔍" },

//   { name: "Learning Analytics", path: "/student/analytics", icon: "📊" },
//   { name: "Payment History", path: "/student/payments", icon: "💳" },
//   { name: "Certificates", path: "/student/certificates", icon: "🏅" },
// ];


//   return (
//     <div className="flex min-h-screen bg-slate-50">

//       {/* LEFT SIDEBAR */}
//       <aside className="w-64 bg-white border-r border-slate-200 p-5">
//         <h2 className="text-xl font-bold text-indigo-600 mb-6">
//           🎓 Student Panel
//         </h2>

//         <p className="text-sm text-slate-500 mb-6">
//           Welcome, {user?.name}
//         </p>

//         <nav className="space-y-2">
//           {menu.map((item) => (
//             <Link
//               key={item.path}
//               to={item.path}
//               className={`flex items-center gap-3 px-4 py-2 rounded-lg text-sm font-medium transition
//                 ${
//                   location.pathname === item.path
//                     ? "bg-indigo-50 text-indigo-600 border border-indigo-200"
//                     : "text-slate-600 hover:bg-slate-100"
//                 }`}
//             >
//               <span>{item.icon}</span>
//               {item.name}
//             </Link>
//           ))}
//         </nav>
//       </aside>

//       {/* RIGHT CONTENT */}
//       <main className="flex-1 p-6">
//         <Outlet />
//       </main>
//     </div>
//   );
// }
