import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  Save,
  ArrowLeft,
  CheckCircle,
  XCircle,
} from "lucide-react";

function ChangeParentFeedback() {
  const navigate = useNavigate();

  const questions = [
    "How satisfied are you with the overall teaching quality?",
    "How is the communication between teachers and parents?",
    "Are you regularly informed about your child's academic progress?",
    "Are teachers approachable when you need help?",
    "How satisfied are you with your child's discipline and behaviour?",
    "How do you rate the cleanliness of the college campus?",
    "How satisfied are you with the safety arrangements of the college?",
    "How do you rate the library and computer lab facilities?",
    "How satisfied are you with sports and extracurricular activities?",
    "Overall, how satisfied are you with the college?"
  ];

  const options = [
    "Excellent",
    "Good",
    "Average",
    "Poor",
    "Very Poor"
  ];

  const [feedback, setFeedback] = useState(null);
  const [feedbackList, setFeedbackList] = useState([]);
  const [answers, setAnswers] = useState({});
  const [suggestions, setSuggestions] = useState("");
  const [editKey, setEditKey] = useState("");
  const [alreadyEdited, setAlreadyEdited] = useState(false);

  const [popup, setPopup] = useState({
    show: false,
    success: false,
    message: ""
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

      setFeedbackList(list);

      const loginData = JSON.parse(
        localStorage.getItem("parentLoginData") || "{}"
      );

      const currentFeedback = list.find((item) => {
        return (
          String(item.rollNumber || "").trim().toLowerCase() ===
            String(loginData.rollNumber || "").trim().toLowerCase() &&
          String(item.email || "").trim().toLowerCase() ===
            String(loginData.email || "").trim().toLowerCase()
        );
      });

      if (!currentFeedback) {
        return;
      }

      setFeedback(currentFeedback);
      setAnswers(currentFeedback.answers || {});
      setSuggestions(currentFeedback.suggestions || "");

      const key = `parentFeedbackEdited_${loginData.rollNumber}_${loginData.email}`;

      setEditKey(key);
      setAlreadyEdited(
        localStorage.getItem(key) === "true"
      );

    } catch (error) {
      console.error("Feedback loading error:", error);
    }
  }, []);

  const handleAnswerChange = (index, value) => {
    setAnswers((prev) => ({
      ...prev,
      [index]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!feedback) {
      setPopup({
        show: true,
        success: false,
        message: "No feedback found!"
      });
      return;
    }

    if (alreadyEdited || localStorage.getItem(editKey) === "true") {
      setAlreadyEdited(true);

      setPopup({
        show: true,
        success: false,
        message: "You have already used your editing option."
      });
      return;
    }

    for (let i = 0; i < questions.length; i++) {
      if (!answers[i]) {
        setPopup({
          show: true,
          success: false,
          message: `Please answer Question ${i + 1}.`
        });
        return;
      }
    }

    try {
      const updatedList = feedbackList.map((item) => {
        if (
          String(item.rollNumber || "").trim().toLowerCase() ===
            String(feedback.rollNumber || "").trim().toLowerCase() &&
          String(item.email || "").trim().toLowerCase() ===
            String(feedback.email || "").trim().toLowerCase()
        ) {
          return {
            ...item,
            questions: questions,
            answers: answers,
            suggestions: suggestions,
            updatedAt: new Date().toISOString()
          };
        }

        return item;
      });

      localStorage.setItem(
        "parentFeedback",
        JSON.stringify(updatedList)
      );

      localStorage.setItem(editKey, "true");

      setAlreadyEdited(true);

      setPopup({
        show: true,
        success: true,
        message: "Your feedback has been updated successfully!"
      });

    } catch (error) {
      console.error("Feedback saving error:", error);

      setPopup({
        show: true,
        success: false,
        message: "Unable to save feedback. Please try again."
      });
    }
  };

  const handlePopupClose = () => {
    if (popup.success) {
      navigate("/");
    }

    setPopup({
      show: false,
      success: false,
      message: ""
    });
  };

  if (!feedback) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-sky-50 p-4">
        <div className="bg-white p-8 rounded-xl shadow text-center">
          <h2 className="text-xl font-bold text-gray-700">
            No Feedback Found
          </h2>

          <button
            onClick={() => navigate("/")}
            className="mt-4 bg-sky-600 text-white px-5 py-2 rounded-lg"
          >
            Go to Home
          </button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-sky-50 py-10 px-4">

      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-10">

        <div className="text-center mb-8">
          <h1 className="text-3xl font-bold text-sky-800">
            Edit Parent Feedback
          </h1>

          <p className="text-gray-500 mt-2">
            You can edit your feedback only once.
          </p>
        </div>

        {alreadyEdited ? (
          <div className="bg-yellow-50 border border-yellow-200 rounded-xl p-5 text-center">
            <p className="font-semibold text-yellow-800">
              You have already used your editing option.
            </p>

            <button
              onClick={() => navigate("/MyParentFeedback")}
              className="mt-4 bg-sky-600 text-white px-5 py-2 rounded-lg"
            >
              View My Feedback
            </button>
          </div>
        ) : (

          <form onSubmit={handleSubmit}>

            <div className="grid md:grid-cols-2 gap-4 mb-8">

              <div>
                <label className="block font-semibold mb-2">
                  Parent Name
                </label>

                <input
                  type="text"
                  value={feedback.parentName || ""}
                  readOnly
                  className="w-full border rounded-lg p-3 bg-gray-100"
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">
                  Email
                </label>

                <input
                  type="email"
                  value={feedback.email || ""}
                  readOnly
                  className="w-full border rounded-lg p-3 bg-gray-100"
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">
                  Student Roll Number
                </label>

                <input
                  type="text"
                  value={feedback.rollNumber || ""}
                  readOnly
                  className="w-full border rounded-lg p-3 bg-gray-100"
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">
                  Contact Number
                </label>

                <input
                  type="text"
                  value={feedback.contactNumber || ""}
                  readOnly
                  className="w-full border rounded-lg p-3 bg-gray-100"
                />
              </div>

              <div>
                <label className="block font-semibold mb-2">
                  Relationship
                </label>

                <input
                  type="text"
                  value={feedback.relationship || ""}
                  readOnly
                  className="w-full border rounded-lg p-3 bg-gray-100"
                />
              </div>

            </div>

            <h2 className="text-xl font-bold text-sky-700 mb-5">
              Feedback Questions
            </h2>

            <div className="space-y-6">

              {questions.map((question, index) => (
                <div
                  key={index}
                  className="border rounded-xl p-5"
                >
                  <p className="font-semibold text-gray-800 mb-4">
                    {index + 1}. {question}
                  </p>

                  <div className="space-y-3">

                    {options.map((option) => (
                      <label
                        key={option}
                        className="flex items-center gap-3 cursor-pointer"
                      >
                        <input
                          type="radio"
                          name={`question-${index}`}
                          value={option}
                          checked={answers[index] === option}
                          onChange={() =>
                            handleAnswerChange(index, option)
                          }
                          className="accent-sky-600"
                        />

                        <span>{option}</span>
                      </label>
                    ))}

                  </div>
                </div>
              ))}

            </div>

            <div className="mt-8">
              <label className="block font-semibold mb-2">
                Suggestions
              </label>

              <textarea
                value={suggestions}
                onChange={(e) => setSuggestions(e.target.value)}
                rows="4"
                placeholder="Enter your suggestions..."
                className="w-full border rounded-lg p-3 focus:outline-none focus:ring-2 focus:ring-sky-400"
              />
            </div>

            <div className="flex flex-col sm:flex-row gap-3 mt-8">

              <button
                type="submit"
                className="flex-1 bg-sky-600 hover:bg-sky-700 text-white py-3 rounded-lg flex items-center justify-center gap-2"
              >
                <Save size={18} />
                Save Changes
              </button>

              <button
                type="button"
                onClick={() => navigate("/")}
                className="flex-1 border border-sky-600 text-sky-700 py-3 rounded-lg flex items-center justify-center gap-2"
              >
                <ArrowLeft size={18} />
                Home
              </button>

            </div>

          </form>
        )}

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

            <h2 className="text-2xl font-bold text-gray-800 mb-3">
              {popup.success ? "Success!" : "Error!"}
            </h2>

            <p className="text-gray-600 mb-6">
              {popup.message}
            </p>

            <button
              onClick={handlePopupClose}
              className="w-full bg-sky-600 hover:bg-sky-700 text-white py-3 rounded-xl font-semibold"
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