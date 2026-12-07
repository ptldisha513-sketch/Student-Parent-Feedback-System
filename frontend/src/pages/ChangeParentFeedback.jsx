
import React, { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import {
  Save,
  ArrowLeft,
  CheckCircle,
  XCircle,
  GraduationCap,
} from "lucide-react";

const API_URL = "https://spark-college-backend.onrender.com/api/student-feedback/parent/";

const normalize = (value) =>
  String(value || "").trim().toLowerCase();

const defaultQuestions = [
  "How satisfied are you with the overall teaching quality?",
  "How is the communication between teachers and parents?",
  "Are you regularly informed about your child's academic progress?",
  "Are teachers approachable when you need help?",
  "How satisfied are you with your child's discipline and behaviour?",
  "How do you rate the cleanliness of the college campus?",
  "How satisfied are you with the safety arrangements of the college?",
  "How do you rate the library and computer lab facilities?",
  "How satisfied are you with sports and extracurricular activities?",
  "Overall, how satisfied are you with the college?",
];

const defaultOptions = [
  { letter: "A", label: "Excellent", emoji: "🌟", score: 5 },
  { letter: "B", label: "Good", emoji: "😊", score: 4 },
  { letter: "C", label: "Average", emoji: "😐", score: 3 },
  { letter: "D", label: "Poor", emoji: "🙁", score: 2 },
  { letter: "E", label: "Very Poor", emoji: "😞", score: 1 },
];

function ChangeParentFeedback() {
  const navigate = useNavigate();

  const [feedback, setFeedback] = useState(null);
  const [answers, setAnswers] = useState({});
  const [suggestions, setSuggestions] = useState("");
  const [alreadyEdited, setAlreadyEdited] = useState(false);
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

  // LOAD PARENT FEEDBACK
  const loadFeedback = useCallback(async () => {
    try {
      setLoading(true);

      const loginData = JSON.parse(
        localStorage.getItem("parentLoginData") || "null"
      );

      if (!loginData) {
        setFeedback(null);
        showPopup(false, "Please login again to continue.");
        return;
      }

      const loginRoll = normalize(
        loginData.roll_number ||
        loginData.rollNumber ||
        loginData.studentRollNumber
      );

      const loginEmail = normalize(loginData.email);

      if (!loginRoll || !loginEmail) {
        setFeedback(null);
        showPopup(
          false,
          "Parent login details are incomplete. Please login again."
        );
        return;
      }

      const params = new URLSearchParams({
        roll_number: loginRoll,
        email: loginEmail,
      });

      const response = await fetch(
        `${API_URL}?${params.toString()}`
      );

      const data = await response.json().catch(() => []);

      if (!response.ok) {
        throw new Error(
          data.detail ||
          data.error ||
          data.message ||
          `Unable to load feedback. Status: ${response.status}`
        );
      }

      const list = Array.isArray(data)
        ? data
        : Array.isArray(data.results)
        ? data.results
        : [];

      const currentFeedback = list.find(
        (item) =>
          normalize(item.roll_number || item.rollNumber) === loginRoll &&
          normalize(item.email) === loginEmail
      );

      if (!currentFeedback) {
        setFeedback(null);
        showPopup(false, "Your parent feedback record was not found.");
        return;
      }

      setFeedback(currentFeedback);

      // Preserve saved answer format
      const savedAnswers = currentFeedback.answers || {};
      setAnswers(savedAnswers);

      setSuggestions(currentFeedback.suggestions || "");

      setAlreadyEdited(
        Boolean(
          currentFeedback.edit_used ??
          currentFeedback.editUsed
        )
      );
    } catch (error) {
      console.error("Parent feedback loading error:", error);
      setFeedback(null);
      showPopup(
        false,
        error.message || "Unable to load feedback."
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadFeedback();
  }, [loadFeedback]);

  // QUESTION SNAPSHOT
  const getQuestionSnapshot = () =>
    feedback?.question_snapshot ||
    feedback?.questionSnapshot ||
    [];

  // QUESTION TEXT
  const getQuestionText = (index) => {
    const snapshot = getQuestionSnapshot()[index];

    if (typeof snapshot === "string") {
      return snapshot;
    }

    if (snapshot?.question) {
      return snapshot.question;
    }

    if (snapshot?.text) {
      return snapshot.text;
    }

    const question = feedback?.questions?.[index];

    if (typeof question === "string") {
      return question;
    }

    if (question?.question) {
      return question.question;
    }

    if (question?.text) {
      return question.text;
    }

    return defaultQuestions[index] || `Question ${index + 1}`;
  };

  // OPTIONS
  const getOptions = (index) => {
    const snapshot = getQuestionSnapshot()[index];
    const savedOptions = snapshot?.options;

    if (
      Array.isArray(savedOptions) &&
      savedOptions.length > 0
    ) {
      return savedOptions.map((option) => {
        if (Array.isArray(option)) {
          return {
            letter: String(option[0]),
            label: option[1],
            emoji: option[2] || "",
            score: Number(option[3] ?? 0),
          };
        }

        return {
          letter: String(
            option.id || option.letter || option.value
          ),
          label: option.label || option.text || option.title || "",
          emoji: option.emoji || "",
          score: Number(option.score ?? 0),
        };
      });
    }

    return defaultOptions;
  };

  // QUESTION COUNT
  const getQuestionCount = () => {
    const snapshot = getQuestionSnapshot();

    if (snapshot.length > 0) {
      return snapshot.length;
    }

    if (
      Array.isArray(feedback?.questions) &&
      feedback.questions.length > 0
    ) {
      return feedback.questions.length;
    }

    return defaultQuestions.length;
  };

  // CHANGE ANSWER
  const handleAnswerChange = (index, value) => {
    setAnswers((previous) => ({
      ...previous,
      [index]: value,
    }));
  };

  // SAVE UPDATED FEEDBACK
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!feedback?.feedback_id) {
      showPopup(false, "Feedback ID not found.");
      return;
    }

    if (alreadyEdited || feedback.edit_used) {
      setAlreadyEdited(true);
      showPopup(
        false,
        "You have already used your one-time edit."
      );
      return;
    }

    const questionCount = getQuestionCount();

    for (let index = 0; index < questionCount; index++) {
      if (
        answers[index] === undefined ||
        answers[index] === null ||
        answers[index] === ""
      ) {
        showPopup(
          false,
          `Please answer Question ${index + 1}.`
        );
        return;
      }
    }

    const answerScores = {};

    for (let index = 0; index < questionCount; index++) {
      const selectedOption = getOptions(index).find(
        (option) =>
          String(option.letter) === String(answers[index])
      );

      if (selectedOption) {
        answerScores[index] = selectedOption.score;
      }
    }

    try {
      setSaving(true);

      const response = await fetch(
        `${API_URL}${encodeURIComponent(
          feedback.feedback_id
        )}/edit/`,
        {
          method: "PATCH",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            roll_number: feedback.roll_number || feedback.rollNumber,
            email: feedback.email,
            answers: answers,
            answer_scores: answerScores,
            suggestions: suggestions.trim(),
          }),
        }
      );

      const result = await response.json().catch(() => ({}));

      if (!response.ok) {
        throw new Error(
          result.error ||
          result.message ||
          result.detail ||
          `Update failed. Status: ${response.status}`
        );
      }

      setFeedback((previous) => ({
        ...previous,
        ...result,
        edit_used: true,
      }));

      setAlreadyEdited(true);

      showPopup(
        true,
        "Your parent feedback has been updated successfully!"
      );
    } catch (error) {
      console.error("Parent feedback update error:", error);

      showPopup(
        false,
        error.message || "Unable to update feedback."
      );
    } finally {
      setSaving(false);
    }
  };

  // POPUP CLOSE
  const handlePopupClose = () => {
    const wasSuccessful = popup.success;

    setPopup({
      show: false,
      success: false,
      message: "",
    });

    if (wasSuccessful) {
      navigate("/Viewparentsfeedback");
    }
  };

  // LOADING
  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <div className="bg-white p-8 rounded-2xl shadow-lg text-center">
          <p className="text-slate-700 font-semibold">
            Loading your feedback...
          </p>
        </div>
      </div>
    );
  }

  // NO FEEDBACK
  if (!feedback) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-slate-50 p-4">
        <div className="bg-white p-8 rounded-2xl shadow-lg text-center max-w-md w-full">
          <XCircle
            size={55}
            className="mx-auto text-red-500 mb-4"
          />

          <h2 className="text-xl font-bold text-slate-800">
            No Feedback Found
          </h2>

          <p className="text-slate-600 mt-2">
            Your parent feedback could not be found for this login.
          </p>

          <button
            onClick={() => navigate("/Viewparentsfeedback")}
            className="mt-4 bg-slate-900 text-white px-5 py-3 rounded-lg"
          >
            Back to My Feedback
          </button>
        </div>
      </div>
    );
  }

  const questionCount = getQuestionCount();

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">

        <button
          type="button"
          onClick={() => navigate("/Viewparentsfeedback")}
          className="inline-flex items-center gap-2 text-blue-900 font-semibold mb-6"
        >
          <ArrowLeft size={18} />
          Back to My Parent Feedback
        </button>

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">

          <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-blue-800 text-white text-center p-8">
            <GraduationCap
              size={45}
              className="mx-auto mb-3 text-amber-400"
            />

            <h1 className="text-3xl font-bold">
              Edit Parent Feedback
            </h1>

            <p className="text-blue-100 mt-2">
              You can edit your feedback only once.
            </p>

            <p className="text-amber-300 text-sm font-semibold mt-2">
              SPARK COLLEGE
            </p>
          </div>

          <div className="p-6 md:p-10">

            {alreadyEdited ? (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-5 text-center">
                <CheckCircle
                  size={45}
                  className="mx-auto text-amber-600 mb-3"
                />

                <p className="font-semibold text-amber-900">
                  You have already used your editing option.
                </p>

                <button
                  onClick={() => navigate("/Viewparentsfeedback")}
                  className="mt-4 bg-slate-900 text-white px-5 py-3 rounded-lg"
                >
                  View My Feedback
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>

                <div className="grid md:grid-cols-2 gap-4 mb-8">
                  {[
                    [
                      "Parent Name",
                      feedback.parent_name || feedback.parentName,
                    ],
                    ["Email", feedback.email],
                    [
                      "Student Roll Number",
                      feedback.roll_number || feedback.rollNumber,
                    ],
                    [
                      "Contact Number",
                      feedback.contact_number || feedback.contactNumber,
                    ],
                    ["Relationship", feedback.relationship],
                  ].map(([label, value]) => (
                    <div key={label}>
                      <label className="block font-semibold mb-2 text-slate-700">
                        {label}
                      </label>

                      <input
                        type="text"
                        value={value || ""}
                        readOnly
                        className="w-full border border-slate-200 rounded-lg p-3 bg-slate-100 text-slate-700"
                      />
                    </div>
                  ))}
                </div>

                <h2 className="text-xl font-bold text-slate-900 mb-5">
                  Feedback Questions
                </h2>

                <div className="space-y-6">
                  {Array.from(
                    { length: questionCount },
                    (_, index) => (
                      <div
                        key={index}
                        className="border border-slate-200 rounded-xl p-5"
                      >
                        <p className="font-semibold text-slate-800 mb-4">
                          {index + 1}. {getQuestionText(index)}
                        </p>

                        <div className="grid sm:grid-cols-2 gap-3">
                          {getOptions(index).map((option) => {
                            const selected =
                              String(answers[index]) ===
                              String(option.letter);

                            return (
                              <label
                                key={option.letter}
                                className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer transition ${
                                  selected
                                    ? "border-amber-500 bg-amber-50"
                                    : "border-slate-200 hover:bg-slate-50"
                                }`}
                              >
                                <input
                                  type="radio"
                                  name={`question-${index}`}
                                  value={option.letter}
                                  checked={selected}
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

                                <span className="font-medium text-slate-800">
                                  {option.label}
                                </span>

                                <span className="ml-auto text-xl">
                                  {option.emoji}
                                </span>
                              </label>
                            );
                          })}
                        </div>
                      </div>
                    )
                  )}
                </div>

                <div className="mt-8">
                  <label className="block font-semibold mb-2 text-slate-800">
                    Suggestions / Comments
                  </label>

                  <textarea
                    value={suggestions}
                    onChange={(e) =>
                      setSuggestions(e.target.value)
                    }
                    rows="4"
                    placeholder="Enter your suggestions..."
                    className="w-full border border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3 mt-8">
                  <button
                    type="submit"
                    disabled={saving || alreadyEdited}
                    className="flex-1 bg-slate-900 hover:bg-blue-900 disabled:opacity-60 text-white py-3 rounded-lg flex items-center justify-center gap-2 font-semibold transition"
                  >
                    <Save size={18} />
                    {saving ? "Saving..." : "Save Changes"}
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate("/Viewparentsfeedback")}
                    className="flex-1 border border-amber-500 text-slate-800 hover:bg-amber-50 py-3 rounded-lg flex items-center justify-center gap-2 font-semibold transition"
                  >
                    <ArrowLeft size={18} />
                    Back
                  </button>
                </div>

              </form>
            )}
          </div>
        </div>
      </div>

      {popup.show && (
        <div className="fixed inset-0 bg-black/50 flex items-center justify-center p-4 z-50">
          <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl p-7 text-center">

            {popup.success ? (
              <CheckCircle
                size={65}
                className="text-green-500 mx-auto mb-4"
              />
            ) : (
              <XCircle
                size={65}
                className="text-red-500 mx-auto mb-4"
              />
            )}

            <h2 className="text-2xl font-bold text-slate-800 mb-3">
              {popup.success ? "Success!" : "Error!"}
            </h2>

            <p className="text-slate-600 mb-6">
              {popup.message}
            </p>

            <button
              onClick={handlePopupClose}
              className="w-full bg-slate-900 hover:bg-blue-900 text-white py-3 rounded-xl font-semibold"
            >
              OK
            </button>

          </div>
        </div>
      )}
    </div>
  );
}

export default ChangeParentFeedback;
