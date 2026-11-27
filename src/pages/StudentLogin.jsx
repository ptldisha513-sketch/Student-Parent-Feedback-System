import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  GraduationCap,
  ArrowLeft,
  LogIn,
  CheckCircle,
  XCircle,
  Eye,
  EyeOff,
} from "lucide-react";

function StudentLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    rollNumber: "",
    email: "",
    password: "",
    semester: "",
  });

  const [popup, setPopup] = useState(null);
  const [showPassword, setShowPassword] = useState(false);

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
    setPopup(null);
  };

  const showPopup = (type, message) => {
    setPopup({ type, message });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const rollNumber = formData.rollNumber.trim();
    const email = formData.email.trim().toLowerCase();
    const semester = String(formData.semester);
    const password = formData.password;

    if (!rollNumber || !email || !password || !semester) {
      showPopup("error", "Please fill in all the details.");
      return;
    }

    if (password !== rollNumber) {
      showPopup("error", "Invalid password. Please check your details.");
      return;
    }

    const loginData = {
      rollNumber,
      email,
      password,
      semester,
    };

    localStorage.setItem(
      "studentLoginData",
      JSON.stringify(loginData)
    );

    showPopup("success", "You have logged in successfully!");

    setTimeout(() => {
      navigate("/UserDashboard");
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 via-white to-sky-100 flex items-center justify-center p-4">

      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl p-8">

        <Link
          to="/"
          className="inline-flex items-center gap-2 text-gray-500 hover:text-blue-600 mb-6"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-blue-100 text-blue-600 rounded-2xl flex items-center justify-center mx-auto mb-4">
            <GraduationCap size={34} />
          </div>

          <h1 className="text-3xl font-bold text-gray-800">
            Student Login
          </h1>

          <p className="text-gray-500 mt-2">
            Login to submit your college feedback
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Student Roll Number
            </label>

            <input
              type="text"
              name="rollNumber"
              value={formData.rollNumber}
              onChange={handleChange}
              placeholder="Enter your roll number"
              autoComplete="username"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-200 focus:border-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Email Address
            </label>

            <input
              type="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="Enter your email"
              autoComplete="email"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-200 focus:border-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                autoComplete="current-password"
                className="w-full border border-gray-300 rounded-xl px-4 pr-12 py-3 focus:ring-2 focus:ring-blue-200 focus:border-blue-500"
                required
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500 hover:text-blue-600"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
              </button>
            </div>

            <p className="text-xs text-gray-400 mt-1">
              Initial password is your roll number.
            </p>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Semester
            </label>

            <select
              name="semester"
              value={formData.semester}
              onChange={handleChange}
              className="w-full border border-gray-300 rounded-xl px-4 py-3 bg-white focus:ring-2 focus:ring-blue-200 focus:border-blue-500"
              required
            >
              <option value="">Select Semester</option>

              {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                <option key={sem} value={sem}>
                  Semester {sem}
                </option>
              ))}
            </select>
          </div>

          <button
            type="submit"
            className="w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-xl flex items-center justify-center gap-2 shadow-md"
          >
            <LogIn size={20} />
            Login
          </button>

        </form>

        <p className="text-center text-sm text-gray-500 mt-6">
          Student Feedback Management System
        </p>
      </div>

      {popup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl p-8 text-center">

            {popup.type === "success" ? (
              <CheckCircle
                size={85}
                className="mx-auto text-green-500 mb-5"
                strokeWidth={2}
              />
            ) : (
              <XCircle
                size={85}
                className="mx-auto text-red-500 mb-5"
                strokeWidth={2}
              />
            )}

            <h2
              className={`text-2xl font-bold mb-3 ${
                popup.type === "success"
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >
              {popup.type === "success"
                ? "Login Successfully!"
                : "Login Unsuccessful!"}
            </h2>

            <p className="text-gray-600">
              {popup.message}
            </p>

            {popup.type === "error" && (
              <button
                onClick={() => setPopup(null)}
                className="mt-6 bg-red-500 hover:bg-red-600 text-white px-8 py-2 rounded-xl font-semibold"
              >
                Try Again
              </button>
            )}

          </div>
        </div>
      )}

    </div>
  );
}

export default StudentLogin;