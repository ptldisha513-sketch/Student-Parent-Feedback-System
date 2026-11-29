
import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ShieldCheck,
  User,
  Lock,
  Eye,
  EyeOff,
  Home,
  RefreshCw,
  GraduationCap,
} from "lucide-react";

function generateCaptcha() {
  const characters = "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";
  let captcha = "";

  for (let i = 0; i < 6; i++) {
    captcha += characters.charAt(
      Math.floor(Math.random() * characters.length)
    );
  }

  return captcha;
}

function AdminLogin() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [captcha, setCaptcha] = useState(generateCaptcha);
  const [captchaInput, setCaptchaInput] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");

  const refreshCaptcha = () => {
    setCaptcha(generateCaptcha());
    setCaptchaInput("");
    setError("");
  };

  const handleLogin = (e) => {
    e.preventDefault();
    setError("");

    const enteredUsername = username.trim();

    if (!enteredUsername || !password.trim()) {
      setError("Please enter username and password.");
      return;
    }

    if (!captchaInput.trim()) {
      setError("Please enter CAPTCHA.");
      return;
    }

    if (captchaInput.trim() !== captcha) {
      setError("Incorrect CAPTCHA! Please try again.");
      refreshCaptcha();
      return;
    }

    // Demo Super Admin credentials
    let loggedInAdmin = null;

    if (
      enteredUsername === "admin" &&
      password === "admin123"
    ) {
      loggedInAdmin = {
        username: "admin",
        role: "superadmin",
      };
    } else {
      // Check admin accounts created from Admin Dashboard
      try {
        const savedAdmins = JSON.parse(
          localStorage.getItem("adminAccounts") || "[]"
        );

        if (Array.isArray(savedAdmins)) {
          const matchedAdmin = savedAdmins.find((admin) => {
            const savedUsername =
              admin.username || admin.userName || "";

            return (
              savedUsername.trim().toLowerCase() ===
                enteredUsername.toLowerCase() &&
              admin.password === password
            );
          });

          if (matchedAdmin) {
            loggedInAdmin = {
              username:
                matchedAdmin.username ||
                matchedAdmin.userName ||
                enteredUsername,
              role: matchedAdmin.role || "admin",
            };
          }
        }
      } catch (err) {
        setError("Unable to read admin account details.");
        return;
      }
    }

    if (loggedInAdmin) {
      localStorage.setItem("adminLoggedIn", "true");
      localStorage.setItem("adminRole", loggedInAdmin.role);
      localStorage.setItem("adminUsername", loggedInAdmin.username);

      navigate("/AdminDashboard");
    } else {
      setError("Invalid username or password!");
      setCaptcha(generateCaptcha());
      setCaptchaInput("");
    }
  };

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden">

        {/* Header */}
        <div className="bg-[#101d3a] px-8 py-9 text-center">

          <div className="w-20 h-20 rounded-full bg-white/10 border border-[#d6b45b]/50 flex items-center justify-center mx-auto">
            <ShieldCheck size={42} className="text-[#e4c36b]" />
          </div>

          <div className="flex items-center justify-center gap-2 mt-5">
            <GraduationCap size={24} className="text-[#e4c36b]" />
            <h1 className="text-3xl font-bold text-white">
              SPARK College
            </h1>
          </div>

          <p className="text-[#e4c36b] text-xs tracking-[3px] font-semibold mt-2">
            LEARN • GROW • EXCEL
          </p>

          <h2 className="text-xl font-semibold text-white mt-6">
            Admin Login
          </h2>

          <p className="text-slate-300 text-sm mt-2">
            Student & Parents Feedback Management System
          </p>

        </div>

        {/* Form */}
        <div className="p-8">

          <form onSubmit={handleLogin}>

            {/* Username */}
            <div className="mb-5">
              <label className="block font-semibold text-slate-700 mb-2">
                Username
              </label>

              <div className="relative">
                <User
                  size={19}
                  className="absolute left-3 top-3.5 text-slate-400"
                />

                <input
                  type="text"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                  placeholder="Enter admin username"
                  autoComplete="username"
                  className="w-full border border-slate-300 rounded-lg py-3 pl-10 pr-3 focus:outline-none focus:ring-2 focus:ring-[#c6a34a] focus:border-transparent"
                />
              </div>
            </div>

            {/* Password */}
            <div className="mb-5">
              <label className="block font-semibold text-slate-700 mb-2">
                Password
              </label>

              <div className="relative">
                <Lock
                  size={19}
                  className="absolute left-3 top-3.5 text-slate-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter admin password"
                  autoComplete="current-password"
                  className="w-full border border-slate-300 rounded-lg py-3 pl-10 pr-12 focus:outline-none focus:ring-2 focus:ring-[#c6a34a] focus:border-transparent"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 text-slate-500"
                  aria-label={showPassword ? "Hide password" : "Show password"}
                >
                  {showPassword ? (
                    <EyeOff size={19} />
                  ) : (
                    <Eye size={19} />
                  )}
                </button>
              </div>
            </div>

            {/* CAPTCHA */}
            <div className="mb-5">
              <label className="block font-semibold text-slate-700 mb-2">
                CAPTCHA Verification
              </label>

              <div className="flex items-center gap-3 mb-3">

                <div className="flex-1 bg-slate-100 border border-slate-300 rounded-lg py-4 text-center select-none">
                  <span className="text-2xl font-bold tracking-[6px] text-[#101d3a] italic">
                    {captcha}
                  </span>
                </div>

                <button
                  type="button"
                  onClick={refreshCaptcha}
                  title="Refresh CAPTCHA"
                  className="bg-[#101d3a] text-[#e4c36b] p-3 rounded-lg hover:bg-slate-800 transition"
                >
                  <RefreshCw size={22} />
                </button>

              </div>

              <input
                type="text"
                value={captchaInput}
                onChange={(e) => setCaptchaInput(e.target.value)}
                placeholder="Enter CAPTCHA shown above"
                autoComplete="off"
                className="w-full border border-slate-300 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-[#c6a34a] focus:border-transparent"
              />
            </div>

            {/* Error */}
            {error && (
              <div className="bg-red-50 border border-red-200 text-red-600 p-3 rounded-lg text-sm mb-5">
                {error}
              </div>
            )}

            {/* Login */}
            <button
              type="submit"
              className="w-full bg-[#101d3a] hover:bg-slate-800 text-white font-semibold py-3 rounded-lg transition shadow-md"
            >
              Login to Dashboard
            </button>

          </form>

          {/* Home */}
          <button
            type="button"
            onClick={() => navigate("/")}
            className="w-full mt-4 border border-[#c6a34a] text-[#101d3a] font-semibold py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-amber-50 transition"
          >
            <Home size={18} />
            Back to Home
          </button>

          <p className="text-center text-slate-400 text-xs mt-6">
            Authorized Admin Access Only
          </p>

        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
