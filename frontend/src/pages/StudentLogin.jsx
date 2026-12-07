
import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import {
  GraduationCap,
  ArrowLeft,
  Mail,
  Lock,
  Hash,
  Eye,
  EyeOff,
  ShieldCheck,
  CheckCircle,
  AlertCircle,
  Sparkles,
} from "lucide-react";

// DEPLOYED BACKEND API
const API_BASE =
  "https://spark-college-backend.onrender.com/api/accounts/";

const api = axios.create({
  baseURL: API_BASE,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

const getCSRFToken = () => {
  const cookies = document.cookie.split(";");

  for (const cookie of cookies) {
    const [name, ...value] = cookie.trim().split("=");

    if (name === "csrftoken") {
      return decodeURIComponent(value.join("="));
    }
  }

  return "";
};

const getCSRFConfig = () => ({
  withCredentials: true,
  headers: {
    "X-CSRFToken": getCSRFToken(),
    "Content-Type": "application/json",
  },
});

export default function StudentLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    rollNumber: "",
    email: "",
    semester: "",
    password: "",
  });

  const [newPassword, setNewPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [showNewPassword, setShowNewPassword] = useState(false);
  const [mode, setMode] = useState("login");
  const [loading, setLoading] = useState(false);

  const [popup, setPopup] = useState({
    type: "",
    message: "",
  });

  const showMessage = (type, message) => {
    setPopup({ type, message });
  };

  const updateField = (e) => {
    const { name, value } = e.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const getStudentDetails = () => {
    const roll = formData.rollNumber.trim();
    const email = formData.email.trim().toLowerCase();
    const semester = Number(formData.semester);

    if (!roll || !email || !formData.semester) {
      showMessage(
        "error",
        "Please enter roll number, email and semester."
      );
      return null;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      showMessage("error", "Please enter a valid email address.");
      return null;
    }

    if (!Number.isInteger(semester) || semester < 1 || semester > 8) {
      showMessage("error", "Semester must be between 1 and 8.");
      return null;
    }

    return { roll, email, semester };
  };

  const prepareCSRF = async () => {
    const response = await api.get("csrf/");

    const token =
      getCSRFToken() ||
      response.data?.csrfToken ||
      response.data?.csrf_token;

    if (!token) {
      throw new Error(
        "CSRF token was not received. Please check backend CSRF and CORS settings."
      );
    }

    return token;
  };

  const finishLogin = async (password) => {
    const details = getStudentDetails();

    if (!details) return;

    const response = await api.post(
      "student/login/",
      {
        roll_number: details.roll,
        email: details.email,
        semester: details.semester,
        password,
      },
      getCSRFConfig()
    );

    if (response.data.password_setup_required) {
      setMode("setup");

      setFormData((previous) => ({
        ...previous,
        password: details.roll,
      }));

      showMessage(
        "success",
        "First login verified. Now create your new password."
      );

      return;
    }

    localStorage.setItem(
      "studentLoginData",
      JSON.stringify({
        rollNumber: response.data.roll_number,
        email: response.data.email,
        semester: response.data.semester,
      })
    );

    showMessage("success", "Login successful!");

    setTimeout(() => {
      navigate("/UserDashboard");
    }, 700);
  };

  // STUDENT LOGIN
  const handleLogin = async (e) => {
    e.preventDefault();

    const details = getStudentDetails();

    if (!details) return;

    if (!formData.password) {
      showMessage("error", "Please enter your password.");
      return;
    }

    setLoading(true);

    try {
      await prepareCSRF();
      await finishLogin(formData.password);
    } catch (error) {
      showMessage(
        "error",
        error.response?.data?.message ||
          error.message ||
          "Unable to login. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // FIRST LOGIN PASSWORD SETUP
  const handlePasswordSetup = async (e) => {
    e.preventDefault();

    const details = getStudentDetails();

    if (!details) return;

    const allowedPasswords = [
      `${details.roll}@`,
      `${details.roll}#`,
      `${details.roll}$`,
      `${details.roll}!`,
      `${details.roll}*`,
    ];

    if (!allowedPasswords.includes(newPassword)) {
      showMessage(
        "error",
        "Password must be your roll number followed by exactly one special character: @, #, $, ! or *."
      );
      return;
    }

    setLoading(true);

    try {
      await prepareCSRF();

      const response = await api.post(
        "student/set-initial-password/",
        {
          roll_number: details.roll,
          email: details.email,
          semester: details.semester,
          temporary_password: details.roll,
          new_password: newPassword,
        },
        getCSRFConfig()
      );

      showMessage(
        "success",
        response.data.message || "Password set successfully."
      );

      setMode("login");

      setFormData((previous) => ({
        ...previous,
        password: newPassword,
      }));

      setNewPassword("");
    } catch (error) {
      showMessage(
        "error",
        error.response?.data?.message ||
          "Unable to set password."
      );
    } finally {
      setLoading(false);
    }
  };

  const goToLogin = () => {
    setMode("login");
    setNewPassword("");
    setPopup({ type: "", message: "" });
  };

  return (
    <div className="min-h-screen bg-[#0b192e] flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-5xl grid md:grid-cols-2 bg-[#102746] rounded-3xl overflow-hidden shadow-2xl border border-[#d4af37]/30">

        {/* LEFT PANEL */}
        <div className="hidden md:flex flex-col justify-between p-10 bg-gradient-to-br from-[#102746] to-[#071326] text-white">
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-[#d4af37] hover:text-white"
            >
              <ArrowLeft size={18} />
              Back to Home
            </Link>

            <div className="mt-20">
              <div className="w-16 h-16 rounded-2xl bg-[#d4af37] flex items-center justify-center mb-7">
                <GraduationCap
                  size={38}
                  className="text-[#0b192e]"
                />
              </div>

              <h1 className="text-4xl font-bold tracking-wide">
                SPARK COLLEGE
              </h1>

              <p className="text-[#d4af37] mt-3 text-lg">
                Student Portal
              </p>

              <p className="text-gray-300 mt-6 leading-7">
                Welcome to the SPARK COLLEGE student feedback portal.
                Login securely and share your valuable feedback.
              </p>
            </div>
          </div>

          <div className="border-t border-[#d4af37]/30 pt-6">
            <div className="flex items-center gap-3 text-[#d4af37]">
              <ShieldCheck size={22} />
              <span className="font-semibold">
                Secure Student Access
              </span>
            </div>

            <p className="text-gray-400 text-sm mt-2">
              Your feedback helps us improve the learning experience.
            </p>
          </div>
        </div>

        {/* RIGHT PANEL */}
        <div className="p-6 sm:p-10 bg-white">
          <div className="md:hidden mb-7">
            <Link
              to="/"
              className="inline-flex items-center gap-2 text-[#102746]"
            >
              <ArrowLeft size={18} />
              Back to Home
            </Link>
          </div>

          <div className="text-center mb-8">
            <div className="w-14 h-14 rounded-2xl bg-[#102746] flex items-center justify-center mx-auto mb-4">
              <GraduationCap
                size={30}
                className="text-[#d4af37]"
              />
            </div>

            <h2 className="text-2xl font-bold text-[#102746]">
              {mode === "login"
                ? "Student Login"
                : "Create Your Password"}
            </h2>

            <p className="text-gray-500 text-sm mt-2">
              {mode === "login"
                ? "Enter your details to continue"
                : "Set your first-login password"}
            </p>
          </div>

          {/* POPUP MESSAGE */}
          {popup.message && (
            <div
              className={`mb-5 p-3 rounded-xl flex gap-2 items-start text-sm ${
                popup.type === "success"
                  ? "bg-green-50 text-green-700 border border-green-200"
                  : "bg-red-50 text-red-700 border border-red-200"
              }`}
            >
              {popup.type === "success" ? (
                <CheckCircle size={18} className="shrink-0 mt-0.5" />
              ) : (
                <AlertCircle size={18} className="shrink-0 mt-0.5" />
              )}

              <span>{popup.message}</span>
            </div>
          )}

          {/* STUDENT DETAILS */}
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Roll Number
              </label>

              <div className="relative">
                <Hash
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  name="rollNumber"
                  value={formData.rollNumber}
                  onChange={updateField}
                  placeholder="Enter your roll number"
                  disabled={mode === "setup"}
                  className="w-full border border-gray-300 rounded-xl py-3 pl-10 pr-4 text-gray-800 outline-none focus:border-[#d4af37] disabled:bg-gray-100"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Email Address
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={updateField}
                  placeholder="Enter your email"
                  disabled={mode === "setup"}
                  className="w-full border border-gray-300 rounded-xl py-3 pl-10 pr-4 text-gray-800 outline-none focus:border-[#d4af37] disabled:bg-gray-100"
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Semester
              </label>

              <div className="relative">
                <GraduationCap
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <select
                  name="semester"
                  value={formData.semester}
                  onChange={updateField}
                  disabled={mode === "setup"}
                  className="w-full border border-gray-300 rounded-xl py-3 pl-10 pr-4 text-gray-800 outline-none focus:border-[#d4af37] disabled:bg-gray-100"
                >
                  <option value="">Select Semester</option>

                  {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                    <option key={sem} value={sem}>
                      Semester {sem}
                    </option>
                  ))}
                </select>
              </div>
            </div>
          </div>

          {/* LOGIN MODE */}
          {mode === "login" && (
            <form onSubmit={handleLogin} className="mt-5">
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={updateField}
                  placeholder="Enter your password"
                  className="w-full border border-gray-300 rounded-xl py-3 pl-10 pr-12 text-gray-800 outline-none focus:border-[#d4af37]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-6 bg-[#102746] hover:bg-[#18385f] text-white font-semibold py-3 rounded-xl transition disabled:opacity-60"
              >
                {loading ? "Please wait..." : "LOGIN"}
              </button>
            </form>
          )}

          {/* FIRST LOGIN PASSWORD SETUP */}
          {mode === "setup" && (
            <form onSubmit={handlePasswordSetup} className="mt-6">
              <div className="bg-[#fff9e8] border border-[#d4af37]/40 rounded-xl p-4 mb-5">
                <div className="flex gap-2 items-center text-[#102746] font-semibold">
                  <Sparkles size={18} />
                  Password Instructions
                </div>

                <p className="text-sm text-gray-700 mt-2">
                  Your new password must be your roll number followed by
                  exactly one special character: @, #, $, ! or *.
                </p>
              </div>

              <label className="block text-sm font-semibold text-gray-700 mb-2">
                New Password
              </label>

              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type={showNewPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="Enter your new password"
                  className="w-full border border-gray-300 rounded-xl py-3 pl-10 pr-12 text-gray-800 outline-none focus:border-[#d4af37]"
                />

                <button
                  type="button"
                  onClick={() =>
                    setShowNewPassword(!showNewPassword)
                  }
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-500"
                >
                  {showNewPassword ? (
                    <EyeOff size={18} />
                  ) : (
                    <Eye size={18} />
                  )}
                </button>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full mt-6 bg-[#102746] hover:bg-[#18385f] text-white font-semibold py-3 rounded-xl disabled:opacity-60"
              >
                {loading ? "Saving..." : "SET PASSWORD"}
              </button>

              <button
                type="button"
                onClick={goToLogin}
                className="w-full mt-3 text-[#102746] font-semibold py-2"
              >
                Back to Login
              </button>
            </form>
          )}

          <p className="text-center text-gray-500 text-xs mt-8">
            © {new Date().getFullYear()} SPARK COLLEGE. All rights reserved.
          </p>
        </div>
      </div>
    </div>
  );
}
