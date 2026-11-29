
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
  ShieldCheck,
  BookOpen,
  Sparkles,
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

    localStorage.removeItem("parentLoginData");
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
              Your Voice
              <br />
              Makes Us
              <br />
              <span className="text-[#e5c96b]">Better.</span>
            </h2>

            <p className="text-blue-100/80 leading-7 max-w-sm">
              Welcome to the SPARK College Student Feedback
              Management System. Share your valuable feedback
              and help us improve your learning experience.
            </p>
          </div>

          <div className="relative z-10 space-y-4 mt-12">
            <div className="flex items-center gap-3 text-sm text-blue-100">
              <ShieldCheck className="text-[#e5c96b]" size={21} />
              Secure Student Login
            </div>
            <div className="flex items-center gap-3 text-sm text-blue-100">
              <BookOpen className="text-[#e5c96b]" size={21} />
              Better Learning Experience
            </div>
            <div className="border-t border-white/20 pt-5 text-xs text-blue-200/70">
              SPARK College • Student Portal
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
              <GraduationCap size={35} />
            </div>

            <p className="text-[#b18b20] font-bold text-xs tracking-[3px] mb-2">
              STUDENT PORTAL
            </p>

            <h1 className="text-3xl font-extrabold text-[#102746]">
              Student Login
            </h1>

            <p className="text-gray-500 mt-2 text-sm">
              Login to submit your college feedback.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">

            <div>
              <label className="block text-sm font-semibold text-[#102746] mb-2">
                Student Roll Number
              </label>

              <input
                type="text"
                name="rollNumber"
                value={formData.rollNumber}
                onChange={handleChange}
                placeholder="Enter your roll number"
                autoComplete="username"
                className="w-full border border-gray-200 rounded-xl px-4 py-3.5 outline-none transition focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#102746] mb-2">
                Email Address
              </label>

              <input
                type="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="Enter your email"
                autoComplete="email"
                className="w-full border border-gray-200 rounded-xl px-4 py-3.5 outline-none transition focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20"
                required
              />
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#102746] mb-2">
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
                  className="w-full border border-gray-200 rounded-xl px-4 pr-12 py-3.5 outline-none transition focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20"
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
                Initial password is your roll number.
              </p>
            </div>

            <div>
              <label className="block text-sm font-semibold text-[#102746] mb-2">
                Semester
              </label>

              <select
                name="semester"
                value={formData.semester}
                onChange={handleChange}
                className="w-full border border-gray-200 rounded-xl px-4 py-3.5 bg-white outline-none transition focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20"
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
              className="w-full bg-[#102746] hover:bg-[#0b192e] text-white font-bold py-4 rounded-xl flex items-center justify-center gap-3 shadow-lg hover:shadow-xl transition duration-300"
            >
              <LogIn size={20} />
              Login to Student Portal
            </button>

          </form>

          <div className="mt-7 pt-5 border-t border-gray-100 text-center">
            <p className="text-xs text-gray-400">
              <ShieldCheck size={14} className="inline mr-1 text-[#b18b20]" />
              SPARK College • Student Feedback Management System
            </p>
          </div>

        </div>
      </div>

      {/* Login Popup */}
      {popup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#08182d]/70 backdrop-blur-sm p-4">
          <div className="bg-white w-full max-w-sm rounded-3xl shadow-2xl p-8 text-center">

            {popup.type === "success" ? (
              <CheckCircle
                size={75}
                className="mx-auto text-green-500 mb-5"
                strokeWidth={2}
              />
            ) : (
              <XCircle
                size={75}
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
                ? "Login Successful!"
                : "Login Unsuccessful!"}
            </h2>

            <p className="text-gray-600">
              {popup.message}
            </p>

            {popup.type === "error" && (
              <button
                onClick={() => setPopup(null)}
                className="mt-6 bg-[#102746] hover:bg-[#0b192e] text-white px-8 py-3 rounded-xl font-semibold transition"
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
