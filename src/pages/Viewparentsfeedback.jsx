import React from "react";
import { useNavigate } from "react-router-dom";
import {
  MessageSquare,
  Pencil,
  Home,
  CheckCircle,
} from "lucide-react";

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

  const feedback = feedbackData.find((item) => {
    return (
      String(item.rollNumber || "").trim().toLowerCase() ===
        String(loginData.rollNumber || "").trim().toLowerCase() &&
      String(item.email || "").trim().toLowerCase() ===
        String(loginData.email || "").trim().toLowerCase()
    );
  });

  const editKey = `parentFeedbackEdited_${loginData.rollNumber}_${loginData.email}`;

  const alreadyEdited =
    localStorage.getItem(editKey) === "true";

  if (!feedback) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-sky-50 p-5">
        <h2 className="text-xl font-bold text-gray-700">
          No Feedback Found
        </h2>

        <p className="text-gray-500 mt-2">
          Please submit your feedback first.
        </p>

        <button
          onClick={() => navigate("/ParentsFeedback")}
          className="mt-4 bg-sky-600 hover:bg-sky-700 text-white px-5 py-2 rounded-lg"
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
          <MessageSquare
            className="mx-auto text-sky-600"
            size={40}
          />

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
            <p className="font-semibold">
              {feedback.parentName || "-"}
            </p>
          </div>

          <div className="bg-sky-50 p-4 rounded-lg">
            <p className="text-gray-500">Email</p>
            <p className="font-semibold">
              {feedback.email || "-"}
            </p>
          </div>

          <div className="bg-sky-50 p-4 rounded-lg">
            <p className="text-gray-500">Student Roll Number</p>
            <p className="font-semibold">
              {feedback.rollNumber || "-"}
            </p>
          </div>

          <div className="bg-sky-50 p-4 rounded-lg">
            <p className="text-gray-500">Contact Number</p>
            <p className="font-semibold">
              {feedback.contactNumber || "-"}
            </p>
          </div>

          <div className="bg-sky-50 p-4 rounded-lg">
            <p className="text-gray-500">Relationship</p>
            <p className="font-semibold">
              {feedback.relationship || "-"}
            </p>
          </div>

        </div>

        <h2 className="text-xl font-bold text-sky-700 mb-5">
          Your Answers
        </h2>

        {questions.length === 0 ? (
          <p className="text-gray-600">
            No questions found.
          </p>
        ) : (
          <div className="space-y-4">

            {questions.map((question, index) => (
              <div
                key={index}
                className="border rounded-xl p-4"
              >
                <p className="font-semibold text-gray-800">
                  {index + 1}.{" "}
                  {typeof question === "string"
                    ? question
                    : question?.question || `Question ${index + 1}`}
                </p>

                <p className="text-sky-700 mt-2">
                  Answer:{" "}
                  {String(answers[index] ?? "Not answered")}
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
              Edit My Feedback
            </button>
          ) : (
            <div className="flex-1 bg-green-50 text-green-700 py-3 rounded-lg flex justify-center items-center gap-2">
              <CheckCircle size={18} />
              Editing limit completed. View Only.
            </div>
          )}

          <button
            onClick={() => navigate("/")}
            className="flex-1 border border-sky-600 text-sky-700 hover:bg-sky-50 py-3 rounded-lg flex justify-center items-center gap-2"
          >
            <Home size={18} />
            No Changes – Go to Home
          </button>

        </div>

      </div>
    </div>
  );
}

export default Viewparentsfeedback;