import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import { GraduationCap, ArrowLeft, LogIn } from "lucide-react";

function StudentLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    rollNumber: "",
    email: "",
    password: "",
    semester: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !formData.rollNumber ||
      !formData.email ||
      !formData.password ||
      !formData.semester
    ) {
      alert("Please fill in all the details.");
      return;
    }

    // Frontend testing only. Django authentication will be added later.
    navigate("/StudentFeedback");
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
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-200 focus:border-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>

            <input
              type="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="Enter your password"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-200 focus:border-blue-500"
              required
            />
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
    </div>
  );
}

export default StudentLogin;