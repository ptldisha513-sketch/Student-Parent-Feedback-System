
import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  GraduationCap,
  Users,
  User,
  Mail,
  BookOpen,
  MessageSquare,
  Eye,
  LogOut,
  ClipboardCheck,
  CalendarDays,
  ShieldCheck,
  ArrowRight,
  Sparkles,
} from "lucide-react";

const STUDENT_API_URL = "https://spark-college-backend.onrender.com/api/student-feedback/";
const PARENT_API_URL = "https://spark-college-backend.onrender.com/api/student-feedback/parent/";

function UserDashboard() {
  const navigate = useNavigate();

  let student = null;
  let parent = null;

  try {
    student = JSON.parse(localStorage.getItem("studentLoginData") || "null");
    parent = JSON.parse(localStorage.getItem("parentLoginData") || "null");
  } catch (error) {
    console.error("Login data error:", error);
  }

  const isStudent = !!student;
  const user = isStudent ? student : parent;

  const [myFeedback, setMyFeedback] = useState(null);
  const [loading, setLoading] = useState(!!user);
  const [loadError, setLoadError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const loadFeedback = async () => {
      if (!user) {
        setLoading(false);
        return;
      }

      setLoading(true);
      setLoadError("");
      setMyFeedback(null);

      try {
        const loginRoll = String(
          isStudent
            ? student?.rollNumber || ""
            : parent?.rollNumber || parent?.studentRollNumber || ""
        ).trim();

        const loginEmail = String(user.email || "").trim();

        if (!loginRoll || !loginEmail) {
          throw new Error("Login roll number or email is missing.");
        }

        const params = new URLSearchParams({
          roll_number: loginRoll,
          email: loginEmail,
        });

        if (isStudent) {
          params.set("semester", String(student?.semester || "").trim());
        }

        const apiUrl = isStudent ? STUDENT_API_URL : PARENT_API_URL;

        const response = await fetch(`${apiUrl}?${params.toString()}`);

        if (!response.ok) {
          throw new Error(`Feedback loading failed. Status: ${response.status}`);
        }

        const data = await response.json();

        const feedbackList = Array.isArray(data)
          ? data
          : Array.isArray(data.results)
          ? data.results
          : [];

        const normalizedRoll = loginRoll.toLowerCase();
        const normalizedEmail = loginEmail.toLowerCase();

        const found = feedbackList.find((item) => {
          const recordRoll = String(
            item.roll_number || item.rollNumber || ""
          ).trim().toLowerCase();

          const recordEmail = String(item.email || "")
            .trim()
            .toLowerCase();

          if (
            recordRoll !== normalizedRoll ||
            recordEmail !== normalizedEmail
          ) {
            return false;
          }

          if (isStudent) {
            return (
              String(item.semester || "").trim() ===
              String(student?.semester || "").trim()
            );
          }

          return true;
        });

        if (!cancelled) {
          setMyFeedback(found || null);
        }
      } catch (error) {
        console.error(
          isStudent
            ? "Student feedback loading error:"
            : "Parent feedback loading error:",
          error
        );

        if (!cancelled) {
          setMyFeedback(null);
          setLoadError("Unable to check feedback status. Please try again.");
        }
      } finally {
        if (!cancelled) {
          setLoading(false);
        }
      }
    };

    loadFeedback();

    return () => {
      cancelled = true;
    };
  }, []);

  const submittedAt =
    myFeedback?.submitted_at || myFeedback?.submittedAt;

  const submittedDate = submittedAt
    ? new Date(submittedAt).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
    : "Date not available";

  const handleLogout = () => {
    localStorage.removeItem("studentLoginData");
    localStorage.removeItem("parentLoginData");
    navigate("/");
  };

  if (!user) {
    return (
      <div className="min-h-screen bg-[#f5f7fb] flex items-center justify-center p-5">
        <div className="bg-white rounded-3xl shadow-xl p-10 text-center max-w-md w-full">
          <div className="w-16 h-16 bg-[#102746] text-[#e5c96b] rounded-2xl flex items-center justify-center mx-auto mb-5">
            <ShieldCheck size={34} />
          </div>

          <h2 className="text-2xl font-bold text-[#102746]">
            Please Login First
          </h2>

          <p className="text-gray-500 mt-2">
            Please login to access your dashboard.
          </p>

          <button
            onClick={() => navigate("/")}
            className="mt-6 bg-[#102746] hover:bg-[#0b192e] text-white px-7 py-3 rounded-xl font-semibold transition"
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-[#f5f7fb]">
      <nav className="bg-[#102746] text-white px-5 md:px-10 py-4 shadow-lg">
        <div className="max-w-7xl mx-auto flex justify-between items-center gap-3">
          <div className="flex items-center gap-3">
            <div className="w-11 h-11 bg-[#d4af37] text-[#102746] rounded-xl flex items-center justify-center">
              <GraduationCap size={27} />
            </div>

            <div>
              <h1 className="text-xl font-extrabold tracking-wider">
                SPARK
              </h1>
              <p className="text-[10px] tracking-[3px] text-[#e5c96b]">
                COLLEGE
              </p>
            </div>
          </div>

          <div className="hidden sm:block text-center">
            <p className="font-semibold text-sm">
              {isStudent ? "Student Dashboard" : "Parents Dashboard"}
            </p>
            <p className="text-xs text-blue-200">
              LEARN • GROW • EXCEL
            </p>
          </div>

          <button
            onClick={handleLogout}
            className="flex items-center gap-2 bg-white text-[#102746] hover:bg-[#e5c96b] px-4 py-2.5 rounded-xl font-semibold text-sm transition"
          >
            <LogOut size={17} />
            Logout
          </button>
        </div>
      </nav>

      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="relative overflow-hidden bg-gradient-to-r from-[#102746] to-[#1c416b] rounded-3xl p-7 md:p-10 text-white shadow-lg mb-9">
          <div className="absolute -right-12 -top-16 w-64 h-64 border border-white/10 rounded-full" />
          <div className="absolute -right-5 -top-9 w-44 h-44 border border-[#d4af37]/20 rounded-full" />

          <div className="relative z-10">
            <div className="flex items-center gap-2 text-[#e5c96b] text-sm font-semibold mb-3">
              <Sparkles size={17} />
              WELCOME TO SPARK COLLEGE
            </div>

            <h2 className="text-3xl md:text-4xl font-bold">
              Welcome!
            </h2>

            <p className="text-blue-100 mt-3 max-w-xl leading-7">
              {isStudent
                ? "Your student portal is ready. Share your valuable feedback and help us improve the learning experience."
                : "Your parent portal is ready. Your valuable suggestions help us build a better educational environment."}
            </p>

            <p className="text-[#e5c96b] text-sm mt-5 font-semibold tracking-wide">
              LEARN • GROW • EXCEL
            </p>
          </div>
        </div>

        <div className="flex items-center gap-3 mb-5">
          <div className="w-11 h-11 bg-[#102746] text-[#e5c96b] rounded-xl flex items-center justify-center">
            {isStudent ? <GraduationCap size={25} /> : <Users size={25} />}
          </div>

          <div>
            <h2 className="text-xl font-bold text-[#102746]">
              {isStudent ? "Student Information" : "Parent Information"}
            </h2>
            <p className="text-sm text-gray-500">
              Your registered account details
            </p>
          </div>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-10">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="w-12 h-12 bg-[#102746]/10 text-[#102746] rounded-xl flex items-center justify-center mb-4">
              <User size={25} />
            </div>

            <p className="text-sm text-gray-500 mb-1">
              {isStudent ? "Roll Number" : "Student Roll Number"}
            </p>

            <p className="font-bold text-lg text-[#102746] break-all">
              {user.rollNumber || user.studentRollNumber}
            </p>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="w-12 h-12 bg-[#d4af37]/15 text-[#a27b12] rounded-xl flex items-center justify-center mb-4">
              <Mail size={25} />
            </div>

            <p className="text-sm text-gray-500 mb-1">Email Address</p>

            <p className="font-bold text-lg text-[#102746] break-all">
              {user.email}
            </p>
          </div>

          {isStudent && (
            <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition">
              <div className="w-12 h-12 bg-[#102746]/10 text-[#102746] rounded-xl flex items-center justify-center mb-4">
                <BookOpen size={25} />
              </div>

              <p className="text-sm text-gray-500 mb-1">Current Semester</p>

              <p className="font-bold text-lg text-[#102746]">
                Semester {user.semester}
              </p>
            </div>
          )}

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 hover:shadow-md transition">
            <div className="w-12 h-12 bg-[#d4af37]/15 text-[#a27b12] rounded-xl flex items-center justify-center mb-4">
              <ClipboardCheck size={25} />
            </div>

            <p className="text-sm text-gray-500 mb-1">Feedback Status</p>

            <p
              className={`font-bold text-lg ${
                loading
                  ? "text-gray-500"
                  : loadError
                  ? "text-red-500"
                  : myFeedback
                  ? "text-green-600"
                  : "text-orange-500"
              }`}
            >
              {loading
                ? "Checking..."
                : loadError
                ? "Unable to Check"
                : myFeedback
                ? "Submitted"
                : "Not Submitted"}
            </p>

            {loadError && (
              <p className="text-xs text-red-500 mt-2">{loadError}</p>
            )}
          </div>
        </div>

        <div className="mb-5">
          <h2 className="text-xl font-bold text-[#102746]">
            Feedback Section
          </h2>
          <p className="text-sm text-gray-500 mt-1">
            Submit and manage your college feedback
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-white p-7 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition">
            <div className="w-14 h-14 bg-[#102746] text-[#e5c96b] rounded-2xl flex items-center justify-center mb-5">
              <MessageSquare size={27} />
            </div>

            <h3 className="text-xl font-bold text-[#102746]">
              {myFeedback ? "Feedback Submitted" : "Submit Feedback"}
            </h3>

            <p className="text-gray-500 text-sm mt-3 leading-6">
              {myFeedback
                ? "Your feedback has been successfully submitted. Thank you for sharing your valuable opinion."
                : "Share your valuable feedback about teaching, facilities and your overall college experience."}
            </p>

            {myFeedback ? (
              <div className="mt-6 flex items-center gap-3 text-green-700 bg-green-50 border border-green-100 p-4 rounded-xl">
                <CalendarDays size={21} />
                <div>
                  <p className="text-xs text-green-600">Submitted On</p>
                  <p className="text-sm font-semibold">{submittedDate}</p>
                </div>
              </div>
            ) : (
              <button
                disabled={loading || !!loadError}
                onClick={() =>
                  navigate(isStudent ? "/StudentFeedback" : "/ParentsFeedback")
                }
                className="w-full mt-6 bg-[#102746] hover:bg-[#0b192e] disabled:opacity-50 text-white py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition"
              >
                Give Feedback
                <ArrowRight size={18} />
              </button>
            )}
          </div>

          <div className="bg-white p-7 rounded-3xl shadow-sm border border-gray-100 hover:shadow-lg transition">
            <div className="w-14 h-14 bg-[#d4af37]/20 text-[#a27b12] rounded-2xl flex items-center justify-center mb-5">
              <Eye size={27} />
            </div>

            <h3 className="text-xl font-bold text-[#102746]">My Feedback</h3>

            <p className="text-gray-500 text-sm mt-3 leading-6">
              View your submitted feedback, questions and responses whenever
              you need them.
            </p>

            <button
              disabled={!myFeedback || loading}
              onClick={() =>
                navigate(isStudent ? "/MyFeedback" : "/Viewparentsfeedback")
              }
              className={`w-full mt-6 py-3.5 rounded-xl font-semibold flex items-center justify-center gap-2 transition ${
                myFeedback && !loading
                  ? "bg-[#d4af37] hover:bg-[#c19b2e] text-[#102746]"
                  : "bg-gray-100 text-gray-400 cursor-not-allowed"
              }`}
            >
              View Feedback
              <Eye size={18} />
            </button>
          </div>
        </div>

        <footer className="mt-12 pt-6 border-t border-gray-200 text-center">
          <div className="flex items-center justify-center gap-2 text-[#102746] font-bold">
            <GraduationCap size={20} />
            SPARK COLLEGE
          </div>

          <p className="text-xs text-gray-500 mt-2">
            LEARN • GROW • EXCEL
          </p>

          <p className="text-xs text-gray-400 mt-3">
            Student & Parents Feedback Management System
          </p>
        </footer>
      </main>
    </div>
  );
}

export default UserDashboard;
