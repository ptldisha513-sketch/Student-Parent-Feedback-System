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

    if (!username.trim() || !password.trim()) {
      setError("Please enter username and password.");
      return;
    }

    if (!captchaInput.trim()) {
      setError("Please enter CAPTCHA.");
      return;
    }

    if (captchaInput.trim() !== captcha) {
      setError("Incorrect CAPTCHA! Please try again.");
      setCaptcha(generateCaptcha());
      setCaptchaInput("");
      return;
    }

    // Demo credentials only
    const adminUsername = "admin";
    const adminPassword = "admin123";

    if (
      username.trim() === adminUsername &&
      password === adminPassword
    ) {
      localStorage.setItem("adminLoggedIn", "true");
      navigate("/AdminDashboard");
    } else {
      setError("Invalid username or password!");
      setCaptcha(generateCaptcha());
      setCaptchaInput("");
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-sky-100 to-blue-200 flex items-center justify-center px-4 py-10">

      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl p-8">

        {/* Header */}
        <div className="text-center mb-8">

          <div className="bg-sky-100 w-20 h-20 rounded-full flex items-center justify-center mx-auto">
            <ShieldCheck size={42} className="text-sky-700" />
          </div>

          <h1 className="text-3xl font-bold text-sky-800 mt-5">
            Admin Login
          </h1>

          <p className="text-gray-500 mt-2">
            Student & Parents Feedback Management System
          </p>

        </div>

        <form onSubmit={handleLogin}>

          {/* Username */}
          <div className="mb-5">

            <label className="block font-semibold text-gray-700 mb-2">
              Username
            </label>

            <div className="relative">

              <User
                size={19}
                className="absolute left-3 top-3.5 text-gray-400"
              />

              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="Enter admin username"
                autoComplete="username"
                className="w-full border border-gray-300 rounded-lg py-3 pl-10 pr-3 focus:outline-none focus:ring-2 focus:ring-sky-400"
              />

            </div>
          </div>

          {/* Password */}
          <div className="mb-5">

            <label className="block font-semibold text-gray-700 mb-2">
              Password
            </label>

            <div className="relative">

              <Lock
                size={19}
                className="absolute left-3 top-3.5 text-gray-400"
              />

              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter admin password"
                autoComplete="current-password"
                className="w-full border border-gray-300 rounded-lg py-3 pl-10 pr-12 focus:outline-none focus:ring-2 focus:ring-sky-400"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-3 top-3.5 text-gray-500"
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

            <label className="block font-semibold text-gray-700 mb-2">
              CAPTCHA Verification
            </label>

            <div className="flex items-center gap-3 mb-3">

              <div className="flex-1 bg-sky-50 border border-sky-200 rounded-lg py-4 text-center select-none">
                <span className="text-2xl font-bold tracking-[6px] text-sky-800 italic">
                  {captcha}
                </span>
              </div>

              <button
                type="button"
                onClick={refreshCaptcha}
                title="Refresh CAPTCHA"
                className="bg-sky-100 text-sky-700 p-3 rounded-lg hover:bg-sky-200"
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
              className="w-full border border-gray-300 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-sky-400"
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
            className="w-full bg-sky-600 hover:bg-sky-700 text-white font-semibold py-3 rounded-lg transition"
          >
            Login
          </button>

        </form>

        {/* Home */}
        <button
          onClick={() => navigate("/")}
          className="w-full mt-4 border border-sky-600 text-sky-700 py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-sky-50"
        >
          <Home size={18} />
          Back to Home
        </button>

        <p className="text-center text-gray-400 text-xs mt-6">
          Admin Access Only
        </p>

      </div>
    </div>
  );
}

export default AdminLogin;