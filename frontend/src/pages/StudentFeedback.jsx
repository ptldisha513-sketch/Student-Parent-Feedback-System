
import React, { useState } from "react";
import axios from "axios";
import { Link, useNavigate } from "react-router-dom";
import {
  GraduationCap,
  ArrowLeft,
  Send,
  CheckCircle,
  XCircle,
  Star,
  ShieldCheck,
  MessageSquare,
  Sparkles,
} from "lucide-react";

const questions = [
  {
    question: "How would you rate the overall teaching quality?",
    options: [["A", "Excellent", "🌟"], ["B", "Good", "😊"], ["C", "Average", "😐"], ["D", "Poor", "🙁"], ["E", "Very Poor", "😞"]],
  },
  {
    question: "How effectively do teachers explain topics and clear your doubts?",
    options: [["A", "Excellent", "🌟"], ["B", "Good", "😊"], ["C", "Average", "😐"], ["D", "Poor", "🙁"], ["E", "Very Poor", "😞"]],
  },
  {
    question: "How would you rate the communication and behavior of teachers?",
    options: [["A", "Excellent", "🌟"], ["B", "Good", "😊"], ["C", "Average", "😐"], ["D", "Poor", "🙁"], ["E", "Very Poor", "😞"]],
  },
  {
    question: "How would you rate the cleanliness and maintenance of the college campus?",
    options: [["A", "Very Clean", "✨"], ["B", "Clean", "😊"], ["C", "Average", "😐"], ["D", "Needs Improvement", "🧹"], ["E", "Poor", "😞"]],
  },
  {
    question: "How satisfied are you with the college campus environment?",
    options: [["A", "Very Satisfied", "😍"], ["B", "Satisfied", "😊"], ["C", "Neutral", "😐"], ["D", "Dissatisfied", "🙁"], ["E", "Very Dissatisfied", "😞"]],
  },
  {
    question: "How would you rate the facilities available in the college library?",
    options: [["A", "Excellent", "🌟"], ["B", "Good", "😊"], ["C", "Average", "😐"], ["D", "Poor", "🙁"], ["E", "Very Poor", "😞"]],
  },
  {
    question: "How satisfied are you with the computer lab facilities and equipment?",
    options: [["A", "Very Satisfied", "😍"], ["B", "Satisfied", "😊"], ["C", "Neutral", "😐"], ["D", "Dissatisfied", "🙁"], ["E", "Very Dissatisfied", "😞"]],
  },
  {
    question: "How would you rate the classroom facilities, seating and cleanliness?",
    options: [["A", "Excellent", "🌟"], ["B", "Good", "😊"], ["C", "Average", "😐"], ["D", "Poor", "🙁"], ["E", "Very Poor", "😞"]],
  },
  {
    question: "How satisfied are you with sports and extracurricular activities?",
    options: [["A", "Very Satisfied", "😍"], ["B", "Satisfied", "😊"], ["C", "Neutral", "😐"], ["D", "Dissatisfied", "🙁"], ["E", "Very Dissatisfied", "😞"]],
  },
  {
    question: "How would you rate your overall learning experience at the college?",
    options: [["A", "Excellent", "🌟"], ["B", "Good", "😊"], ["C", "Average", "😐"], ["D", "Poor", "🙁"], ["E", "Very Poor", "😞"]],
  },
];

const ratingValues = {
  A: 5,
  B: 4,
  C: 3,
  D: 2,
  E: 1,
};

