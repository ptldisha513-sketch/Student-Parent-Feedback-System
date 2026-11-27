import React from "react";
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
} from "lucide-react";

function UserDashboard() {
  const navigate = useNavigate();

  const student = JSON.parse(
    localStorage.getItem("studentLoginData") || "null"
  );

  const parent = JSON.parse(
    localStorage.getItem("parentLoginData") || "null"
  );

  const isStudent = !!student;
  const user = isStudent ? student : parent;

  let feedbackList = [];

  try {
    const saved = JSON.parse(
      localStorage.getItem(
        isStudent ? "studentFeedback" : "parentFeedback"
      ) || "[]"
    );

    feedbackList = Array.isArray(saved)
      ? saved
      : saved
      ? [saved]
      : [];
  } catch (error) {
    console.error("Feedback error:", error);
  }

  const myFeedback = feedbackList.find((item) => {
    if (isStudent) {
      return (
        String(item.rollNumber) === String(user?.rollNumber) &&
        item.email?.toLowerCase() === user?.email?.toLowerCase() &&
        String(item.semester) === String(user?.semester)
      );
    }

    return (
      String(item.rollNumber) === String(user?.rollNumber) &&
      item.email?.toLowerCase() === user?.email?.toLowerCase()
    );
  });

  const submittedDate = myFeedback?.submittedAt
    ? new Date(myFeedback.submittedAt).toLocaleDateString("en-IN", {
        day: "2-digit",
        month: "long",
        year: "numeric",
      })
    : "Date not available";

  const handleLogout = () => {
    if (isStudent) {
      localStorage.removeItem("studentLoginData");
    } else {
      localStorage.removeItem("parentLoginData");
    }

    navigate("/");
  };

  if (!user) {
    return (
      <div className="min-h-screen flex flex-col justify-center items-center bg-slate-100">
        <h2 className="text-xl font-bold text-slate-700">
          Please Login First
        </h2>

        <button
          onClick={() => navigate("/")}
          className="mt-4 bg-blue-700 text-white px-6 py-2 rounded-lg"
        >
          Go to Home
        </button>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100">

      {/* Navbar */}
      <nav className="bg-blue-700 text-white px-5 py-4 flex justify-between items-center shadow">
        <div className="flex items-center gap-2">
          {isStudent ? (
            <GraduationCap size={30} />
          ) : (
            <Users size={30} />
          )}

          <h1 className="text-lg md:text-xl font-bold">
            {isStudent ? "Student Dashboard" : "Parents Dashboard"}
          </h1>
        </div>

        <button
          onClick={handleLogout}
          className="flex items-center gap-2 bg-white text-blue-700 px-3 py-2 rounded-lg"
        >
          <LogOut size={17} />
          Logout
        </button>
      </nav>

      <main className="max-w-6xl mx-auto p-5 md:p-8">

        {/* Welcome */}
        <div className="bg-white rounded-2xl p-6 shadow-sm mb-7">
          <h2 className="text-2xl font-bold text-slate-800">
            Welcome!
          </h2>

          <p className="text-slate-500 mt-2">
            Welcome to the College Feedback Management System.
          </p>
        </div>

        {/* Profile */}
        <h2 className="text-xl font-bold text-slate-800 mb-4">
          {isStudent ? "Student Information" : "Parent Information"}
        </h2>

        <div className="grid sm:grid-cols-2 gap-4 mb-8">

          <div className="bg-white rounded-xl p-5 shadow-sm flex gap-4 items-center">
            <User className="text-blue-700" size={28} />
            <div>
              <p className="text-sm text-slate-500">
                {isStudent ? "Roll Number" : "Student Roll Number"}
              </p>
              <p className="font-semibold text-slate-800">
                {user.rollNumber}
              </p>
            </div>
          </div>

          <div className="bg-white rounded-xl p-5 shadow-sm flex gap-4 items-center">
            <Mail className="text-blue-700" size={28} />
            <div className="min-w-0">
              <p className="text-sm text-slate-500">Email Address</p>
              <p className="font-semibold text-slate-800 break-all">
                {user.email}
              </p>
            </div>
          </div>

          {isStudent && (
            <div className="bg-white rounded-xl p-5 shadow-sm flex gap-4 items-center">
              <BookOpen className="text-blue-700" size={28} />
              <div>
                <p className="text-sm text-slate-500">Semester</p>
                <p className="font-semibold text-slate-800">
                  Semester {user.semester}
                </p>
              </div>
            </div>
          )}

          <div className="bg-white rounded-xl p-5 shadow-sm flex gap-4 items-center">
            <ClipboardCheck className="text-blue-700" size={28} />
            <div>
              <p className="text-sm text-slate-500">Feedback Status</p>
              <p
                className={`font-semibold ${
                  myFeedback ? "text-green-600" : "text-orange-500"
                }`}
              >
                {myFeedback ? "Submitted" : "Not Submitted"}
              </p>
            </div>
          </div>

        </div>

        {/* Feedback Section */}
        <h2 className="text-xl font-bold text-slate-800 mb-4">
          Feedback Section
        </h2>

        <div className="grid md:grid-cols-2 gap-5">

          {/* Feedback Submitted Card */}
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <div className="bg-blue-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
              <MessageSquare className="text-blue-700" size={25} />
            </div>

            <h3 className="text-lg font-bold text-slate-800">
              {myFeedback ? "Feedback Submitted" : "Submit Feedback"}
            </h3>

            <p className="text-slate-500 text-sm mt-2">
              {myFeedback
                ? "Your feedback has been successfully submitted."
                : "Share your valuable feedback about the college."}
            </p>

            {myFeedback ? (
              <div className="mt-5 flex items-center gap-2 text-green-600 bg-green-50 p-3 rounded-lg">
                <CalendarDays size={19} />
                <span className="text-sm font-medium">
                  Submitted on: {submittedDate}
                </span>
              </div>
            ) : (
              <button
                onClick={() =>
                  navigate(
                    isStudent ? "/StudentFeedback" : "/ParentsFeedback"
                  )
                }
                className="w-full mt-5 bg-blue-700 text-white py-3 rounded-lg hover:bg-blue-800 font-semibold"
              >
                Give Feedback
              </button>
            )}
          </div>

          {/* My Feedback Card */}
          <div className="bg-white p-6 rounded-2xl shadow-sm">
            <div className="bg-sky-100 w-12 h-12 rounded-xl flex items-center justify-center mb-4">
              <Eye className="text-sky-700" size={25} />
            </div>

            <h3 className="text-lg font-bold text-slate-800">
              My Feedback
            </h3>

            <p className="text-slate-500 text-sm mt-2 mb-5">
              View your submitted feedback, questions and responses.
            </p>

            <button
              disabled={!myFeedback}
              onClick={() =>
                navigate(
                  isStudent ? "/MyFeedback" : "/MyParentFeedback"
                )
              }
              className={`w-full py-3 rounded-lg font-semibold ${
                myFeedback
                  ? "bg-sky-600 text-white hover:bg-sky-700"
                  : "bg-slate-200 text-slate-400 cursor-not-allowed"
              }`}
            >
              View Feedback
            </button>
          </div>

        </div>

        <p className="text-center text-sm text-slate-500 mt-10">
          College Feedback Management System
        </p>

      </main>
    </div>
  );
}

export default UserDashboard;