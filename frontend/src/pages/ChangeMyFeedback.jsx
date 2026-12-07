
import React, { useEffect, useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import {
  GraduationCap,
  ArrowLeft,
  Save,
  CheckCircle,
  XCircle,
} from "lucide-react";

const API_URL = "https://spark-college-backend.onrender.com/api/student-feedback/";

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
  String(value ?? "").trim().toLowerCase();

function ChangeMyFeedback() {
  const navigate = useNavigate();

  const [loginData] = useState(() => {
    try {
      return JSON.parse(
        localStorage.getItem("studentLoginData") || "null"
      );
    } catch {
      return null;
    }
  });

  const [feedback, setFeedback] = useState(null);
  const [answers, setAnswers] = useState({});
  const [suggestions, setSuggestions] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  const [popup, setPopup] = useState({
    show: false,
    success: false,
    message: "",
  });

  const showPopup = (success, message) => {
    setPopup({
      show: true,
      success,
      message,
    });
  };

  // Load the logged-in student's feedback
  useEffect(() => {
    let isMounted = true;

    const fetchFeedback = async () => {
      if (
        !loginData?.rollNumber ||
        !loginData?.email ||
        !loginData?.semester
      ) {
        if (isMounted) setLoading(false);
        return;
      }

      try {
        const params = new URLSearchParams({
          roll_number: loginData.rollNumber,
          email: loginData.email,
          semester: String(loginData.semester),
        });

        const response = await fetch(
          `${API_URL}?${params.toString()}`
        );

        if (!response.ok) {
          throw new Error("Unable to load feedback.");
        }

        const data = await response.json();

        const feedbackList = Array.isArray(data)
          ? data
          : Array.isArray(data.results)
          ? data.results
          : [];

        const studentFeedback = feedbackList.find(
          (item) =>
            normalize(item.roll_number) ===
              normalize(loginData.rollNumber) &&
            normalize(item.email) ===
              normalize(loginData.email) &&
            String(item.semester) ===
              String(loginData.semester)
        );

        if (!isMounted) return;

        if (studentFeedback) {
          setFeedback(studentFeedback);
          setAnswers(studentFeedback.answers || {});
          setSuggestions(studentFeedback.suggestions || "");
        }
      } catch (error) {
        console.error("Feedback loading error:", error);

        if (isMounted) {
          showPopup(
            false,
            "Unable to connect to the server. Please try again."
          );
        }
      } finally {
        if (isMounted) setLoading(false);
      }
    };

    fetchFeedback();

    return () => {
      isMounted = false;
    };
  }, [loginData]);

  const getQuestionSnapshot = (index) => {
    const snapshots =
      feedback?.question_snapshot ||
      feedback?.questionSnapshot ||
      [];

    return snapshots[index];
  };

  const getQuestionText = (index) => {
    const snapshot = getQuestionSnapshot(index);

    if (typeof snapshot === "string") return snapshot;
    if (snapshot?.question) return snapshot.question;
    if (snapshot?.text) return snapshot.text;

    return (
      feedback?.questions?.[index] ||
      defaultQuestions[index]
    );
  };

  const getOptions = (index) => {
    const snapshot = getQuestionSnapshot(index);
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

    return defaultOptions.map(
      ([letter, label, emoji, score]) => ({
        letter,
        label,
        emoji,
        score,
      })
    );
  };

  const handleAnswerChange = (questionIndex, letter) => {
    setAnswers((previous) => ({
      ...previous,
      [questionIndex]: letter,
    }));
  };

  // Save edited feedback
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (saving) return;

    if (!feedback || !loginData) {
      showPopup(false, "Your feedback record was not found.");
      return;
    }

    if (feedback.edit_used === true) {
      showPopup(
        false,
        "You have already used your one-time edit."
      );
      return;
    }

    for (let index = 0; index < 10; index++) {
      const selectedAnswer =
        answers[index] || answers[String(index)];

      if (!selectedAnswer) {
        showPopup(
          false,
          `Please answer question ${index + 1}.`
        );
        return;
      }
    }

    const answerScores = {};

    for (let index = 0; index < 10; index++) {
      const selectedAnswer =
        answers[index] || answers[String(index)];

      const selectedOption = getOptions(index).find(
        (option) => option.letter === selectedAnswer
      );

      if (selectedOption) {
        answerScores[index] = selectedOption.score;
      }
    }

    const updateData = {
      roll_number:
        feedback.roll_number || loginData.rollNumber,
      email: feedback.email || loginData.email,
      semester:
        feedback.semester || loginData.semester,
      answers,
      answer_scores: answerScores,
      suggestions: suggestions.trim(),
    };

    setSaving(true);

    try {
      const response = await fetch(
        `${API_URL}${feedback.feedback_id}/edit/`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify(updateData),
        }
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        showPopup(
          false,
          result.error ||
            result.detail ||
            "Unable to update feedback. Please try again."
        );
        return;
      }

      setFeedback(result);

      showPopup(
        true,
        "Your feedback has been updated successfully!"
      );
    } catch (error) {
      console.error("Feedback update error:", error);

      showPopup(
        false,
        "Server connection failed. Please try again."
      );
    } finally {
      setSaving(false);
    }
  };

  const handlePopupClose = () => {
    const wasSuccessful = popup.success;

    setPopup({
      show: false,
      success: false,
      message: "",
    });

    if (wasSuccessful) {
      navigate("/MyFeedback");
    }
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50">
        <p className="text-lg font-semibold text-slate-700">
          Loading your feedback...
        </p>
      </div>
    );
  }

  if (!loginData || !feedback) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 px-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center max-w-md w-full">
          <XCircle
            size={60}
            className="mx-auto text-red-500 mb-4"
          />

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

  if (feedback.edit_used === true) {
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
            You have already edited your Semester{" "}
            {loginData.semester} feedback. It is now view-only.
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
            <GraduationCap
              size={45}
              className="mx-auto mb-3 text-amber-400"
            />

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

                const selectedAnswer =
                  answers[index] ||
                  answers[String(index)] ||
                  "";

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
                          selectedAnswer === option.letter;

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
                                handleAnswerChange(
                                  index,
                                  option.letter
                                )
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
                onChange={(e) =>
                  setSuggestions(e.target.value)
                }
                rows="4"
                placeholder="Write your suggestions here..."
                className="w-full border border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-amber-400"
              />
            </div>

            <button
              type="submit"
              disabled={saving}
              className="mt-8 w-full bg-slate-900 hover:bg-blue-900 disabled:opacity-60 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2 transition"
            >
              <Save size={18} />
              {saving ? "Saving..." : "Save Changes"}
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

            <button
              type="button"
              onClick={handlePopupClose}
              className="mt-6 bg-slate-900 hover:bg-blue-900 text-white px-8 py-2 rounded-lg font-semibold"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ChangeMyFeedback;
