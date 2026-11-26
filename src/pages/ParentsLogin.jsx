import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Users,
  ArrowLeft,
  LogIn,
  Mail,
  Lock,
} from "lucide-react";

function ParentsLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    studentRollNumber: "",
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
      !formData.email ||
      !formData.password ||
      !formData.studentRollNumber
    ) {
      alert("Please fill in all details.");
      return;
    }

    // Temporary frontend navigation.
    // Django backend authentication will be added later.
    navigate("/ParentsFeedback");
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
            <Users size={34} />
          </div>

          <h1 className="text-3xl font-bold text-gray-800">
            Parents Login
          </h1>

          <p className="text-gray-500 mt-2">
            Login to share your feedback about the college.
          </p>

        </div>

        <form onSubmit={handleSubmit} className="space-y-5">

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Parent Email Address
            </label>

            <div className="relative">
              <Mail
                size={18}
                className="absolute left-3 top-3.5 text-gray-400"
              />

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter parent email"
                className="w-full border border-gray-300 rounded-xl pl-10 pr-4 py-3 focus:ring-2 focus:ring-blue-200 focus:border-blue-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Password
            </label>

            <div className="relative">
              <Lock
                size={18}
                className="absolute left-3 top-3.5 text-gray-400"
              />

              <input
                type="password"
                name="password"
                value={formData.password}
                onChange={handleChange}
                placeholder="Enter your password"
                className="w-full border border-gray-300 rounded-xl pl-10 pr-4 py-3 focus:ring-2 focus:ring-blue-200 focus:border-blue-500"
                required
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-2">
              Student Roll Number
            </label>

            <input
              type="text"
              name="studentRollNumber"
              value={formData.studentRollNumber}
              onChange={handleChange}
              placeholder="Enter student's roll number"
              className="w-full border border-gray-300 rounded-xl px-4 py-3 focus:ring-2 focus:ring-blue-200 focus:border-blue-500"
              required
            />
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
          Parents Feedback Management System
        </p>

      </div>
    </div>
  );
}

export default ParentsLogin;