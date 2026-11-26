import React from "react";
import { Link } from "react-router-dom";
import {
  GraduationCap,
  ArrowLeft,
  ClipboardList,
  Pencil,
} from "lucide-react";

function MyFeedback() {
  const feedback = [
    { question: "Overall Teaching Quality", answer: "Excellent" },
    { question: "Teacher Explanation", answer: "Good" },
    { question: "Teacher Communication", answer: "Excellent" },
    { question: "College Campus Cleanliness", answer: "Good" },
    { question: "Campus Environment", answer: "Excellent" },
    { question: "Library Facilities", answer: "Good" },
    { question: "Computer Lab Facilities", answer: "Excellent" },
    { question: "Classroom Facilities", answer: "Good" },
    { question: "Sports & Activities", answer: "Average" },
    { question: "Overall Learning Experience", answer: "Excellent" },
  ];

  return (
    <div className="min-h-screen bg-slate-50">

      {/* Navbar */}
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
          to="/StudentFeedback"
          className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 mb-6"
        >
          <ArrowLeft size={18} />
          Back to Feedback
        </Link>

        {/* Heading */}
        <div className="bg-gradient-to-r from-blue-600 to-sky-500 rounded-2xl p-7 text-white mb-8">
          <div className="flex items-center gap-3 mb-3">
            <ClipboardList size={30} />
            <h2 className="text-2xl font-bold">My Feedback</h2>
          </div>

          <p className="text-blue-50">
            View your previously submitted college feedback.
          </p>
        </div>

        {/* Student Details */}
        <div className="bg-white rounded-2xl shadow-sm border p-6 mb-6">
          <h3 className="text-lg font-bold text-gray-800 mb-4">
            Student Details
          </h3>

          <div className="grid sm:grid-cols-2 gap-4 text-gray-600">
            <p><strong>Name:</strong> Demo Student</p>
            <p><strong>Roll Number:</strong> 12345</p>
            <p><strong>Department:</strong> Computer Science</p>
            <p><strong>Semester:</strong> 5</p>
          </div>
        </div>

        {/* Feedback Answers */}
        <div className="bg-white rounded-2xl shadow-sm border p-6">

          <h3 className="text-lg font-bold text-gray-800 mb-5">
            Submitted Answers
          </h3>

          <div className="space-y-4">
            {feedback.map((item, index) => (
              <div
                key={index}
                className="border border-gray-200 rounded-xl p-4"
              >
                <p className="font-semibold text-gray-700 mb-2">
                  {index + 1}. {item.question}
                </p>

                <span className="inline-block bg-blue-50 text-blue-700 px-4 py-2 rounded-lg font-medium">
                  {item.answer}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-7">
            <Link
              to="/ChangeMyFeedback"
              className="w-full sm:w-auto bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl inline-flex items-center justify-center gap-2"
            >
              <Pencil size={18} />
              Edit My Feedback
            </Link>
          </div>

        </div>

      </div>
    </div>
  );
}

export default MyFeedback;