function StudentFeedback() {
  const navigate = useNavigate();

  let loginData = null;

  try {
    loginData = JSON.parse(
      localStorage.getItem("studentLoginData") || "null"
    );
  } catch (error) {
    console.error("Login data error:", error);
  }

  const [student, setStudent] = useState({
    name: "",
    rollNumber: loginData?.rollNumber || "",
    department: "",
    semester: loginData?.semester || "",
  });

  const [answers, setAnswers] = useState({});
  const [suggestions, setSuggestions] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const [popup, setPopup] = useState({
    show: false,
    success: false,
    message: "",
  });

  const handleStudentChange = (e) => {
    setStudent((prev) => ({
      ...prev,
      [e.target.name]: e.target.value,
    }));
  };

  const handleAnswerChange = (questionIndex, letter) => {
    setAnswers((previous) => ({
      ...previous,
      [questionIndex]: letter,
    }));
  };

  const showPopup = (success, message, redirect = false) => {
    setPopup({ show: true, success, message });

    if (redirect) {
      setTimeout(() => {
        navigate("/MyFeedback");
      }, 1600);
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (submitting) return;

    if (!loginData || !loginData.rollNumber || !loginData.email) {
      showPopup(false, "Please login first.");
      return;
    }

    if (
      !student.name.trim() ||
      !student.rollNumber.trim() ||
      !student.department.trim() ||
      !student.semester
    ) {
      showPopup(false, "Please fill in all student details.");
      return;
    }

    if (
      student.rollNumber.trim().toLowerCase() !==
      loginData.rollNumber.trim().toLowerCase()
    ) {
      showPopup(false, "Roll Number does not match your login details.");
      return;
    }

    if (String(student.semester) !== String(loginData.semester)) {
      showPopup(false, "Semester does not match your login details.");
      return;
    }

    if (Object.keys(answers).length !== questions.length) {
      showPopup(false, "Please answer all 10 questions.");
      return;
    }

    const answerScores = {};

    Object.entries(answers).forEach(([index, letter]) => {
      answerScores[index] = ratingValues[letter];
    });

    // Django serializer/model field names use snake_case.
    const feedbackData = {
      feedback_id: `STU-${Date.now()}`,
      name: student.name.trim(),
      roll_number: student.rollNumber.trim(),
      email: loginData.email.trim().toLowerCase(),
      department: student.department.trim(),
      semester: Number(student.semester),
      questions: questions.map((item) => item.question),
      question_snapshot: questions.map((item) => ({
        question: item.question,
        options: item.options.map(([letter, label, emoji]) => ({
          letter,
          label,
          emoji,
          score: ratingValues[letter],
        })),
      })),
      answers,
      answer_scores: answerScores,
      suggestions: suggestions.trim(),
      submitted_at: new Date().toISOString(),
      form_version: 1,
    };

    setSubmitting(true);

    try {
          await axios.post(
           "https://spark-college-backend.onrender.com/api/student-feedback/",
                  feedbackData,
           {
                headers: {
                      "Content-Type": "application/json",
       },
           }
                    );
      

      showPopup(
        true,
        "Your feedback has been submitted successfully!",
        true
      );
    } catch (error) {
      console.error("Submit feedback error:", error);

      const responseData = error.response?.data;
      let errorMessage =
        "Unable to submit feedback. Please check your connection and try again.";

      if (responseData) {
        if (
          responseData.non_field_errors ||
          responseData.roll_number
        ) {
          errorMessage =
            "You have already submitted feedback for this semester.";
        } else if (responseData.detail) {
          errorMessage = responseData.detail;
        } else {
          errorMessage = Object.entries(responseData)
            .map(([field, messages]) => {
              const message = Array.isArray(messages)
                ? messages.join(" ")
                : String(messages);
              return `${field}: ${message}`;
            })
            .join(" ");
        }
      }

      showPopup(false, errorMessage);
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f5f7fb] py-8 px-4">

      <div className="max-w-5xl mx-auto">

        {/* Back Button */}
        <Link
          to="/UserDashboard"
          className="inline-flex items-center gap-2 text-[#102746] font-semibold mb-6 hover:text-[#b18b20] transition"
        >
          <ArrowLeft size={19} />
          Back to Dashboard
        </Link>

        <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">

          {/* Header */}
          <div className="bg-gradient-to-r from-[#102746] to-[#1c416b] text-white text-center p-8 md:p-10 relative overflow-hidden">

            <div className="absolute -right-16 -top-20 w-64 h-64 rounded-full border border-white/10" />

            <div className="relative z-10">
              <div className="w-16 h-16 bg-[#d4af37] text-[#102746] rounded-2xl flex items-center justify-center mx-auto mb-4">
                <GraduationCap size={38} />
              </div>

              <p className="text-[#e5c96b] text-xs font-bold tracking-[3px] mb-2">
                SPARK COLLEGE
              </p>

              <h1 className="text-3xl md:text-4xl font-extrabold">
                Student Feedback Form
              </h1>

              <p className="mt-3 text-blue-100">
                Your feedback helps us improve the quality of education.
              </p>

              <p className="text-[#e5c96b] text-sm mt-3 font-semibold tracking-wider">
                LEARN • GROW • EXCEL
              </p>
            </div>
          </div>

          <form onSubmit={handleSubmit} className="p-5 sm:p-8 md:p-10">

            {/* Student Information */}
            <div className="flex items-center gap-3 mb-6">
              <div className="w-11 h-11 bg-[#102746] text-[#e5c96b] rounded-xl flex items-center justify-center">
                <GraduationCap size={24} />
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#102746]">
                  Student Information
                </h2>
                <p className="text-sm text-gray-500">
                  Please provide your details
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">

              <div>
                <label className="block font-semibold text-[#102746] mb-2">
                  Student Name *
                </label>

                <input
                  type="text"
                  name="name"
                  value={student.name}
                  onChange={handleStudentChange}
                  placeholder="Enter your name"
                  className="w-full border border-gray-200 rounded-xl p-3.5 outline-none focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-[#102746] mb-2">
                  Roll Number *
                </label>

                <input
                  type="text"
                  name="rollNumber"
                  value={student.rollNumber}
                  onChange={handleStudentChange}
                  placeholder="Enter roll number"
                  className="w-full border border-gray-200 rounded-xl p-3.5 outline-none focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-[#102746] mb-2">
                  Department / Class *
                </label>

                <input
                  type="text"
                  name="department"
                  value={student.department}
                  onChange={handleStudentChange}
                  placeholder="Enter department or class"
                  className="w-full border border-gray-200 rounded-xl p-3.5 outline-none focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20"
                  required
                />
              </div>

              <div>
                <label className="block font-semibold text-[#102746] mb-2">
                  Semester *
                </label>

                <select
                  name="semester"
                  value={student.semester}
                  onChange={handleStudentChange}
                  className="w-full border border-gray-200 rounded-xl p-3.5 bg-white outline-none focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20"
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

            </div>

            {/* Feedback Questions */}
            <div className="flex items-center gap-3 mb-3">
              <div className="w-11 h-11 bg-[#d4af37]/20 text-[#a27b12] rounded-xl flex items-center justify-center">
                <MessageSquare size={24} />
              </div>

              <div>
                <h2 className="text-xl font-bold text-[#102746]">
                  Feedback Questions
                </h2>
                <p className="text-sm text-gray-500">
                  Answer all 10 questions
                </p>
              </div>
            </div>

            {/* Rating Legend */}
            <div className="flex flex-wrap gap-3 bg-[#f8f9fc] rounded-xl p-4 mb-7 text-sm">
              <span>🌟 Excellent</span>
              <span>😊 Good</span>
              <span>😐 Average</span>
              <span>🙁 Poor</span>
              <span>😞 Very Poor</span>
            </div>

            <div className="space-y-6">

              {questions.map((item, index) => (
                <div
                  key={index}
                  className="border border-gray-200 rounded-2xl p-5 sm:p-6 hover:shadow-md transition"
                >
                  <div className="flex items-start gap-3 mb-5">
                    <div className="w-9 h-9 shrink-0 bg-[#102746] text-[#e5c96b] rounded-lg flex items-center justify-center font-bold">
                      {index + 1}
                    </div>

                    <h3 className="font-bold text-[#102746] leading-6 pt-1">
                      {item.question}
                    </h3>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3">

                    {item.options.map(([letter, label, emoji]) => {
                      const isSelected = answers[index] === letter;

                      return (
                        <label
                          key={letter}
                          className={`flex items-center gap-3 p-3.5 rounded-xl border cursor-pointer transition ${
                            isSelected
                              ? "border-[#d4af37] bg-[#d4af37]/10 shadow-sm"
                              : "border-gray-200 hover:border-[#d4af37] hover:bg-gray-50"
                          }`}
                        >
                          <input
                            type="radio"
                            name={`question-${index}`}
                            value={letter}
                            checked={isSelected}
                            onChange={() =>
                              handleAnswerChange(index, letter)
                            }
                            className="accent-[#102746]"
                          />

                          <span className="font-bold text-[#102746]">
                            {letter}.
                          </span>

                          <span className="font-medium text-gray-700 text-sm">
                            {label}
                          </span>

                          <span className="text-xl ml-auto">
                            {emoji}
                          </span>

                          {isSelected && (
                            <CheckCircle
                              size={17}
                              className="text-[#a27b12]"
                            />
                          )}
                        </label>
                      );
                    })}

                  </div>
                </div>
              ))}

            </div>

            {/* Suggestions */}
            <div className="mt-9">
              <label className="block font-bold text-[#102746] mb-3">
                Suggestions / Comments (Optional)
              </label>

              <textarea
                value={suggestions}
                onChange={(e) => setSuggestions(e.target.value)}
                rows="4"
                placeholder="Write your suggestions here..."
                className="w-full border border-gray-200 rounded-xl p-4 outline-none resize-y focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20"
              />
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={submitting}
              className="mt-8 w-full bg-[#102746] hover:bg-[#0b192e] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl flex items-center justify-center gap-3 shadow-lg transition"
            >
              <Send size={20} />
              {submitting ? "Submitting..." : "Submit Feedback"}
            </button>

            <p className="text-center text-xs text-gray-400 mt-4">
              <ShieldCheck size={14} className="inline mr-1 text-[#a27b12]" />
              Your feedback is valuable to SPARK College.
            </p>

          </form>
        </div>

        <p className="text-center text-gray-400 text-sm mt-6">
          SPARK College • Student & Parents Feedback Management System
        </p>

      </div>

      {/* Success / Error Popup */}
      {popup.show && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#08182d]/70 backdrop-blur-sm px-4">

          <div className="bg-white rounded-3xl shadow-2xl p-8 max-w-sm w-full text-center">

            {popup.success ? (
              <CheckCircle
                size={75}
                className="mx-auto text-green-500 mb-5"
              />
            ) : (
              <XCircle
                size={75}
                className="mx-auto text-red-500 mb-5"
              />
            )}

            <h2 className="text-2xl font-bold text-[#102746] mb-3">
              {popup.success ? "Success!" : "Submission Error!"}
            </h2>

            <p className="text-gray-600">
              {popup.message}
            </p>

            {!popup.success && (
              <button
                type="button"
                onClick={() =>
                  setPopup({
                    show: false,
                    success: false,
                    message: "",
                  })
                }
                className="mt-6 bg-[#102746] hover:bg-[#0b192e] text-white px-8 py-3 rounded-xl font-semibold"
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

export default StudentFeedback;
