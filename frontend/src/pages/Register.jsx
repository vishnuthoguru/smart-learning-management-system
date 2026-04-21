import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../context/AuthContext";

export default function Register() {
  const { register } = useAuth();
  const navigate = useNavigate();

  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
    role: "student",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (e) => {
    setForm((prev) => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setError("");
    setSuccess("");

    try {
      register(
        form.name.trim(),
        form.email.trim(),
        form.password,
        form.role
      );

      setSuccess("🎉 Successfully registered! Please login to continue.");

      // Redirect after small delay
      setTimeout(() => navigate("/login"), 1500);

    } catch (err) {
      setError(err.message);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-50 via-teal-50 to-slate-50">
      <div className="w-full max-w-md bg-white/90 shadow-xl rounded-2xl p-8 border border-slate-100">
        <h1 className="text-2xl font-semibold text-slate-800 mb-2 text-center">
          Create your account ✨
        </h1>

        {error && (
          <div className="mb-4 rounded-md border border-red-200 bg-red-50 px-3 py-2 text-sm text-red-700">
            ⚠ {error}
          </div>
        )}

        {success && (
          <div className="mb-4 rounded-md border border-green-200 bg-green-50 px-3 py-2 text-sm text-green-700">
            {success}
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-4">

          <div>
            <label className="block text-sm text-slate-700 mb-1">Full Name</label>
            <input
              type="text"
              name="name"
              required
              value={form.name}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 bg-slate-50"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-700 mb-1">Email</label>
            <input
              type="email"
              name="email"
              required
              value={form.email}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 bg-slate-50"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-700 mb-1">Password</label>
            <input
              type="password"
              name="password"
              minLength={4}
              required
              value={form.password}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 bg-slate-50"
            />
          </div>

          <div>
            <label className="block text-sm text-slate-700 mb-1">Register as</label>
            <select
              name="role"
              value={form.role}
              onChange={handleChange}
              className="w-full rounded-xl border border-slate-200 px-3 py-2.5 bg-slate-50"
            >
              <option value="student">Student</option>
              <option value="instructor">Instructor</option>
              <option value="admin">Admin</option>
            </select>
          </div>

          <button className="w-full bg-emerald-500 text-white rounded-xl py-2.5">
            Register
          </button>
        </form>

        <p className="text-center text-xs text-slate-500 mt-4">
          Already registered?{" "}
          <Link to="/login" className="text-emerald-600 font-medium">
            Login here
          </Link>
        </p>
      </div>
    </div>
  );
}


