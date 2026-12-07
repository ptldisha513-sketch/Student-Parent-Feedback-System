
import React, { useState } from "react";
import axios from "axios";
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
  Mail,
  KeyRound,
  ArrowLeft,
} from "lucide-react";

const API_URL = "https://spark-college-backend.onrender.com/api/accounts";

const api = axios.create({
  baseURL: API_URL,
  withCredentials: true,
});

function generateCaptcha() {
  const characters =
    "ABCDEFGHJKLMNPQRSTUVWXYZabcdefghjkmnpqrstuvwxyz23456789";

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

  const [mode, setMode] = useState("login");

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [captcha, setCaptcha] = useState(generateCaptcha);
  const [captchaInput, setCaptchaInput] = useState("");

  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");

  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  // ==========================================
  // CAPTCHA REFRESH
  // ==========================================

  const refreshCaptcha = () => {
    setCaptcha(generateCaptcha());
    setCaptchaInput("");
    setError("");
  };

  // ==========================================
  // CSRF SECURITY TOKEN
  // Read token from backend JSON response.
  // Do not depend on document.cookie because
  // frontend and backend are on different domains.
  // ==========================================

  const getSecurityToken = async () => {
    const response = await api.get("/csrf/");

    const token =
      response.data?.csrfToken ||
      response.data?.csrf_token;

    if (!token) {
      throw new Error(
        "Security token not received from server. Please refresh the page."
      );
    }

    return token;
  };

  // ==========================================
  // ADMIN LOGIN
  // ==========================================

  const handleLogin = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!username.trim() || !password) {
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

    try {
      setLoading(true);

      const csrfToken = await getSecurityToken();

      const response = await api.post(
        "/admin-login/",
        {
          username: username.trim(),
          password,
        },
        {
          headers: {
            "Content-Type": "application/json",
            "X-CSRFToken": csrfToken,
          },
        }
      );

      if (response.status === 200) {
        localStorage.setItem("adminLoggedIn", "true");
        localStorage.setItem("adminRole", response.data.role);
        localStorage.setItem("adminUsername", response.data.username);

        navigate("/AdminDashboard", { replace: true });
      }
    } catch (err) {
      console.error("Admin login error:", err);

      if (err.response?.status === 401) {
        setError("Invalid admin username or password.");
      } else if (err.response?.status === 403) {
        setError(
          "Security verification failed. Please refresh and try again."
        );
      } else {
        setError(
          err.response?.data?.message ||
          err.message ||
          "Unable to connect to server."
        );
      }

      setCaptcha(generateCaptcha());
      setCaptchaInput("");
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // ADMIN FORGOT PASSWORD - SEND OTP
  // ==========================================

  const handleSendOTP = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!email.trim()) {
      setError("Please enter your registered admin email.");
      return;
    }

    try {
      setLoading(true);

      const csrfToken = await getSecurityToken();

      const response = await api.post(
        "/admin-forgot-password/",
        {
          email: email.trim(),
        },
        {
          headers: {
            "Content-Type": "application/json",
            "X-CSRFToken": csrfToken,
          },
        }
      );

      setSuccess(
        response.data.message ||
        "If this email belongs to an admin account, an OTP has been sent."
      );

      setMode("reset");
    } catch (err) {
      console.error("Admin forgot password error:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Unable to send OTP. Please check the server and email settings."
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // ADMIN RESET PASSWORD
  // ==========================================

  const handleResetPassword = async (e) => {
    e.preventDefault();

    setError("");
    setSuccess("");

    if (!email.trim() || !otp.trim() || !newPassword || !confirmPassword) {
      setError("Please complete all fields.");
      return;
    }

    if (!/^\d{6}$/.test(otp.trim())) {
      setError("Please enter the 6-digit OTP.");
      return;
    }

    if (newPassword.length < 8) {
      setError("New password must contain at least 8 characters.");
      return;
    }

    if (newPassword !== confirmPassword) {
      setError("New password and confirm password do not match.");
      return;
    }

    try {
      setLoading(true);

      const csrfToken = await getSecurityToken();

      const response = await api.post(
        "/admin-reset-password/",
        {
          email: email.trim(),
          otp: otp.trim(),
          new_password: newPassword,
        },
        {
          headers: {
            "Content-Type": "application/json",
            "X-CSRFToken": csrfToken,
          },
        }
      );

      setSuccess(
        response.data.message ||
        "Password reset successfully. Please log in with your new password."
      );

      setPassword("");
      setNewPassword("");
      setConfirmPassword("");
      setOtp("");

      setTimeout(() => {
        setMode("login");
        setSuccess("");
      }, 2500);
    } catch (err) {
      console.error("Admin password reset error:", err);

      setError(
        err.response?.data?.message ||
        err.message ||
        "Password reset failed. Check the OTP and try again."
      );
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // BACK TO LOGIN
  // ==========================================

  const goToLogin = () => {
    setMode("login");
    setError("");
    setSuccess("");
    setOtp("");
    setNewPassword("");
    setConfirmPassword("");
  };

  // ==========================================
  // UI
  // ==========================================

  return (
    <div className="min-h-screen bg-slate-100 flex items-center justify-center px-4 py-10">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-xl overflow-hidden">

        {/* HEADER */}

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
            {mode === "login"
              ? "Admin Login"
              : mode === "forgot"
              ? "Forgot Password"
              : "Reset Password"}
          </h2>

          <p className="text-slate-300 text-sm mt-2">
            Student & Parents Feedback Management System
          </p>
        </div>

        {/* FORM CONTENT */}

        <div className="p-8">

          {/* ==================================
              LOGIN FORM
          ================================== */}

          {mode === "login" && (
            <form onSubmit={handleLogin}>

              {/* USERNAME */}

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
                    disabled={loading}
                    className="w-full border border-slate-300 rounded-lg py-3 pl-10 pr-3 focus:outline-none focus:ring-2 focus:ring-[#c6a34a]"
                  />
                </div>
              </div>

              {/* PASSWORD */}

              <div className="mb-2">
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
                    disabled={loading}
                    className="w-full border border-slate-300 rounded-lg py-3 pl-10 pr-12 focus:outline-none focus:ring-2 focus:ring-[#c6a34a]"
                  />

                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute right-3 top-3.5 text-slate-500"
                    aria-label={
                      showPassword ? "Hide password" : "Show password"
                    }
                  >
                    {showPassword
                      ? <EyeOff size={19} />
                      : <Eye size={19} />}
                  </button>
                </div>
              </div>

              {/* FORGOT PASSWORD */}

              <div className="text-right mb-5">
                <button
                  type="button"
                  onClick={() => {
                    setMode("forgot");
                    setError("");
                    setSuccess("");
                  }}
                  className="text-sm font-semibold text-[#9b782d] hover:underline"
                >
                  Forgot Password?
                </button>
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
                  disabled={loading}
                  className="w-full border border-slate-300 rounded-lg py-3 px-4 focus:outline-none focus:ring-2 focus:ring-[#c6a34a]"
                />
              </div>

              {/* LOGIN BUTTON */}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#101d3a] hover:bg-slate-800 disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition shadow-md"
              >
                {loading ? "Verifying..." : "Login to Dashboard"}
              </button>
            </form>
          )}

          {/* ==================================
              FORGOT PASSWORD FORM
          ================================== */}

          {mode === "forgot" && (
            <form onSubmit={handleSendOTP}>

              <p className="text-sm text-slate-600 mb-5">
                Enter the registered email address linked to your admin account.
                We will send a password-reset OTP if the account is eligible.
              </p>

              <label className="block font-semibold text-slate-700 mb-2">
                Registered Admin Email
              </label>

              <div className="relative mb-5">
                <Mail
                  size={19}
                  className="absolute left-3 top-3.5 text-slate-400"
                />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter registered email"
                  autoComplete="email"
                  disabled={loading}
                  className="w-full border border-slate-300 rounded-lg py-3 pl-10 pr-3 focus:outline-none focus:ring-2 focus:ring-[#c6a34a]"
                />
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#101d3a] hover:bg-slate-800 disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition"
              >
                {loading ? "Sending OTP..." : "Send OTP"}
              </button>

              <button
                type="button"
                onClick={goToLogin}
                disabled={loading}
                className="w-full mt-4 border border-[#c6a34a] text-[#101d3a] font-semibold py-3 rounded-lg flex items-center justify-center gap-2 hover:bg-amber-50 transition"
              >
                <ArrowLeft size={18} />
                Back to Login
              </button>
            </form>
          )}

          {/* ==================================
              RESET PASSWORD FORM
          ================================== */}

          {mode === "reset" && (
            <form onSubmit={handleResetPassword}>

              <p className="text-sm text-slate-600 mb-5">
                Enter the OTP sent to your registered email and choose a new password.
              </p>

              {/* REGISTERED EMAIL */}

              <label className="block font-semibold text-slate-700 mb-2">
                Registered Email
              </label>

              <div className="relative mb-4">
                <Mail
                  size={19}
                  className="absolute left-3 top-3.5 text-slate-400"
                />

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Registered admin email"
                  disabled={loading}
                  className="w-full border border-slate-300 rounded-lg py-3 pl-10 pr-3 focus:outline-none focus:ring-2 focus:ring-[#c6a34a]"
                />
              </div>

              {/* OTP */}

              <label className="block font-semibold text-slate-700 mb-2">
                6-Digit OTP
              </label>

              <div className="relative mb-4">
                <KeyRound
                  size={19}
                  className="absolute left-3 top-3.5 text-slate-400"
                />

                <input
                  type="text"
                  inputMode="numeric"
                  maxLength={6}
                  value={otp}
                  onChange={(e) =>
                    setOtp(e.target.value.replace(/\D/g, ""))
                  }
                  placeholder="Enter OTP"
                  autoComplete="one-time-code"
                  disabled={loading}
                  className="w-full border border-slate-300 rounded-lg py-3 pl-10 pr-3 tracking-widest focus:outline-none focus:ring-2 focus:ring-[#c6a34a]"
                />
              </div>

              {/* NEW PASSWORD */}

              <label className="block font-semibold text-slate-700 mb-2">
                New Password
              </label>

              <div className="relative mb-4">
                <Lock
                  size={19}
                  className="absolute left-3 top-3.5 text-slate-400"
                />

                <input
                  type={showPassword ? "text" : "password"}
                  value={newPassword}
                  onChange={(e) => setNewPassword(e.target.value)}
                  placeholder="At least 8 characters"
                  autoComplete="new-password"
                  disabled={loading}
                  className="w-full border border-slate-300 rounded-lg py-3 pl-10 pr-12 focus:outline-none focus:ring-2 focus:ring-[#c6a34a]"
                />

                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-3 top-3.5 text-slate-500"
                  aria-label={
                    showPassword ? "Hide password" : "Show password"
                  }
                >
                  {showPassword
                    ? <EyeOff size={19} />
                    : <Eye size={19} />}
                </button>
              </div>

              {/* CONFIRM PASSWORD */}

              <label className="block font-semibold text-slate-700 mb-2">
                Confirm New Password
              </label>

              <div className="relative mb-5">
                <Lock
                  size={19}
                  className="absolute left-3 top-3.5 text-slate-400"
                />

                <input
                  type="password"
                  value={confirmPassword}
                  onChange={(e) => setConfirmPassword(e.target.value)}
                  placeholder="Confirm new password"
                  autoComplete="new-password"
                  disabled={loading}
                  className="w-full border border-slate-300 rounded-lg py-3 pl-10 pr-3 focus:outline-none focus:ring-2 focus:ring-[#c6a34a]"
                />
              </div>

              {/* RESET BUTTON */}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-[#101d3a] hover:bg-slate-800 disabled:opacity-60 text-white font-semibold py-3 rounded-lg transition"
              >
                {loading ? "Resetting Password..." : "Reset Password"}
              </button>

              {/* REQUEST NEW OTP */}

              <button
                type="button"
                onClick={() => {
                  setMode("forgot");
                  setOtp("");
                  setError("");
                  setSuccess("");
                }}
                disabled={loading}
                className="w-full mt-4 text-sm font-semibold text-[#9b782d] hover:underline"
              >
                Request a new OTP
              </button>
            </form>
          )}

          {/* ERROR MESSAGE */}

          {error && (
            <div className="bg-red-50 border border-red-200 text-red-600 p-3 rounded-lg text-sm mt-5">
              {error}
            </div>
          )}

          {/* SUCCESS MESSAGE */}

          {success && (
            <div className="bg-green-50 border border-green-200 text-green-700 p-3 rounded-lg text-sm mt-5">
              {success}
            </div>
          )}

          {/* BACK TO HOME */}

          <button
            type="button"
            onClick={() => navigate("/")}
            disabled={loading}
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

