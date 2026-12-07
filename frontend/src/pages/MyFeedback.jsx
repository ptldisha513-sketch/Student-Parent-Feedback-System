
import React, { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  GraduationCap,
  ArrowLeft,
  ClipboardList,
  Pencil,
  Home,
  CheckCircle,
  Star,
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

const answerLabels = {
  A: "Excellent",
  B: "Good",
  C: "Average",
  D: "Poor",
  E: "Very Poor",
};

const answerEmojis = {
  A: "🌟",
  B: "😊",
  C: "😐",
  D: "🙁",
  E: "😞",
};

function safeRead(key, fallback) {
  try {
    const value = JSON.parse(localStorage.getItem(key) || "null");
    return value ?? fallback;
  } catch {
    return fallback;
  }
}

function normalize(value) {
  return String(value || "").trim().toLowerCase();
}

function MyFeedback() {
  const navigate = useNavigate();

  const loginData = safeRead("studentLoginData", null);

  const [feedback, setFeedback] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [retry, setRetry] = useState(0);

  useEffect(() => {
    let ignore = false;

    async function fetchFeedback() {
      if (
        !loginData ||
        !loginData.rollNumber ||
        !loginData.email ||
        !loginData.semester
      ) {
        setLoading(false);
        setError("Student login details are missing. Please login again.");
        return;
      }

      setLoading(true);
      setError("");
      setFeedback(null);

      try {
        const params = new URLSearchParams({
          roll_number: loginData.rollNumber,
          email: loginData.email,
          semester: String(loginData.semester),
        });

        const response = await fetch(`${API_URL}?${params.toString()}`);

        if (!response.ok) {
          throw new Error(
            response.status === 403
              ? "You are not authorized to view this feedback."
              : "Unable to load feedback from the server."
          );
        }

        const data = await response.json();

        const allFeedback = Array.isArray(data)
          ? data
          : Array.isArray(data.results)
            ? data.results
            : [];

        const foundFeedback = allFeedback.find((item) => {
          const sameRoll =
            normalize(item.roll_number) ===
            normalize(loginData.rollNumber);

          const sameEmail =
            normalize(item.email) === normalize(loginData.email);

          const sameSemester =
            String(item.semester || "") ===
            String(loginData.semester || "");

          return sameRoll && sameEmail && sameSemester;
        });

        if (!ignore) {
          setFeedback(foundFeedback || null);
        }
      } catch (err) {
        if (!ignore) {
          setError(
            err.message ||
              "Something went wrong while loading your feedback."
          );
        }
      } finally {
        if (!ignore) {
          setLoading(false);
        }
      }
    }

    fetchFeedback();

    return () => {
      ignore = true;
    };
  }, [
    loginData?.rollNumber,
    loginData?.email,
    loginData?.semester,
    retry,
  ]);

  const editKey = `studentFeedbackEdited_${normalize(
    loginData?.rollNumber
  )}_${normalize(loginData?.email)}_${loginData?.semester || ""}`;

  const alreadyEdited = localStorage.getItem(editKey) === "true";

  if (!loginData) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center max-w-md w-full">
          <GraduationCap
            size={55}
            className="mx-auto text-[#b18b19] mb-4"
          />

          <h2 className="text-2xl font-bold text-[#102746] mb-3">
            Login Required
          </h2>

          <p className="text-slate-600 mb-6">
            Please login to view your submitted feedback.
          </p>

          <Link
            to="/StudentLogin"
            className="inline-flex bg-[#102746] hover:bg-[#0b192e] text-white px-6 py-3 rounded-xl font-semibold"
          >
            Student Login
          </Link>
        </div>
      </div>
    );
  }

  if (loading) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center max-w-md w-full">
          <ClipboardList
            size={50}
            className="mx-auto text-[#b18b19] mb-4"
          />

          <h2 className="text-xl font-bold text-[#102746] mb-2">
            Loading Your Feedback
          </h2>

          <p className="text-slate-600">
            Please wait while we fetch your feedback.
          </p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center max-w-md w-full">
          <ClipboardList
            size={55}
            className="mx-auto text-red-500 mb-4"
          />

          <h2 className="text-2xl font-bold text-[#102746] mb-3">
            Unable to Load Feedback
          </h2>

          <p className="text-slate-600 mb-6">{error}</p>

          <button
            type="button"
            onClick={() => setRetry((value) => value + 1)}
            className="bg-[#102746] hover:bg-[#0b192e] text-white px-6 py-3 rounded-xl font-semibold"
          >
            Try Again
          </button>
        </div>
      </div>
    );
  }

  if (!feedback) {
    return (
      <div className="min-h-screen bg-slate-50 flex items-center justify-center p-4">
        <div className="bg-white rounded-2xl shadow-lg p-8 text-center max-w-md w-full">
          <ClipboardList
            size={55}
            className="mx-auto text-[#b18b19] mb-4"
          />

          <h2 className="text-2xl font-bold text-[#102746] mb-3">
            No Feedback Found
          </h2>

          <p className="text-slate-600 mb-6">
            Your submitted feedback could not be found.
          </p>

          <Link
            to="/StudentFeedback"
            className="inline-flex bg-[#102746] hover:bg-[#0b192e] text-white px-6 py-3 rounded-xl font-semibold"
          >
            Go to Feedback Form
          </Link>
        </div>
      </div>
    );
  }

  const questionSnapshot = Array.isArray(feedback.question_snapshot)
    ? feedback.question_snapshot
    : [];

  const answers = feedback.answers || {};
  const answerScores = feedback.answer_scores || {};

  const questions =
    questionSnapshot.length > 0
      ? questionSnapshot
      : (
          Array.isArray(feedback.questions) &&
          feedback.questions.length > 0
            ? feedback.questions
            : defaultQuestions
        ).map((question, index) => ({
          question:
            typeof question === "string"
              ? question
              : question.question,
          selectedOptionId: answers[index] || answers[String(index)],
          score: answerScores[index] || answerScores[String(index)] || 0,
        }));

  const getAnswer = (question, index) => {
    if (typeof question === "string") {
      const selectedId = answers[index] || answers[String(index)];

      if (!selectedId) return "Not answered";

      return `${selectedId}. ${
        answerLabels[selectedId] || selectedId
      } ${answerEmojis[selectedId] || ""}`;
    }

    const selectedId =
      question.selectedOptionId ||
      question.selected_option_id ||
      answers[index] ||
      answers[String(index)];

    if (!selectedId) return "Not answered";

    const selectedOption =
      question.selectedOption ||
      question.options?.find(
        (option) => option.id === selectedId
      )?.label;

    const emoji =
      question.emoji ||
      question.options?.find(
        (option) => option.id === selectedId
      )?.emoji ||
      answerEmojis[selectedId];

    const label =
      selectedOption || answerLabels[selectedId] || selectedId;

    return `${selectedId}. ${label} ${emoji || ""}`;
  };

  const submittedDate = feedback.submitted_at
    ? new Date(feedback.submitted_at).toLocaleString()
    : "—";

  return (
    <div className="min-h-screen bg-slate-50 text-slate-800">
      <header className="bg-[#0b192e] text-white shadow-lg">
        <div className="max-w-5xl mx-auto px-4 py-5 flex items-center justify-between gap-4">
          <Link to="/" className="flex items-center gap-3">
            <div className="w-11 h-11 rounded-xl bg-[#d4af37] text-[#0b192e] flex items-center justify-center">
              <GraduationCap size={27} />
            </div>

            <div>
              <h1 className="font-bold text-xl tracking-wide">
                SPARK College
              </h1>

              <p className="text-[10px] tracking-[2px] text-[#d4af37]">
                LEARN • GROW • EXCEL
              </p>
            </div>
          </Link>

          <Link
            to="/UserDashboard"
            className="flex items-center gap-2 text-sm text-slate-200 hover:text-[#d4af37]"
          >
            <ArrowLeft size={17} />
            Dashboard
          </Link>
        </div>
      </header>

      <main className="max-w-4xl mx-auto px-4 py-8 md:py-12">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-[#102746] hover:text-[#b18b19] mb-6 font-medium"
        >
          <ArrowLeft size={18} />
          Back to Home
        </Link>

        <div className="bg-[#102746] rounded-2xl p-7 md:p-9 text-white mb-8 shadow-lg">
          <div className="flex items-center gap-3 mb-3">
            <ClipboardList size={30} className="text-[#d4af37]" />

            <h2 className="text-2xl md:text-3xl font-bold">
              My Feedback
            </h2>
          </div>

          <p className="text-slate-300">
            View your previously submitted college feedback.
          </p>

          <p className="text-[#d4af37] text-xs tracking-widest mt-3">
            SPARK COLLEGE • STUDENT FEEDBACK
          </p>
        </div>

        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6 mb-6">
          <div className="flex items-center gap-3 mb-5">
            <GraduationCap className="text-[#b18b19]" size={25} />

            <h3 className="text-xl font-bold text-[#102746]">
              Student Details
            </h3>
          </div>

          <div className="grid sm:grid-cols-2 gap-4 text-slate-600">
            <p>
              <strong className="text-slate-800">Name:</strong>{" "}
              {feedback.name || "—"}
            </p>

            <p>
              <strong className="text-slate-800">Roll Number:</strong>{" "}
              {feedback.roll_number || "—"}
            </p>

            <p>
              <strong className="text-slate-800">Email:</strong>{" "}
              {feedback.email || "—"}
            </p>

            <p>
              <strong className="text-slate-800">Department:</strong>{" "}
              {feedback.department || "—"}
            </p>

            <p>
              <strong className="text-slate-800">Semester:</strong>{" "}
              {feedback.semester || "—"}
            </p>

            <p>
              <strong className="text-slate-800">Submitted:</strong>{" "}
              {submittedDate}
            </p>
          </div>
        </section>

        <section className="bg-white rounded-2xl shadow-sm border border-slate-200 p-6">
          <div className="flex items-center gap-3 mb-6">
            <Star className="text-[#b18b19]" size={23} />

            <h3 className="text-xl font-bold text-[#102746]">
              Submitted Answers
            </h3>
          </div>

          <div className="space-y-4">
            {questions.map((item, index) => {
              const questionText =
                typeof item === "string"
                  ? item
                  : item.question || `Question ${index + 1}`;

              const answer = getAnswer(item, index);

              return (
                <div
                  key={
                    typeof item === "object"
                      ? item.questionId ||
                        item.question_id ||
                        index
                      : index
                  }
                  className="border border-slate-200 rounded-xl p-4 hover:border-[#d4af37]/60 transition"
                >
                  <p className="font-semibold text-slate-800 mb-3">
                    <span className="text-[#b18b19] mr-2">
                      {index + 1}.
                    </span>

                    {questionText}
                  </p>

                  <span className="inline-flex items-center bg-amber-50 border border-amber-100 text-[#102746] px-4 py-2 rounded-lg font-medium">
                    {answer}
                  </span>
                </div>
              );
            })}
          </div>

          {feedback.suggestions && (
            <div className="mt-6 border border-slate-200 rounded-xl p-5 bg-slate-50">
              <h3 className="font-bold text-[#102746] mb-2">
                Suggestions / Comments
              </h3>

              <p className="text-slate-600 whitespace-pre-wrap">
                {feedback.suggestions}
              </p>
            </div>
          )}

          <div className="mt-8 border-t border-slate-200 pt-6">
            {alreadyEdited ? (
              <div className="bg-green-50 border border-green-200 rounded-xl p-4 mb-5 flex gap-3 items-center">
                <CheckCircle
                  className="text-green-600 shrink-0"
                  size={25}
                />

                <p className="text-green-700 font-medium">
                  Your one-time edit has been used. Your feedback is now view-only.
                </p>
              </div>
            ) : (
              <Link
                to="/ChangeMyFeedback"
                className="w-full sm:w-auto bg-[#d4af37] hover:bg-[#e8c95d] text-[#102746] px-6 py-3 rounded-xl inline-flex items-center justify-center gap-2 mb-4 transition font-semibold shadow-sm"
              >
                <Pencil size={18} />
                Edit My Feedback (One Time)
              </Link>
            )}

            <button
              type="button"
              onClick={() => navigate("/")}
              className="w-full sm:w-auto sm:ml-3 bg-slate-700 hover:bg-slate-800 text-white px-6 py-3 rounded-xl inline-flex items-center justify-center gap-2 transition"
            >
              <Home size={18} />
              No Changes – Go to Home
            </button>
          </div>
        </section>

        <p className="text-center text-xs text-slate-500 mt-6">
          SPARK College • LEARN • GROW • EXCEL
        </p>
      </main>
    </div>
  );
}

export default MyFeedback;
