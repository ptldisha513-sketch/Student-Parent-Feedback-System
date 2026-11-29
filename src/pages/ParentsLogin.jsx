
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
  Eye,
  EyeOff,
  ShieldCheck,
  BookOpen,
  GraduationCap,
} from "lucide-react";

function ParentsLogin() {
  const navigate = useNavigate();

  const [formData, setFormData] = useState({
    email: "",
    password: "",
    studentRollNumber: "",
  });

  const [showPassword, setShowPassword] = useState(false);

  const [popup, setPopup] = useState({
    show: false,
    success: false,
    message: "",
    redirect: "",
  });

  const handleChange = (e) => {
    setFormData((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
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

      localStorage.removeItem("studentLoginData");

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
    <div className="min-h-screen bg-[#f5f7fb] flex items-center justify-center px-4 py-8 relative overflow-hidden">

      {/* Background Decoration */}
      <div className="absolute -top-32 -right-32 w-96 h-96 bg-[#d4af37]/10 rounded-full blur-3xl" />
      <div className="absolute -bottom-32 -left-32 w-96 h-96 bg-[#102746]/10 rounded-full blur-3xl" />

      <div className="relative w-full max-w-5xl bg-white rounded-3xl shadow-2xl overflow-hidden grid md:grid-cols-2">

        {/* Left Branding Section */}
        <div className="hidden md:flex flex-col justify-between bg-gradient-to-br from-[#102746] via-[#142f52] to-[#08182d] p-10 text-white relative overflow-hidden">

          <div className="absolute -right-20 -bottom-20 w-72 h-72 border border-[#d4af37]/20 rounded-full" />
          <div className="absolute -right-10 -bottom-10 w-52 h-52 border border-[#d4af37]/20 rounded-full" />

          <div className="relative z-10">

            <div className="flex items-center gap-3 mb-10">
              <div className="w-14 h-14 rounded-2xl bg-[#d4af37] flex items-center justify-center text-[#102746]">
                <GraduationCap size={34} />
              </div>

              <div>
                <h1 className="text-2xl font-extrabold tracking-wider">
                  SPARK
                </h1>
                <p className="text-xs text-[#e5c96b] tracking-[3px]">
                  COLLEGE
                </p>
              </div>
            </div>

            <p className="text-[#e5c96b] font-semibold tracking-widest text-sm mb-4">
              LEARN • GROW • EXCEL
            </p>

            <h2 className="text-4xl font-bold leading-tight mb-5">
              Together We
              <br />
              Build a
              <br />
              <span className="text-[#e5c96b]">Better Future.</span>
            </h2>

            <p className="text-blue-100/80 leading-7 max-w-sm">
              Welcome to the SPARK College Parents Feedback
              Portal. Your suggestions and feedback help us
              create a better educational environment.
            </p>

          </div>

          <div className="relative z-10 space-y-4 mt-12">

            <div className="flex items-center gap-3 text-sm text-blue-100">
              <ShieldCheck className="text-[#e5c96b]" size={21} />
              Secure Parent Login
            </div>

            <div className="flex items-center gap-3 text-sm text-blue-100">
              <BookOpen className="text-[#e5c96b]" size={21} />
              Share Your Valuable Suggestions
            </div>

            <div className="border-t border-white/20 pt-5 text-xs text-blue-200/70">
              SPARK College • Parents Portal
            </div>

          </div>
        </div>

        {/* Login Form */}
        <div className="p-6 sm:p-10 md:p-12">

          <Link
            to="/"
            className="inline-flex items-center gap-2 text-gray-500 hover:text-[#102746] font-medium mb-8 transition"
          >
            <ArrowLeft size={18} />
            Back to Home
          </Link>

          <div className="text-center md:text-left mb-8">

            <div className="w-16 h-16 bg-[#102746] text-[#e5c96b] rounded-2xl flex items-center justify-center mx-auto md:mx-0 mb-5 shadow-lg">
              <Users size={34} />
            </div>

            <p className="text-[#b18b20] font-bold text-xs tracking-[3px] mb-2">
              PARENTS PORTAL
            </p>

            <h1 className="text-3xl font-extrabold text-[#102746]">
              Parents Login
            </h1>

            <p className="text-gray-500 mt-2 text-sm">
              Login to share your feedback about the college.
            </p>

          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            {/* Email */}
            <div>
              <label className="block text-sm font-semibold text-[#102746] mb-2">
                Parent Email Address
              </label>

              <div className="relative">
                <Mail
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  placeholder="Enter parent email"
                  autoComplete="email"
                  className="w-full border border-gray-200 rounded-xl pl-11 pr-4 py-3.5 outline-none transition focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20"
                  required
                />
              </div>
            </div>

            {/* Password */}
            <div>
              <label className="block text-sm font-semibold text-[#102746] mb-2">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={18}
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  name="password"
                  value={formData.password}
                  onChange={handleChange}
                  placeholder="Enter your password"
                  autoComplete="current-password"
                  className="w-full border border-gray-200 rounded-xl pl-11 pr-12 py-3.5 outline-none transition focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20"
                  required
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-gray-400 hover:text-[#102746]"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
                </button>
              </div>

              <p className="text-xs text-gray-400 mt-2">
                Initial password is your Student Roll Number.
              </p>
            </div>

            {/* Student Roll Number */}
            <div>
              <label className="block text-sm font-semibold text-[#102746] mb-2">
                Student Roll Number
              </label>

              <input
                type="text"
                name="studentRollNumber"
                value={formData.studentRollNumber}
                onChange={handleChange}
                placeholder="Enter student's roll number"
                className="w-full border border-gray-200 rounded-xl px-4 py-3.5 outline-none transition focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20"
                required
              />
            </div>

            <button
              type="submit"
              className="w-full bg-[#102746] hover:bg-[#0b192e] text-white font-bold py-4 rounded-xl flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transition duration-300"
            >
              <LogIn size={20} />
              Login to Parents Portal
            </button>

          </form>

          <div className="mt-7 pt-5 border-t border-gray-100 text-center">
            <p className="text-xs text-gray-400">
              <ShieldCheck size={14} className="inline mr-1 text-[#b18b20]" />
              SPARK College • Parents Feedback Management System
            </p>
          </div>

        </div>
      </div>

      {/* Login Popup */}
      {popup.show && (
        <div className="fixed inset-0 bg-[#08182d]/70 backdrop-blur-sm flex items-center justify-center p-4 z-50">

          <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl p-8 text-center">

            {popup.success ? (
              <CheckCircle
                size={75}
                className="text-green-500 mx-auto mb-5"
              />
            ) : (
              <XCircle
                size={75}
                className="text-red-500 mx-auto mb-5"
              />
            )}

            <h2
              className={`text-2xl font-bold mb-3 ${
                popup.success ? "text-green-600" : "text-red-600"
              }`}
            >
              {popup.success ? "Login Successful!" : "Login Failed!"}
            </h2>

            <p className="text-gray-600 mb-6">
              {popup.message}
            </p>

            <button
              onClick={handlePopupClose}
              className={`w-full py-3 rounded-xl text-white font-semibold transition ${
                popup.success
                  ? "bg-[#102746] hover:bg-[#0b192e]"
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
