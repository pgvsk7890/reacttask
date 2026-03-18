import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";

const API_BASE_URL = import.meta.env.VITE_API_URL || "http://localhost:3001";
const USERS_URL = `${API_BASE_URL}/users`;

function Register() {
  const [user, setUser] = useState({
    name: "",
    phone: "",
    email: "",
    password: "",
    company: "",
    isAgency: "Yes",
  });

  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const validate = () => {
    const newErrors = {};
    if (!user.name.trim()) newErrors.name = "Name is required";
    if (!user.phone.trim()) newErrors.phone = "Phone is required";
    if (!user.email.trim()) newErrors.email = "Email is required";
    if (!user.password.trim()) newErrors.password = "Password is required";
    if (!user.company.trim()) newErrors.company = "Company name is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const isValid =
    user.name && user.phone && user.email && user.password && user.company;

  const handleSubmit = async () => {
    if (!validate()) return;
    try {
      const res = await fetch(USERS_URL);
      if (!res.ok) throw new Error("Failed to load users");
      const existingUsers = await res.json();
      if (existingUsers.find((u) => u.email === user.email)) {
        setErrors({ email: "Email already exists" });
        return;
      }

      const createRes = await fetch(USERS_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(user),
      });
      if (!createRes.ok) throw new Error("Failed to create user");
      const createdUser = await createRes.json();

      localStorage.setItem("isLoggedIn", "true");
      localStorage.setItem("currentUser", JSON.stringify(createdUser));
      navigate("/profile");
    } catch {
      setErrors({ form: "Unable to reach the server. Please try again." });
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-lg p-8">
        <h2 className="text-2xl font-bold mb-2 text-gray-800">
          Create your PopX account
        </h2>
        <p className="text-gray-500 mb-6">
          Lorem ipsum dolor sit amet, consectetur adipiscing elit,
        </p>

        {errors.form && (
          <div className="bg-red-50 text-red-600 p-3 rounded-lg mb-4 text-sm">
            {errors.form}
          </div>
        )}

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Full Name</label>
            <input 
              className={`w-full border p-3 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition ${errors.name ? "border-red-500" : "border-gray-300"}`}
              placeholder="Full Name"
              value={user.name}
              onChange={(e) => setUser({ ...user, name: e.target.value })} 
            />
            {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Phone Number</label>
            <input 
              className={`w-full border p-3 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition ${errors.phone ? "border-red-500" : "border-gray-300"}`}
              placeholder="Phone number"
              value={user.phone}
              onChange={(e) => setUser({ ...user, phone: e.target.value })} 
            />
            {errors.phone && <p className="text-red-500 text-xs mt-1">{errors.phone}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Email Address</label>
            <input 
              className={`w-full border p-3 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition ${errors.email ? "border-red-500" : "border-gray-300"}`}
              placeholder="Email address"
              value={user.email}
              onChange={(e) => setUser({ ...user, email: e.target.value })} 
            />
            {errors.email && <p className="text-red-500 text-xs mt-1">{errors.email}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Password</label>
            <input type="password"
              className={`w-full border p-3 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition ${errors.password ? "border-red-500" : "border-gray-300"}`}
              placeholder="Password"
              value={user.password}
              onChange={(e) => setUser({ ...user, password: e.target.value })} 
            />
            {errors.password && <p className="text-red-500 text-xs mt-1">{errors.password}</p>}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
            <input 
              className={`w-full border p-3 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-transparent outline-none transition ${errors.company ? "border-red-500" : "border-gray-300"}`}
              placeholder="Company name"
              value={user.company}
              onChange={(e) => setUser({ ...user, company: e.target.value })} 
            />
            {errors.company && <p className="text-red-500 text-xs mt-1">{errors.company}</p>}
          </div>

          <div>
            <p className="text-sm font-medium text-gray-700 mb-2">Are you an Agency?</p>
            <div className="flex gap-6">
              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio"
                  checked={user.isAgency === "Yes"}
                  onChange={() => setUser({ ...user, isAgency: "Yes" })} 
                  className="w-4 h-4 text-purple-600"
                /> 
                <span className="text-gray-700">Yes</span>
              </label>

              <label className="flex items-center gap-2 cursor-pointer">
                <input type="radio"
                  checked={user.isAgency === "No"}
                  onChange={() => setUser({ ...user, isAgency: "No" })} 
                  className="w-4 h-4 text-purple-600"
                /> 
                <span className="text-gray-700">No</span>
              </label>
            </div>
          </div>
        </div>

        <button
          onClick={handleSubmit}
          disabled={!isValid}
          className={`w-full mt-6 p-3 rounded-lg font-semibold transition ${
            isValid
              ? "bg-purple-600 text-white hover:bg-purple-700"
              : "bg-gray-300 text-gray-500 cursor-not-allowed"
          }`}
        >
          Create Account
        </button>

        <p className="text-center mt-6 text-gray-600">
          Already have an account?{" "}
          <Link to="/login" className="text-purple-600 font-semibold hover:underline">
            Login
          </Link>
        </p>
      </div>
    </div>
  );
}

export default Register;
