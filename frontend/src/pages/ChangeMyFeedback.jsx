
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  GraduationCap,
  ArrowLeft,
  Save,
  CheckCircle,
  XCircle,
} from "lucide-react";

const defaultQuestions = [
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

const defaultOptions = [
  ["A", "Excellent", "🌟", 5],
  ["B", "Good", "😊", 4],
  ["C", "Average", "😐", 3],
  ["D", "Poor", "🙁", 2],
  ["E", "Very Poor", "😞", 1],
];

const normalize = (value) =>
  String(value || "").trim().toLowerCase();

function ChangeMyFeedback() {
  const navigate = useNavigate();

  const loginData = JSON.parse(
    localStorage.getItem("studentLoginData") || "null"
  );

  let allFeedback = JSON.parse(
    localStorage.getItem("studentFeedback") || "[]"
  );

  if (!Array.isArray(allFeedback)) {
    allFeedback = allFeedback?.rollNumber ? [allFeedback] : [];
  }

  const feedbackIndex = allFeedback.findIndex(
    (item) =>
      normalize(item.rollNumber) === normalize(loginData?.rollNumber) &&
      normalize(item.email) === normalize(loginData?.email) &&
      String(item.semester) === String(loginData?.semester)
  );

  const feedback =
    feedbackIndex >= 0 ? allFeedback[feedbackIndex] : null;

  const editKey = `studentFeedbackEdited_${normalize(
    loginData?.rollNumber
  )}_${normalize(loginData?.email)}_${loginData?.semester || ""}`;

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

  const showPopup = (success, message) => {
    setPopup({ show: true, success, message });

    if (success) {
      setTimeout(() => {
        navigate("/MyFeedback");
      }, 1600);
    }
  };

  const getQuestionText = (index) => {
    const snapshot = feedback?.questionSnapshot?.[index];

    if (typeof snapshot === "string") return snapshot;
    if (snapshot?.question) return snapshot.question;
    if (snapshot?.text) return snapshot.text;

    return feedback?.questions?.[index] || defaultQuestions[index];
  };

  const getOptions = (index) => {
    const snapshot = feedback?.questionSnapshot?.[index];
    const savedOptions = snapshot?.options;

    if (Array.isArray(savedOptions) && savedOptions.length > 0) {
      return savedOptions.map((option) => {
        if (Array.isArray(option)) {
          return {
            letter: option[0],
            label: option[1],
            emoji: option[2] || "",
            score: Number(option[3] ?? 0),
          };
        }

        return {
          letter: option.id || option.letter || option.value,
          label: option.label || option.text || option.title || "",
          emoji: option.emoji || "",
          score: Number(option.score ?? 0),
        };
      });
    }

    return defaultOptions.map(([letter, label, emoji, score]) => ({
      letter,
      label,
      emoji,
      score,
    }));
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
      showPopup(
        false,
        "Your feedback record was not found. Please login again."
      );
      return;
    }

    if (localStorage.getItem(editKey) === "true") {
      showPopup(false, "You have already used your one-time edit.");
      return;
    }

    for (let index = 0; index < 10; index++) {
      if (!answers[index]) {
        showPopup(
          false,
          `Please answer question ${index + 1}.`
        );
        return;
      }
    }

    const answerScores = {};

    for (let index = 0; index < 10; index++) {
      const selectedOption = getOptions(index).find(
        (option) => option.letter === answers[index]
      );

      if (selectedOption) {
        answerScores[index] = selectedOption.score;
      }
    }

    const updatedFeedback = {
      ...feedback,
      answers,
      answerScores,
      suggestions: suggestions.trim(),
      questionSnapshot: feedback.questionSnapshot || null,
      updatedAt: new Date().toISOString(),
    };

    allFeedback[feedbackIndex] = updatedFeedback;

    localStorage.setItem(
      "studentFeedback",
      JSON.stringify(allFeedback)
    );

    localStorage.setItem(editKey, "true");

    showPopup(
      true,
      "Your feedback has been updated successfully!"
    );
  };

  if (!loginData || !feedback) {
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
            className="bg-blue-700 text-white px-6 py-3 rounded-lg inline-block"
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
          <CheckCircle
            size={60}
            className="mx-auto text-green-500 mb-4"
          />

          <h2 className="text-2xl font-bold text-slate-800 mb-3">
            Edit Already Used
          </h2>

          <p className="text-slate-600 mb-6">
            You have already edited your Semester {loginData.semester} feedback.
            It is now view-only.
          </p>

          <button
            onClick={() => navigate("/MyFeedback")}
            className="bg-blue-700 text-white px-6 py-3 rounded-lg"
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
          className="inline-flex items-center gap-2 text-blue-800 font-semibold mb-6"
        >
          <ArrowLeft size={18} />
          Back to My Feedback
        </Link>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">

          <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-blue-800 text-white text-center p-8">
            <GraduationCap size={45} className="mx-auto mb-3 text-amber-400" />

            <h1 className="text-3xl font-bold">
              Edit My Feedback
            </h1>

            <p className="mt-2 text-blue-100">
              Semester {feedback.semester} Feedback
            </p>

            <p className="text-amber-300 text-sm mt-2 font-semibold">
              SPARK COLLEGE
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 md:p-10">

            <div className="bg-amber-50 border border-amber-200 rounded-xl p-4 mb-8">
              <p className="text-amber-900 font-semibold">
                You can edit your feedback only once for this semester.
              </p>
            </div>

            <div className="space-y-7">
              {defaultQuestions.map((_, index) => {
                const options = getOptions(index);

                return (
                  <div
                    key={index}
                    className="border border-slate-200 rounded-xl p-5"
                  >
                    <h3 className="font-semibold text-slate-800 mb-4">
                      {index + 1}. {getQuestionText(index)}
                    </h3>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                      {options.map((option) => {
                        const isSelected =
                          answers[index] === option.letter;

                        return (
                          <label
                            key={option.letter}
                            className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition ${
                              isSelected
                                ? "border-amber-500 bg-amber-50 text-slate-900"
                                : "border-slate-200 hover:bg-slate-50"
                            }`}
                          >
                            <input
                              type="radio"
                              name={`question-${index}`}
                              value={option.letter}
                              checked={isSelected}
                              onChange={() =>
                                handleAnswerChange(index, option.letter)
                              }
                              className="accent-amber-600"
                            />

                            <span className="font-bold">
                              {option.letter}.
                            </span>

                            <span className="font-medium">
                              {option.label}
                            </span>

                            {isSelected && (
                              <span className="text-2xl ml-auto">
                                {option.emoji}
                              </span>
                            )}
                          </label>
                        );
                      })}
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="mt-8">
              <label className="block font-semibold mb-3 text-slate-800">
                Suggestions / Comments (Optional)
              </label>

              <textarea
                value={suggestions}
                onChange={(e) => setSuggestions(e.target.value)}
                rows="4"
                placeholder="Write your suggestions here..."
                className="w-full border border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>

            <button
              type="submit"
              className="mt-8 w-full bg-slate-900 hover:bg-blue-900 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition"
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
                className="mt-6 bg-slate-900 hover:bg-blue-900 text-white px-8 py-2 rounded-lg font-semibold"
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
