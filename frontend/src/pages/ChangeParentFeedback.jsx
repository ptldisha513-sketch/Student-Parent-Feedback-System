
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Save,
  ArrowLeft,
  CheckCircle,
  XCircle,
  GraduationCap,
} from "lucide-react";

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
  const [feedbackList, setFeedbackList] = useState([]);
  const [answers, setAnswers] = useState({});
  const [suggestions, setSuggestions] = useState("");
  const [editKey, setEditKey] = useState("");
  const [alreadyEdited, setAlreadyEdited] = useState(false);

  const [popup, setPopup] = useState({
    show: false,
    success: false,
    message: "",
  });

  useEffect(() => {
    try {
      const savedData = JSON.parse(
        localStorage.getItem("parentFeedback") || "[]"
      );

      const list = Array.isArray(savedData)
        ? savedData
        : savedData
        ? [savedData]
        : [];

      const loginData = JSON.parse(
        localStorage.getItem("parentLoginData") || "{}"
      );

      setFeedbackList(list);

      const currentFeedback = list.find(
        (item) =>
          normalize(item.rollNumber) === normalize(loginData.rollNumber) &&
          normalize(item.email) === normalize(loginData.email)
      );

      if (!currentFeedback) return;

      setFeedback(currentFeedback);
      setAnswers(currentFeedback.answers || {});
      setSuggestions(currentFeedback.suggestions || "");

      const key = `parentFeedbackEdited_${normalize(
        loginData.rollNumber
      )}_${normalize(loginData.email)}`;

      setEditKey(key);
      setAlreadyEdited(localStorage.getItem(key) === "true");
    } catch (error) {
      console.error("Feedback loading error:", error);
    }
  }, []);

  const getQuestionText = (index) => {
    const snapshot = feedback?.questionSnapshot?.[index];

    if (typeof snapshot === "string") return snapshot;
    if (snapshot?.question) return snapshot.question;
    if (snapshot?.text) return snapshot.text;

    const question = feedback?.questions?.[index];

    if (typeof question === "string") return question;
    if (question?.question) return question.question;

    return defaultQuestions[index] || `Question ${index + 1}`;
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

    return defaultOptions;
  };

  const getQuestionCount = () => {
    if (Array.isArray(feedback?.questionSnapshot)) {
      return feedback.questionSnapshot.length;
    }

    if (Array.isArray(feedback?.questions)) {
      return feedback.questions.length;
    }

    return defaultQuestions.length;
  };

  const handleAnswerChange = (index, value) => {
    setAnswers((previous) => ({
      ...previous,
      [index]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!feedback || !editKey) {
      setPopup({
        show: true,
        success: false,
        message: "No feedback found!",
      });
      return;
    }

    if (
      alreadyEdited ||
      localStorage.getItem(editKey) === "true"
    ) {
      setAlreadyEdited(true);

      setPopup({
        show: true,
        success: false,
        message: "You have already used your editing option.",
      });
      return;
    }

    const questionCount = getQuestionCount();

    for (let index = 0; index < questionCount; index++) {
      if (!answers[index]) {
        setPopup({
          show: true,
          success: false,
          message: `Please answer Question ${index + 1}.`,
        });
        return;
      }
    }

    try {
      const answerScores = {};

      for (let index = 0; index < questionCount; index++) {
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

      const updatedList = feedbackList.map((item) => {
        const isSameFeedback =
          item.id && feedback.id
            ? item.id === feedback.id
            : normalize(item.rollNumber) === normalize(feedback.rollNumber) &&
              normalize(item.email) === normalize(feedback.email);

        return isSameFeedback ? updatedFeedback : item;
      });

      localStorage.setItem(
        "parentFeedback",
        JSON.stringify(updatedList)
      );

      localStorage.setItem(editKey, "true");

      setFeedback(updatedFeedback);
      setFeedbackList(updatedList);
      setAlreadyEdited(true);

      setPopup({
        show: true,
        success: true,
        message: "Your feedback has been updated successfully!",
      });
    } catch (error) {
      console.error("Feedback saving error:", error);

      setPopup({
        show: true,
        success: false,
        message: "Unable to save feedback. Please try again.",
      });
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
      navigate("/MyParentFeedback");
    }
  };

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

          <button
            onClick={() => navigate("/ParentsFeedback")}
            className="mt-4 bg-slate-900 text-white px-5 py-3 rounded-lg"
          >
            Give Feedback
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
          onClick={() => navigate("/MyParentFeedback")}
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
                  onClick={() => navigate("/MyParentFeedback")}
                  className="mt-4 bg-slate-900 text-white px-5 py-3 rounded-lg"
                >
                  View My Feedback
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit}>

                <div className="grid md:grid-cols-2 gap-4 mb-8">
                  {[
                    ["Parent Name", feedback.parentName],
                    ["Email", feedback.email],
                    ["Student Roll Number", feedback.rollNumber],
                    ["Contact Number", feedback.contactNumber],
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
                              answers[index] === option.letter;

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
                                    handleAnswerChange(index, option.letter)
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
                    onChange={(e) => setSuggestions(e.target.value)}
                    rows="4"
                    placeholder="Enter your suggestions..."
                    className="w-full border border-slate-300 rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-amber-400"
                  />
                </div>

                <div className="flex flex-col sm:flex-row gap-3 mt-8">
                  <button
                    type="submit"
                    className="flex-1 bg-slate-900 hover:bg-blue-900 text-white py-3 rounded-lg flex items-center justify-center gap-2 font-semibold transition"
                  >
                    <Save size={18} />
                    Save Changes
                  </button>

                  <button
                    type="button"
                    onClick={() => navigate("/MyParentFeedback")}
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
