
import React, { useEffect, useState, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import {
  MessageSquare,
  Pencil,
  Home,
  CheckCircle,
  GraduationCap,
  LoaderCircle,
  RefreshCw,
} from "lucide-react";

const API_URL = "https://spark-college-backend.onrender.com/api/student-feedback/parent/";

const normalize = (value) =>
  String(value ?? "").trim().toLowerCase();

const defaultOptions = [
  ["A", "Excellent", "🌟"],
  ["B", "Good", "😊"],
  ["C", "Average", "😐"],
  ["D", "Poor", "🙁"],
  ["E", "Very Poor", "😞"],
];

const getParentLoginData = () => {
  try {
    return JSON.parse(localStorage.getItem("parentLoginData") || "null");
  } catch (error) {
    console.error("Parent login data error:", error);
    return null;
  }
};

function Viewparentsfeedback() {
  const navigate = useNavigate();

  const [loginData] = useState(getParentLoginData);
  const [feedback, setFeedback] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [loadError, setLoadError] = useState("");

  const loadFeedback = useCallback(async () => {
    if (!loginData) {
      setFeedback(null);
      setLoadError("Please login first to view your feedback.");
      setIsLoading(false);
      return;
    }

    const rollNumber = String(
      loginData.rollNumber || loginData.studentRollNumber || ""
    ).trim();

    const email = String(loginData.email || "").trim();

    if (!rollNumber || !email) {
      setFeedback(null);
      setLoadError(
        "Your login details are incomplete. Please logout and login again."
      );
      setIsLoading(false);
      return;
    }

    try {
      setIsLoading(true);
      setLoadError("");

      const response = await axios.get(API_URL, {
        params: {
          roll_number: rollNumber,
          email: email,
        },
      });

      const responseData = response.data;

      const feedbackList = Array.isArray(responseData)
        ? responseData
        : Array.isArray(responseData?.results)
        ? responseData.results
        : [];

      const matchingFeedback = feedbackList.find((item) => {
        const recordRoll =
          item.roll_number || item.rollNumber || "";

        return (
          normalize(recordRoll) === normalize(rollNumber) &&
          normalize(item.email) === normalize(email)
        );
      });

      setFeedback(matchingFeedback || null);
    } catch (error) {
      console.error(
        "Parent feedback loading error:",
        error.response?.data || error.message
      );

      setLoadError(
        error.response?.data?.detail ||
          "Unable to load your feedback. Please check that the Django server is running and try again."
      );

      setFeedback(null);
    } finally {
      setIsLoading(false);
    }
  }, [loginData]);

  useEffect(() => {
    loadFeedback();
  }, [loadFeedback]);

  const getQuestionText = (index) => {
    const snapshot = feedback?.question_snapshot?.[index];

    if (typeof snapshot === "string") return snapshot;
    if (snapshot?.question) return snapshot.question;
    if (snapshot?.text) return snapshot.text;

    const question = feedback?.questions?.[index];

    if (typeof question === "string") return question;
    if (question?.question) return question.question;
    if (question?.text) return question.text;

    return `Question ${index + 1}`;
  };

  const getSelectedOption = (index) => {
    const answers = feedback?.answers || {};
    const answer =
      answers[index] ??
      answers[String(index)] ??
      answers[`q${index + 1}`];

    if (answer === undefined || answer === null || answer === "") {
      return "Not answered";
    }

    const snapshot = feedback?.question_snapshot?.[index];
    const savedOptions = snapshot?.options;

    if (Array.isArray(savedOptions)) {
      const option = savedOptions.find((item) =>
        Array.isArray(item)
          ? String(item[0]) === String(answer)
          : String(item.id || item.letter || item.value) === String(answer)
      );

      if (option) {
        if (Array.isArray(option)) {
          return `${option[1] || ""} ${option[2] || ""}`.trim();
        }

        return `${option.label || option.text || option.title || answer} ${
          option.emoji || ""
        }`.trim();
      }
    }

    const option = defaultOptions.find(
      (item) => String(item[0]) === String(answer)
    );

    return option ? `${option[1]} ${option[2]}` : String(answer);
  };

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-5">
        <LoaderCircle
          size={42}
          className="animate-spin text-amber-500 mb-4"
        />
        <p className="text-slate-600 font-medium">
          Loading your parent feedback...
        </p>
      </div>
    );
  }

  if (loadError) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 p-5">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center max-w-md w-full">
          <MessageSquare
            size={55}
            className="mx-auto text-amber-500 mb-4"
          />

          <h2 className="text-2xl font-bold text-slate-800">
            Unable to Load Feedback
          </h2>

          <p className="text-gray-500 mt-2">{loadError}</p>

          <div className="flex flex-col sm:flex-row gap-3 mt-6">
            <button
              onClick={loadFeedback}
              className="flex-1 bg-slate-900 hover:bg-blue-900 text-white px-5 py-3 rounded-lg flex items-center justify-center gap-2"
            >
              <RefreshCw size={17} />
              Try Again
            </button>

            <button
              onClick={() => navigate("/")}
              className="flex-1 border border-slate-300 text-slate-800 hover:bg-slate-50 px-5 py-3 rounded-lg"
            >
              Go Home
            </button>
          </div>
        </div>
      </div>
    );
  }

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
            No parent feedback was found for your login details. Please
            submit your feedback first.
          </p>

          <button
            onClick={() => navigate("/ParentsFeedback")}
            className="mt-5 bg-slate-900 hover:bg-blue-900 text-white px-6 py-3 rounded-lg"
          >
            Give Feedback
          </button>

          <button
            onClick={() => navigate("/")}
            className="mt-3 ml-2 border border-slate-300 text-slate-800 px-6 py-3 rounded-lg"
          >
            Home
          </button>
        </div>
      </div>
    );
  }

  const questionSnapshot = Array.isArray(feedback.question_snapshot)
    ? feedback.question_snapshot
    : [];

  const questions = Array.isArray(feedback.questions)
    ? feedback.questions
    : [];

  const questionCount = Math.max(
    questionSnapshot.length,
    questions.length
  );

  const alreadyEdited = Boolean(feedback.edit_used);

  const submittedAt =
    feedback.submitted_at || feedback.submittedAt;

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
                ["Feedback ID", feedback.feedback_id],
                ["Parent Name", feedback.parent_name],
                ["Email", feedback.email],
                [
                  "Student Roll Number",
                  feedback.roll_number || feedback.rollNumber,
                ],
                ["Student Semester", feedback.semester],
                ["Contact Number", feedback.contact_number],
                ["Relationship", feedback.relationship],
              ].map(([label, value]) => (
                <div
                  key={label}
                  className="bg-slate-50 border border-slate-200 p-4 rounded-xl"
                >
                  <p className="text-slate-500 text-sm">{label}</p>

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
              <p className="text-gray-600">No questions found.</p>
            ) : (
              <div className="space-y-4">
                {Array.from({ length: questionCount }, (_, index) => (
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
                ))}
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

            {submittedAt && (
              <p className="text-sm text-slate-500 mt-4">
                Submitted: {new Date(submittedAt).toLocaleString("en-IN")}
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
