import React from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  GraduationCap,
  ArrowLeft,
  ClipboardList,
  Pencil,
  Home,
  CheckCircle,
} from "lucide-react";

const questions = [
  "How would you rate the overall teaching quality?",
  "How effectively do teachers explain topics and clear your doubts?",
  "How would you rate the communication and behavior of teachers?",
  "How would you rate the cleanliness and maintenance of the college campus?",
  "How satisfied are you with the college campus environment?",
  "How would you rate the facilities available in the college library?",
  "How satisfied are you with the computer lab facilities and equipment?",
  "How would you rate the classroom facilities, seating and cleanliness?",
  "How satisfied are you with sports and extracurricular activities?",
  "How would you rate your overall learning experience at the college?",
];

function MyFeedback() {
  const navigate = useNavigate();

  const loginData = JSON.parse(
    localStorage.getItem("studentLoginData") || "null"
  );

  let allFeedback = JSON.parse(
    localStorage.getItem("studentFeedback") || "[]"
  );

  if (!Array.isArray(allFeedback)) {
    allFeedback = allFeedback.rollNumber ? [allFeedback] : [];
  }

  const feedback = allFeedback.find(
    (item) =>
      item.rollNumber?.toLowerCase() ===
        loginData?.rollNumber?.toLowerCase() &&
      item.email?.toLowerCase() ===
        loginData?.email?.toLowerCase()
  );

  const alreadyEdited =
    localStorage.getItem("studentFeedbackEdited") === "true";

  if (!feedback) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center max-w-md w-full">
          <ClipboardList size={55} className="mx-auto text-blue-500 mb-4" />
          <h2 className="text-2xl font-bold text-slate-800 mb-3">
            No Feedback Found
          </h2>
          <p className="text-slate-600 mb-6">
            Your submitted feedback could not be found.
          </p>
          <Link
            to="/StudentFeedback"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg inline-block"
          >
            Go to Feedback Form
          </Link>
        </div>
      </div>
    );
  }

  const answerLabels = {
    A: "Excellent",
    B: "Good",
    C: "Average",
    D: "Poor",
    E: "Very Poor",
  };

  return (
    <div className="min-h-screen bg-slate-50">

      <nav className="bg-white shadow-sm px-6 py-4">
        <div className="max-w-5xl mx-auto flex items-center gap-3">
          <GraduationCap className="text-blue-600" size={32} />
          <h1 className="text-xl font-bold text-gray-800">
            Online Feedback System
          </h1>
        </div>
      </nav>

      <div className="max-w-4xl mx-auto px-4 py-10">

        <Link
          to="/"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className="bg-gradient-to-r from-blue-600 to-sky-500 rounded-2xl p-7 text-white mb-8">
          <div className="flex items-center gap-3 mb-3">
            <ClipboardList size={30} />
            <h2 className="text-2xl font-bold">My Feedback</h2>
          </div>
          <p className="text-blue-50">
            View your previously submitted college feedback.
          </p>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border p-6 mb-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">
            Student Details
          </h3>

          <div className="grid sm:grid-cols-2 gap-4 text-gray-600">
            <p><strong>Name:</strong> {feedback.name}</p>
            <p><strong>Roll Number:</strong> {feedback.rollNumber}</p>
            <p><strong>Email:</strong> {feedback.email}</p>
            <p><strong>Department:</strong> {feedback.department}</p>
            <p><strong>Semester:</strong> {feedback.semester}</p>
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-sm border p-6">

          <h3 className="text-lg font-bold text-gray-800 mb-5">
            Submitted Answers
          </h3>

          <div className="space-y-4">
            {questions.map((question, index) => {
              const selectedAnswer = feedback.answers?.[index];

              return (
                <div
                  key={index}
                  className="border border-gray-200 rounded-xl p-4"
                >
                  <p className="font-semibold text-gray-700 mb-2">
                    {index + 1}. {question}
                  </p>

                  <span className="inline-block bg-blue-50 text-blue-700 px-4 py-2 rounded-lg font-medium">
                    {selectedAnswer
                      ? `${selectedAnswer}. ${answerLabels[selectedAnswer] || selectedAnswer}`
                      : "Not answered"}
                  </span>
                </div>
              );
            })}
          </div>

          {feedback.suggestions && (
            <div className="mt-6 border rounded-xl p-4">
              <h3 className="font-bold text-gray-800 mb-2">
                Suggestions / Comments
              </h3>
              <p className="text-gray-600 whitespace-pre-wrap">
                {feedback.suggestions}
              </p>
            </div>
          )}

          <div className="mt-8 border-t pt-6">
            {alreadyEdited ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-5 flex gap-3 items-center">
                <CheckCircle className="text-green-600 shrink-0" size={25} />
                <p className="text-green-700 font-medium">
                  Your one-time edit has been used. Your feedback is now view-only.
                </p>
              </div>
            ) : (
              <Link
                to="/ChangeMyFeedback"
                className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl inline-flex items-center justify-center gap-2 mb-4"
              >
                <Pencil size={18} />
                Edit My Feedback (One Time)
              </Link>
            )}

            <button
              type="button"
              onClick={() => navigate("/")}
              className="w-full sm:w-auto sm:ml-3 bg-slate-700 hover:bg-slate-800 text-white px-6 py-3 rounded-xl inline-flex items-center justify-center gap-2"
            >
              <Home size={18} />
              No Changes – Go to Home
            </button>
          </div>

        </div>
      </div>
    </div>
  );
}

export default MyFeedback;