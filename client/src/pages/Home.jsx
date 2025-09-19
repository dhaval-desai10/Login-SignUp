import React from "react";
import { useAuth } from "../contexts/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import toast from "react-hot-toast";

const Home = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    toast.success("Successfully logged out. See you soon!");
    logout();
    navigate("/login");
  };

  if (!user) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-emerald-300 via-cyan-200 to-blue-400 p-4">
        <div className="bg-white/90 p-8 rounded-3xl shadow-2xl text-center border border-cyan-200 backdrop-blur-sm max-w-md w-full">
          <div className="w-16 h-16 mx-auto mb-3 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-full flex items-center justify-center">
            <span className="text-white text-2xl font-bold">❓</span>
          </div>
          <h2 className="text-xl font-bold mb-3 text-emerald-700">
            You are not logged in.
          </h2>
          <Link
            to="/login"
            className="text-emerald-700 font-semibold hover:text-emerald-800 hover:underline transition-colors"
          >
            Go to Login
          </Link>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-emerald-300 via-cyan-200 to-blue-400 p-4">
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="bg-white/90 rounded-3xl shadow-2xl p-6 mb-4 backdrop-blur-sm border border-cyan-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <div className="w-12 h-12 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-full flex items-center justify-center">
                <span className="text-white text-lg font-bold">
                  👋
                </span>
              </div>
              <div>
                <h1 className="text-xl font-bold text-emerald-700">
                  Welcome back, {user.firstName}!
                </h1>
                <p className="text-gray-600 text-sm">
                  Great to see you again
                </p>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="bg-gradient-to-r from-red-500 to-pink-500 text-white px-4 py-2 rounded-xl font-semibold shadow-lg hover:from-red-600 hover:to-pink-600 transform hover:scale-105 transition-all duration-200 text-sm"
            >
              Logout
            </button>
          </div>
        </div>

        {/* User Profile Card */}
        <div className="bg-white/90 rounded-3xl shadow-2xl p-6 backdrop-blur-sm border border-cyan-200">
          <div className="text-center mb-6">
            <div className="w-20 h-20 mx-auto mb-3 bg-gradient-to-br from-emerald-400 to-cyan-400 rounded-full flex items-center justify-center">
              <span className="text-white text-2xl font-bold">
                {user.firstName?.charAt(0)?.toUpperCase()}
                {user.lastName?.charAt(0)?.toUpperCase()}
              </span>
            </div>
            <h2 className="text-xl font-bold text-emerald-700 mb-1">
              {user.firstName} {user.lastName}
            </h2>
            <p className="text-gray-600 text-sm">Member Profile</p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-200">
              <div className="flex items-center mb-2">
                <div className="w-8 h-8 bg-emerald-200 rounded-full flex items-center justify-center mr-2">
                  <span className="text-emerald-700 text-sm">👤</span>
                </div>
                <h3 className="text-md font-semibold text-emerald-700">
                  Personal Info
                </h3>
              </div>
              <div className="space-y-2 text-gray-700 text-sm">
                <div>
                  <span className="font-medium text-emerald-600">
                    Full Name:
                  </span>
                  <p className="text-gray-800">
                    {user.firstName} {user.lastName}
                  </p>
                </div>
                <div>
                  <span className="font-medium text-emerald-600">
                    Phone:
                  </span>
                  <p className="text-gray-800">{user.phoneNumber}</p>
                </div>
              </div>
            </div>

            <div className="bg-cyan-50 p-4 rounded-2xl border border-cyan-200">
              <div className="flex items-center mb-2">
                <div className="w-8 h-8 bg-cyan-200 rounded-full flex items-center justify-center mr-2">
                  <span className="text-cyan-700 text-sm">📧</span>
                </div>
                <h3 className="text-md font-semibold text-cyan-700">
                  Contact Info
                </h3>
              </div>
              <div className="space-y-2 text-gray-700 text-sm">
                <div>
                  <span className="font-medium text-cyan-600">
                    Email:
                  </span>
                  <p className="text-gray-800">{user.email}</p>
                </div>
                <div>
                  <span className="font-medium text-cyan-600">
                    Member Since:
                  </span>
                  <p className="text-gray-800">
                    {user.createdAt
                      ? new Date(user.createdAt).toLocaleDateString(
                          "en-US",
                          {
                            year: "numeric",
                            month: "long",
                            day: "numeric",
                          }
                        )
                      : "N/A"}
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-4 text-center">
            <div className="bg-gradient-to-r from-emerald-100 to-cyan-100 p-4 rounded-2xl border border-emerald-200">
              <h3 className="text-md font-semibold text-emerald-700 mb-1">
                🎉 Account Active
              </h3>
              <p className="text-gray-600 text-sm">
                Your account is successfully verified and active.
                Enjoy using our platform!
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
