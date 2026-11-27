import React from "react";
import { useNavigate } from "react-router-dom";
import { MessageSquare, Pencil, Home } from "lucide-react";

function Viewparentsfeedback() {
  const navigate = useNavigate();

  let feedback = null;

  try {
    const savedData = localStorage.getItem("parentFeedback");
    feedback = savedData ? JSON.parse(savedData) : null;
  } catch (error) {
    console.error("Feedback data error:", error);
  }

  const alreadyEdited =
    localStorage.getItem("parentFeedbackEdited") === "true";

  if (!feedback || typeof feedback !== "object") {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-sky-50 p-5">
        <h2 className="text-xl font-bold text-gray-700">
          No Feedback Found
        </h2>

        <button
          onClick={() => navigate("/ParentsFeedback")}
          className="mt-4 bg-sky-600 text-white px-5 py-2 rounded-lg"
        >
          Give Feedback
        </button>
      </div>
    );
  }

  const questions = Array.isArray(feedback.questions)
    ? feedback.questions
    : [];

  const answers =
    feedback.answers && typeof feedback.answers === "object"
      ? feedback.answers
      : {};

  return (
    <div className="min-h-screen bg-sky-50 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-10">

        <div className="text-center mb-8">
          <MessageSquare className="mx-auto text-sky-600" size={40} />

          <h1 className="text-3xl font-bold text-sky-800 mt-3">
            My Parent Feedback
          </h1>

          <p className="text-gray-500 mt-2">
            Your submitted feedback details
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-4 mb-8">
          <div className="bg-sky-50 p-4 rounded-lg">
            <p className="text-gray-500">Parent Name</p>
            <p className="font-semibold">{feedback.parentName || "-"}</p>
          </div>

          <div className="bg-sky-50 p-4 rounded-lg">
            <p className="text-gray-500">Email</p>
            <p className="font-semibold">{feedback.email || "-"}</p>
          </div>

          <div className="bg-sky-50 p-4 rounded-lg">
            <p className="text-gray-500">Student Roll Number</p>
            <p className="font-semibold">{feedback.rollNumber || "-"}</p>
          </div>

          <div className="bg-sky-50 p-4 rounded-lg">
            <p className="text-gray-500">Relationship</p>
            <p className="font-semibold">{feedback.relationship || "-"}</p>
          </div>
        </div>

        <h2 className="text-xl font-bold text-sky-700 mb-5">
          Your Answers
        </h2>

        {questions.length === 0 ? (
          <p className="text-gray-600">No questions found.</p>
        ) : (
          <div className="space-y-4">
            {questions.map((question, index) => (
              <div key={index} className="border rounded-xl p-4">
                <p className="font-semibold text-gray-800">
                  {index + 1}.{" "}
                  {typeof question === "string"
                    ? question
                    : question?.question || `Question ${index + 1}`}
                </p>

                <p className="text-sky-700 mt-2">
                  Answer: {String(answers[index] ?? "Not answered")}
                </p>
              </div>
            ))}
          </div>
        )}

        <div className="mt-6">
          <h3 className="font-semibold">Suggestions</h3>
          <p className="text-gray-600 mt-2">
            {feedback.suggestions || "No suggestions provided."}
          </p>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-3">
          {!alreadyEdited ? (
            <button
              onClick={() => navigate("/ChangeParentFeedback")}
              className="flex-1 bg-sky-600 hover:bg-sky-700 text-white py-3 rounded-lg flex justify-center items-center gap-2"
            >
              <Pencil size={18} />
              Edit Feedback
            </button>
          ) : (
            <p className="flex-1 text-center bg-gray-100 text-gray-600 py-3 rounded-lg">
              Editing limit completed. View Only.
            </p>
          )}

          <button
            onClick={() => navigate("/")}
            className="flex-1 border border-sky-600 text-sky-700 py-3 rounded-lg flex justify-center items-center gap-2"
          >
            <Home size={18} />
            Home
          </button>
        </div>

      </div>
    </div>
  );
}

export default Viewparentsfeedback;