import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  GraduationCap,
  ArrowLeft,
  Send,
  CheckCircle,
  XCircle,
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

function StudentFeedback() {
  const navigate = useNavigate();

  const loginData = JSON.parse(
    localStorage.getItem("studentLoginData") || "null"
  );

  const [student, setStudent] = useState({
    name: "",
    rollNumber: "",
    department: "",
    semester: loginData?.semester || "",
  });

  const [answers, setAnswers] = useState({});
  const [suggestions, setSuggestions] = useState("");
  const [popup, setPopup] = useState({
    show: false,
    success: false,
    message: "",
  });

  const handleStudentChange = (e) => {
    setStudent({
      ...student,
      [e.target.name]: e.target.value,
    });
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

  const handleSubmit = (e) => {
    e.preventDefault();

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

    if (Object.keys(answers).length !== 10) {
      showPopup(false, "Please answer all 10 questions.");
      return;
    }

    let existingData = JSON.parse(
      localStorage.getItem("studentFeedback") || "[]"
    );

    // Support old single-object data also
    if (!Array.isArray(existingData)) {
      existingData = existingData.rollNumber ? [existingData] : [];
    }

    const alreadySubmitted = existingData.some(
      (item) =>
        item.rollNumber?.toLowerCase() ===
          loginData.rollNumber.toLowerCase() &&
        item.email?.toLowerCase() === loginData.email.toLowerCase()
    );

    if (alreadySubmitted) {
      showPopup(false, "You have already submitted your feedback.");
      return;
    }

    const feedbackData = {
      name: student.name.trim(),
      rollNumber: student.rollNumber.trim(),
      email: loginData.email,
      department: student.department.trim(),
      semester: student.semester,
      questions: questions.map((item) => item.question),
      answers,
      suggestions: suggestions.trim(),
      submittedAt: new Date().toISOString(),
    };

    existingData.push(feedbackData);

    localStorage.setItem(
      "studentFeedback",
      JSON.stringify(existingData)
    );

    localStorage.removeItem("studentFeedbackEdited");

    showPopup(
      true,
      "Your feedback has been submitted successfully!",
      true
    );
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">

        <Link
          to="/StudentLogin"
          className="inline-flex items-center gap-2 text-blue-600 font-semibold mb-6 hover:text-blue-800"
        >
          <ArrowLeft size={18} />
          Back to Login
        </Link>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

          <div className="bg-gradient-to-r from-blue-700 to-sky-500 text-white text-center p-8">
            <GraduationCap size={45} className="mx-auto mb-3" />

            <h1 className="text-3xl font-bold">
              Student Feedback Form
            </h1>

            <p className="mt-2 text-blue-50">
              Your feedback helps us improve the quality of education.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 md:p-10">

            <h2 className="text-xl font-bold text-slate-800 mb-5">
              Student Information
            </h2>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-5 mb-10">

              <div>
                <label className="block font-medium mb-2">
                  Student Name *
                </label>
                <input
                  type="text"
                  name="name"
                  value={student.name}
                  onChange={handleStudentChange}
                  placeholder="Enter your name"
                  className="w-full border border-slate-300 rounded-lg p-3"
                  required
                />
              </div>

              <div>
                <label className="block font-medium mb-2">
                  Roll Number *
                </label>
                <input
                  type="text"
                  name="rollNumber"
                  value={student.rollNumber}
                  onChange={handleStudentChange}
                  placeholder="Enter roll number"
                  className="w-full border border-slate-300 rounded-lg p-3"
                  required
                />
              </div>

              <div>
                <label className="block font-medium mb-2">
                  Department / Class *
                </label>
                <input
                  type="text"
                  name="department"
                  value={student.department}
                  onChange={handleStudentChange}
                  placeholder="Enter department or class"
                  className="w-full border border-slate-300 rounded-lg p-3"
                  required
                />
              </div>

              <div>
                <label className="block font-medium mb-2">
                  Semester *
                </label>
                <select
                  name="semester"
                  value={student.semester}
                  onChange={handleStudentChange}
                  className="w-full border border-slate-300 rounded-lg p-3"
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

            <h2 className="text-xl font-bold text-slate-800 mb-2">
              Feedback Questions
            </h2>

            <p className="text-slate-500 mb-6">
              Please select one option for each question.
            </p>

            <div className="space-y-7">
              {questions.map((item, index) => (
                <div
                  key={index}
                  className="border border-slate-200 rounded-xl p-5"
                >
                  <h3 className="font-semibold text-slate-800 mb-4">
                    {index + 1}. {item.question}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {item.options.map(([letter, label, emoji]) => {
                      const isSelected = answers[index] === letter;

                      return (
                        <label
                          key={letter}
                          className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition ${
                            isSelected
                              ? "border-blue-600 bg-blue-50 text-blue-700"
                              : "border-slate-200 hover:bg-slate-50"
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
                            className="accent-blue-600"
                          />

                          <span className="font-bold">{letter}.</span>
                          <span className="font-medium">{label}</span>

                          {isSelected && (
                            <span className="text-2xl ml-auto">
                              {emoji}
                            </span>
                          )}
                        </label>
                      );
                    })}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <label className="block font-semibold mb-3">
                Suggestions / Comments (Optional)
              </label>

              <textarea
                value={suggestions}
                onChange={(e) => setSuggestions(e.target.value)}
                rows="4"
                placeholder="Write your suggestions here..."
                className="w-full border border-slate-300 rounded-lg p-3"
              />
            </div>

            <button
              type="submit"
              className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2"
            >
              <Send size={18} />
              Submit Feedback
            </button>

          </form>
        </div>

        <p className="text-center text-slate-500 text-sm mt-6">
          Student & Parents Feedback Management System
        </p>
      </div>

      {/* Custom Success / Error Popup */}
      {popup.show && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 px-4">
          <div className="bg-white rounded-2xl shadow-2xl p-8 max-w-sm w-full text-center">

            {popup.success ? (
              <CheckCircle
                size={75}
                className="mx-auto text-green-500 mb-4"
              />
            ) : (
              <XCircle
                size={75}
                className="mx-auto text-red-500 mb-4"
              />
            )}

            <h2 className="text-2xl font-bold text-slate-800 mb-3">
              {popup.success ? "Success!" : "Error!"}
            </h2>

            <p className="text-slate-600">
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
                className="mt-6 bg-blue-600 hover:bg-blue-700 text-white px-8 py-2 rounded-lg font-semibold"
              >
                OK
              </button>
            )}

          </div>
        </div>
      )}
    </div>
  );
}

export default StudentFeedback;