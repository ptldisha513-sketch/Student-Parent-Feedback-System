import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  GraduationCap,
  ArrowLeft,
  Save,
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

function ChangeMyFeedback() {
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

  const feedbackIndex = allFeedback.findIndex(
    (item) =>
      item.rollNumber?.toLowerCase() ===
        loginData?.rollNumber?.toLowerCase() &&
      item.email?.toLowerCase() ===
        loginData?.email?.toLowerCase() &&
      String(item.semester) === String(loginData?.semester)
  );

  const feedback =
    feedbackIndex >= 0 ? allFeedback[feedbackIndex] : null;

  const editKey = `studentFeedbackEdited_${loginData?.rollNumber}_${loginData?.email}_${loginData?.semester}`;

  const [answers, setAnswers] = useState(
    feedback?.answers || {}
  );

  const [suggestions, setSuggestions] = useState(
    feedback?.suggestions || ""
  );

  const [popup, setPopup] = useState({
    show: false,
    success: false,
    message: "",
  });

  const showPopup = (success, message, redirect = false) => {
    setPopup({ show: true, success, message });

    if (redirect) {
      setTimeout(() => {
        navigate("/");
      }, 1600);
    }
  };

  const handleAnswerChange = (questionIndex, letter) => {
    setAnswers((previous) => ({
      ...previous,
      [questionIndex]: letter,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!loginData || !feedback) {
      showPopup(false, "Your feedback record was not found. Please login again.");
      return;
    }

    if (localStorage.getItem(editKey) === "true") {
      showPopup(false, "You have already used your one-time edit.");
      return;
    }

    if (Object.keys(answers).length !== 10) {
      showPopup(false, "Please answer all 10 questions.");
      return;
    }

    const updatedFeedback = {
      ...feedback,
      answers,
      suggestions: suggestions.trim(),
      updatedAt: new Date().toISOString(),
    };

    allFeedback[feedbackIndex] = updatedFeedback;

    localStorage.setItem(
      "studentFeedback",
      JSON.stringify(allFeedback)
    );

    // Mark edit as used for this semester only
    localStorage.setItem(editKey, "true");

    showPopup(
      true,
      "Your feedback has been updated successfully!"
    );
  };

  if (!feedback) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center max-w-md w-full">
          <XCircle size={60} className="mx-auto text-red-500 mb-4" />
          <h2 className="text-2xl font-bold text-slate-800 mb-3">
            Feedback Not Found
          </h2>
          <p className="text-slate-600 mb-6">
            Please login with the correct semester account.
          </p>
          <Link
            to="/StudentLogin"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg inline-block"
          >
            Login Again
          </Link>
        </div>
      </div>
    );
  }

  if (localStorage.getItem(editKey) === "true") {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center max-w-md w-full">
          <CheckCircle size={60} className="mx-auto text-green-500 mb-4" />
          <h2 className="text-2xl font-bold text-slate-800 mb-3">
            Edit Already Used
          </h2>
          <p className="text-slate-600 mb-6">
            You have already edited your Semester {loginData.semester} feedback. It is now view-only.
          </p>
          <button
            onClick={() => navigate("/MyFeedback")}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg"
          >
            View My Feedback
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">

        <Link
          to="/MyFeedback"
          className="inline-flex items-center gap-2 text-blue-600 font-semibold mb-6"
        >
          <ArrowLeft size={18} />
          Back to My Feedback
        </Link>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

          <div className="bg-gradient-to-r from-blue-700 to-sky-500 text-white text-center p-8">
            <GraduationCap size={45} className="mx-auto mb-3" />
            <h1 className="text-3xl font-bold">
              Edit My Feedback
            </h1>
            <p className="mt-2 text-blue-50">
              Semester {feedback.semester} Feedback
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 md:p-10">

            <div className="bg-blue-50 rounded-xl p-4 mb-8">
              <p className="text-blue-800 font-semibold">
                You can edit your feedback only once for this semester.
              </p>
            </div>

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
                          className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer ${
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
              <Save size={18} />
              Save Changes
            </button>

          </form>
        </div>
      </div>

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

export default ChangeMyFeedback;