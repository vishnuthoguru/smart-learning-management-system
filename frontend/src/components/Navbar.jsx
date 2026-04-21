import { Link, useNavigate, useLocation } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  // Hide Back button on Login and Register pages
  const hideBack =
    location.pathname === "/login" || location.pathname === "/register";

  const handleLogout = () => {
    logout();
    navigate("/login");
  };

  const handleBack = () => {
    navigate(-1);
  };

  return (
    <nav className="w-full bg-white shadow-sm border-b border-slate-200">
      <div className="max-w-6xl mx-auto flex items-center justify-between px-4 py-3">

        {/* Left Section */}
        <div className="flex items-center gap-4">

          {/* GLOBAL BACK BUTTON (only when allowed) */}
          {!hideBack && (
            <button
              onClick={handleBack}
              className="px-3 py-1.5 text-sm rounded-full border border-slate-300 text-slate-700 hover:bg-slate-100 transition"
            >
              ← Back
            </button>
          )}

          {/* App Title */}
          <Link to="/" className="text-lg font-semibold text-indigo-600">
            LMS Portal
          </Link>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-4">
          {user ? (
            <>
              <span className="text-sm text-slate-600">
                {user.name} ({user.role})
              </span>

              <button
                onClick={handleLogout}
                className="px-3 py-1.5 text-sm rounded-full bg-red-500 text-white hover:bg-red-600 transition"
              >
                Logout
              </button>
            </>
          ) : (
            <div className="flex gap-3">
              <Link
                to="/login"
                className="text-sm px-3 py-1.5 rounded-full border border-indigo-500 text-indigo-600 hover:bg-indigo-50"
              >
                Login
              </Link>

              <Link
                to="/register"
                className="text-sm px-3 py-1.5 rounded-full bg-indigo-500 text-white hover:bg-indigo-600"
              >
                Register
              </Link>
            </div>
          )}
        </div>
      </div>
    </nav>
  );
}
