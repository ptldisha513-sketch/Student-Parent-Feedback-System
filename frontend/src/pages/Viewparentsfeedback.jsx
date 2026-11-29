
import React from "react";
import { useNavigate } from "react-router-dom";
import {
  MessageSquare,
  Pencil,
  Home,
  CheckCircle,
  GraduationCap,
} from "lucide-react";

const normalize = (value) =>
  String(value || "").trim().toLowerCase();

const defaultOptions = [
  ["A", "Excellent", "🌟"],
  ["B", "Good", "😊"],
  ["C", "Average", "😐"],
  ["D", "Poor", "🙁"],
  ["E", "Very Poor", "😞"],
];

function Viewparentsfeedback() {
  const navigate = useNavigate();

  let feedbackData = [];
  let loginData = {};

  try {
    const savedData = JSON.parse(
      localStorage.getItem("parentFeedback") || "[]"
    );

    feedbackData = Array.isArray(savedData)
      ? savedData
      : savedData
      ? [savedData]
      : [];

    loginData = JSON.parse(
      localStorage.getItem("parentLoginData") || "{}"
    );
  } catch (error) {
    console.error("Feedback data error:", error);
  }

  const feedback = feedbackData.find(
    (item) =>
      normalize(item.rollNumber) === normalize(loginData.rollNumber) &&
      normalize(item.email) === normalize(loginData.email)
  );

  const editKey = `parentFeedbackEdited_${normalize(
    loginData.rollNumber
  )}_${normalize(loginData.email)}`;

  const alreadyEdited =
    localStorage.getItem(editKey) === "true";

  const getQuestionText = (index) => {
    const snapshot = feedback?.questionSnapshot?.[index];

    if (typeof snapshot === "string") return snapshot;
    if (snapshot?.question) return snapshot.question;
    if (snapshot?.text) return snapshot.text;

    const question = feedback?.questions?.[index];

    if (typeof question === "string") return question;
    if (question?.question) return question.question;

    return `Question ${index + 1}`;
  };

  const getSelectedOption = (index) => {
    const answer = feedback?.answers?.[index];

    if (!answer) return "Not answered";

    const snapshot = feedback?.questionSnapshot?.[index];
    const savedOptions = snapshot?.options;

    if (Array.isArray(savedOptions)) {
      const option = savedOptions.find((item) =>
        Array.isArray(item)
          ? item[0] === answer
          : (item.id || item.letter || item.value) === answer
      );

      if (option) {
        if (Array.isArray(option)) {
          return `${option[1]} ${option[2] || ""}`.trim();
        }

        return `${option.label || option.text || option.title || answer} ${
          option.emoji || ""
        }`.trim();
      }
    }

    const option = defaultOptions.find(
      (item) => item[0] === answer
    );

    return option
      ? `${option[1]} ${option[2]}`
      : String(answer);
  };

  if (!feedback) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-5">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center max-w-md w-full">
          <MessageSquare
            size={55}
            className="mx-auto text-amber-500 mb-4"
          />

          <h2 className="text-2xl font-bold text-slate-800">
            No Feedback Found
          </h2>

          <p className="text-gray-500 mt-2">
            Please submit your feedback first.
          </p>

          <button
            onClick={() => navigate("/ParentsFeedback")}
            className="mt-5 bg-slate-900 hover:bg-blue-900 text-white px-6 py-3 rounded-lg"
          >
            Give Feedback
          </button>
        </div>
      </div>
    );
  }

  const questionCount = Array.isArray(feedback.questionSnapshot)
    ? feedback.questionSnapshot.length
    : Array.isArray(feedback.questions)
    ? feedback.questions.length
    : 0;

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">

        <div className="bg-white rounded-2xl shadow-xl overflow-hidden">

          <div className="bg-gradient-to-r from-slate-900 via-blue-900 to-blue-800 text-white text-center p-8">
            <GraduationCap
              size={45}
              className="mx-auto mb-3 text-amber-400"
            />

            <h1 className="text-3xl font-bold">
              My Parent Feedback
            </h1>

            <p className="text-blue-100 mt-2">
              Your submitted feedback details
            </p>

            <p className="text-amber-300 text-sm font-semibold mt-2">
              SPARK COLLEGE
            </p>
          </div>

          <div className="p-6 md:p-10">

            <div className="grid md:grid-cols-2 gap-4 mb-8">

              {[
                ["Parent Name", feedback.parentName],
                ["Email", feedback.email],
                ["Student Roll Number", feedback.rollNumber],
                ["Contact Number", feedback.contactNumber],
                ["Relationship", feedback.relationship],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="bg-slate-50 border border-slate-200 p-4 rounded-xl"
                >
                  <p className="text-slate-500 text-sm">
                    {label}
                  </p>

                  <p className="font-semibold text-slate-800 mt-1 break-words">
                    {value || "-"}
                  </p>
                </div>
              ))}

            </div>

            <h2 className="text-xl font-bold text-slate-900 mb-5">
              Your Answers
            </h2>

            {questionCount === 0 ? (
              <p className="text-gray-600">
                No questions found.
              </p>
            ) : (
              <div className="space-y-4">
                {Array.from(
                  { length: questionCount },
                  (_, index) => (
                    <div
                      key={index}
                      className="border border-slate-200 rounded-xl p-5"
                    >
                      <p className="font-semibold text-slate-800">
                        {index + 1}. {getQuestionText(index)}
                      </p>

                      <div className="mt-3 bg-amber-50 border border-amber-200 rounded-lg p-3">
                        <span className="text-sm text-slate-500">
                          Selected Answer
                        </span>

                        <p className="font-semibold text-slate-900 mt-1">
                          {getSelectedOption(index)}
                        </p>
                      </div>
                    </div>
                  )
                )}
              </div>
            )}

            <div className="mt-8 bg-slate-50 border border-slate-200 rounded-xl p-5">
              <h3 className="font-semibold text-slate-800">
                Suggestions / Comments
              </h3>

              <p className="text-slate-600 mt-2 whitespace-pre-wrap">
                {feedback.suggestions || "No suggestions provided."}
              </p>
            </div>

            {feedback.submittedAt && (
              <p className="text-sm text-slate-500 mt-4">
                Submitted:{" "}
                {new Date(feedback.submittedAt).toLocaleString()}
              </p>
            )}

            <div className="mt-8 flex flex-col sm:flex-row gap-3">

              {!alreadyEdited ? (
                <button
                  onClick={() => navigate("/ChangeParentFeedback")}
                  className="flex-1 bg-slate-900 hover:bg-blue-900 text-white py-3 rounded-lg flex justify-center items-center gap-2 font-semibold transition"
                >
                  <Pencil size={18} />
                  Edit My Feedback
                </button>
              ) : (
                <div className="flex-1 bg-green-50 border border-green-200 text-green-700 py-3 rounded-lg flex justify-center items-center gap-2">
                  <CheckCircle size={18} />
                  Editing limit completed. View Only.
                </div>
              )}

              <button
                onClick={() => navigate("/")}
                className="flex-1 border border-amber-500 text-slate-800 hover:bg-amber-50 py-3 rounded-lg flex justify-center items-center gap-2 font-semibold transition"
              >
                <Home size={18} />
                No Changes – Go to Home
              </button>

            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Viewparentsfeedback;

