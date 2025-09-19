import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { useAuth } from "../contexts/AuthContext";
import toast from "react-hot-toast";

function SignUp() {
  const { login } = useAuth();
  const navigate = useNavigate();
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    phoneNumber: "",
    email: "",
    password: "",
  });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const toastId = toast.loading("Creating your account...");

    try {
      const res = await fetch(
        "http://localhost:5000/api/auth/register",
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(form),
        }
      );
      const data = await res.json();
      if (!res.ok)
        throw new Error(data.message || "Registration failed");

      login(data.user, data.token);
      toast.success("Account created successfully! Welcome aboard!", {
        id: toastId,
      });
      navigate("/home");
    } catch (err) {
      setError(err.message);
      toast.error(err.message || "Registration failed", {
        id: toastId,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-300 via-cyan-200 to-blue-400 p-4">
      <div className="max-w-md w-full bg-white/90 p-8 rounded-3xl shadow-2xl border border-cyan-200 backdrop-blur-sm">
        <div className="text-center mb-6">
          <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-full flex items-center justify-center">
            <span className="text-white text-2xl font-bold">✨</span>
          </div>
          <h2 className="text-2xl font-extrabold text-emerald-700 tracking-tight drop-shadow-lg">
            Create Account
          </h2>
          <p className="text-gray-600 text-sm mt-1">
            Join our community today
          </p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="grid grid-cols-2 gap-3">
            <div>
              <label className="block mb-1 text-emerald-700 font-semibold text-sm">
                First Name
              </label>
              <input
                type="text"
                name="firstName"
                value={form.firstName}
                onChange={handleChange}
                className="w-full px-3 py-2 border-2 border-emerald-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400 bg-emerald-50 transition-all text-sm"
                placeholder="First name"
                required
              />
            </div>
            <div>
              <label className="block mb-1 text-emerald-700 font-semibold text-sm">
                Last Name
              </label>
              <input
                type="text"
                name="lastName"
                value={form.lastName}
                onChange={handleChange}
                className="w-full px-3 py-2 border-2 border-emerald-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400 bg-emerald-50 transition-all text-sm"
                placeholder="Last name"
                required
              />
            </div>
          </div>
          <div>
            <label className="block mb-1 text-emerald-700 font-semibold text-sm">
              Phone Number
            </label>
            <input
              type="text"
              name="phoneNumber"
              value={form.phoneNumber}
              onChange={handleChange}
              className="w-full px-3 py-2 border-2 border-emerald-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400 bg-emerald-50 transition-all text-sm"
              placeholder="Enter phone number"
              required
            />
          </div>
          <div>
            <label className="block mb-1 text-emerald-700 font-semibold text-sm">
              Email Address
            </label>
            <input
              type="email"
              name="email"
              value={form.email}
              onChange={handleChange}
              className="w-full px-3 py-2 border-2 border-emerald-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400 bg-emerald-50 transition-all text-sm"
              placeholder="Enter your email"
              required
            />
          </div>
          <div>
            <label className="block mb-1 text-emerald-700 font-semibold text-sm">
              Password
            </label>
            <input
              type="password"
              name="password"
              value={form.password}
              onChange={handleChange}
              className="w-full px-3 py-2 border-2 border-emerald-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-emerald-400 bg-emerald-50 transition-all text-sm"
              placeholder="Create a password"
              required
            />
          </div>
          {error && (
            <div className="text-red-600 text-xs text-center font-semibold bg-red-50 p-2 rounded-lg border border-red-200">
              {error}
            </div>
          )}
          <button
            type="submit"
            className="w-full bg-gradient-to-r from-emerald-500 to-cyan-500 text-white py-2 rounded-xl font-bold shadow-lg hover:from-emerald-600 hover:to-cyan-600 transform hover:scale-105 transition-all duration-200"
            disabled={loading}
          >
            {loading ? "Creating Account..." : "Create Account"}
          </button>
        </form>
        <div className="mt-4 text-center">
          <p className="text-gray-600 text-xs mb-1">
            Already have an account?
          </p>
          <Link
            to="/login"
            className="text-emerald-700 font-semibold hover:text-emerald-800 hover:underline transition-colors"
          >
            Sign In
          </Link>
        </div>
      </div>
    </div>
  );
}

export default SignUp;
