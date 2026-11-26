import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { GraduationCap, ArrowLeft, Send } from "lucide-react";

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

  const [student, setStudent] = useState({
    name: "",
    rollNumber: "",
    department: "",
    semester: "",
  });

  const [answers, setAnswers] = useState({});
  const [suggestions, setSuggestions] = useState("");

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

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !student.name.trim() ||
      !student.rollNumber.trim() ||
      !student.department.trim() ||
      !student.semester
    ) {
      alert("Please fill in all student details.");
      return;
    }

    if (Object.keys(answers).length !== 10) {
      alert("Please answer all 10 questions.");
      return;
    }

    const feedbackData = {
      ...student,
      answers,
      suggestions,
    };

    console.log("Student Feedback:", feedbackData);

    alert("Feedback form completed successfully!");

    // Temporary frontend navigation.
    // Django backend connection will be added later.
    navigate("/MyFeedback");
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
    </div>
  );
}

export default StudentFeedback;