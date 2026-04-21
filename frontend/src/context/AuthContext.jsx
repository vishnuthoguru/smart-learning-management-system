import { createContext, useContext, useEffect, useState } from "react";

const AuthContext = createContext(null);

const API_URL = "http://localhost:5000/api/auth";

export function AuthProvider({ children }) {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  // 🔄 Load user on refresh
  useEffect(() => {
    const storedUser = localStorage.getItem("currentUser");
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    setLoading(false);
  }, []);

  // 📝 REGISTER → BACKEND → MONGODB
  const register = async (name, email, password, role) => {
    const res = await fetch(`${API_URL}/register`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ name, email, password, role }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Registration failed");
    }

    return data;
  };

  // 🔐 LOGIN → BACKEND → JWT
  const login = async (email, password, role) => {
    const res = await fetch(`${API_URL}/login`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email, password, role }),
    });

    const data = await res.json();

    if (!res.ok) {
      throw new Error(data.message || "Invalid credentials");
    }

    localStorage.setItem("token", data.token);
    localStorage.setItem("currentUser", JSON.stringify(data.user));
    setUser(data.user);
  };

  // 🚪 LOGOUT
  const logout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("currentUser");
    setUser(null);
  };

  return (
    <AuthContext.Provider
      value={{ user, loading, register, login, logout }}
    >
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}

// import { createContext, useContext, useEffect, useState } from "react";

// const AuthContext = createContext(null);

// export function AuthProvider({ children }) {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);  // ← NEW

//   useEffect(() => {
//     const storedUser = localStorage.getItem("currentUser");
//     if (storedUser) {
//       setUser(JSON.parse(storedUser));
//     }
//     setLoading(false); // ← VERY IMPORTANT
//   }, []);

//   const register = (name, email, password, role) => {
//     const users = JSON.parse(localStorage.getItem("users") || "[]");

//     const exists = users.some(
//       (u) => u.email === email && u.role === role
//     );

//     if (exists) {
//       throw new Error(
//         "An account already exists with this email and role. Please login."
//       );
//     }

//     const newUser = { name, email, password, role };
//     localStorage.setItem("users", JSON.stringify([...users, newUser]));
//   };

//   const login = (email, password, role) => {
//     const users = JSON.parse(localStorage.getItem("users") || "[]");

//     const found = users.find(
//       (u) =>
//         u.email === email &&
//         u.password === password &&
//         u.role === role
//     );

//     if (!found) {
//       throw new Error("Invalid email, password, or role.");
//     }

//     localStorage.setItem("currentUser", JSON.stringify(found));
//     setUser(found);
//   };

//   const logout = () => {
//     localStorage.removeItem("currentUser");
//     setUser(null);
//   };

//   return (
//     <AuthContext.Provider value={{ user, loading, register, login, logout }}>
//       {children}
//     </AuthContext.Provider>
//   );
// }

// export function useAuth() {
//   return useContext(AuthContext);
// }

