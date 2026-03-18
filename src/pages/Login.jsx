import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";
const USERS_URL = `${API_BASE_URL}/users`;

function Login() {
  const [data, setData] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const navigate = useNavigate();

  const isValid = data.email.trim() !== "" && data.password.trim() !== "";

  const handleLogin = async () => {
    try {
      const res = await fetch(USERS_URL);
      if (!res.ok) throw new Error("Failed to load users");
      const users = await res.json();
      const user = users.find(
        (u) => u.email === data.email && u.password === data.password
      );

      if (user) {
        localStorage.setItem("isLoggedIn", "true");
        localStorage.setItem("currentUser", JSON.stringify(user));
        navigate("/profile");
      } else {
        setError("Invalid email or password");
      }
    } catch {
      setError("Unable to reach the server. Please try again.");
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold mb-2 text-gray-800">Sign in to your PopX account</h2>
        <p className="text-gray-500 mb-8">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>

        {error && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm">
            {error}
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input
              type="email"
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
              placeholder="Enter email address"
              value={data.email}
              onChange={(e) => {
                setData({ ...data, email: e.target.value });
                setError("");
              }}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input
              type="password"
              className="w-full border border-gray-300 p-3 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition"
              placeholder="Enter password"
              value={data.password}
              onChange={(e) => {
                setData({ ...data, password: e.target.value });
                setError("");
              }}
            />
          </div>
        </div>

        <button
          onClick={handleLogin}
          disabled={!isValid}
          className={`w-full mt-6 p-3 rounded-lg font-semibold transition ${
            isValid 
              ? "bg-purple-600 text-white hover:bg-purple-700" 
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          Login
        </button>

        <p className="text-center mt-6 text-gray-600">
          Don't have an account?{" "}
          <Link to="/register" className="text-purple-600 font-semibold hover:underline">
            Create Account
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Login;
