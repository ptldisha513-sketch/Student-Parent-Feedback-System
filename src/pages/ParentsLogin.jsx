import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  Users,
  ArrowLeft,
  LogIn,
  Mail,
  Lock,
  CheckCircle,
  XCircle,
} from "lucide-react";

function ParentsLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    studentRollNumber: "",
  });

  const [popup, setPopup] = useState({
    show: false,
    success: false,
    message: "",
    redirect: "",
  });

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const email = formData.email.trim().toLowerCase();
    const rollNumber = formData.studentRollNumber.trim();
    const password = formData.password.trim();

    if (!email || !password || !rollNumber) {
      setPopup({
        show: true,
        success: false,
        message: "Please fill in all details.",
        redirect: "",
      });
      return;
    }

    // Initial password must match Student Roll Number
    if (password !== rollNumber) {
      setPopup({
        show: true,
        success: false,
        message:
          "Invalid password! Your initial password is your Student Roll Number.",
        redirect: "",
      });
      return;
    }

    try {
      let feedbackData = JSON.parse(
        localStorage.getItem("parentFeedback") || "[]"
      );

      if (!Array.isArray(feedbackData)) {
        feedbackData = feedbackData ? [feedbackData] : [];
      }

      const existingFeedback = feedbackData.find((feedback) => {
        return (
          String(feedback.rollNumber || "").trim().toLowerCase() ===
            rollNumber.toLowerCase() &&
          String(feedback.email || "").trim().toLowerCase() === email
        );
      });

      const loginData = {
        email,
        password,
        rollNumber,
      };

      localStorage.setItem(
        "parentLoginData",
        JSON.stringify(loginData)
      );

      if (existingFeedback) {
        setPopup({
          show: true,
          success: true,
          message:
            "Login successful! Your submitted feedback is available.",
          redirect: "/UserDashboard",
        });
      } else {
        setPopup({
          show: true,
          success: true,
          message:
            "Login successful! You can now submit your feedback.",
          redirect: "/UserDashboard",
        });
      }
    } catch (error) {
      console.error("Login error:", error);

      setPopup({
        show: true,
        success: false,
        message: "Something went wrong. Please try again.",
        redirect: "",
      });
    }
  };

  const handlePopupClose = () => {
    if (popup.redirect) {
      navigate(popup.redirect);
    }

    setPopup({
      show: false,
      success: false,
      message: "",
      redirect: "",
    });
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

            <p className="text-xs text-gray-500 mt-2">
              Initial password is your Student Roll Number.
            </p>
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

      {popup.show && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">

          <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl p-7 text-center">

            {popup.success ? (
              <CheckCircle
                size={65}
                className="text-green-500 mx-auto mb-4"
              />
            ) : (
              <XCircle
                size={65}
                className="text-red-500 mx-auto mb-4"
              />
            )}

            <h2 className="text-2xl font-bold text-gray-800 mb-3">
              {popup.success ? "Success!" : "Login Failed!"}
            </h2>

            <p className="text-gray-600 mb-6">
              {popup.message}
            </p>

            <button
              onClick={handlePopupClose}
              className={`w-full py-3 rounded-xl text-white font-semibold ${
                popup.success
                  ? "bg-blue-600 hover:bg-blue-700"
                  : "bg-red-500 hover:bg-red-600"
              }`}
            >
              OK
            </button>

          </div>
        </div>
      )}

    </div>
  );
}

export default ParentsLogin;