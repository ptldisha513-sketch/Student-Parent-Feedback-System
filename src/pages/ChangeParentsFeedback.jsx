
import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { Save, ArrowLeft } from "lucide-react";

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
  const [answers, setAnswers] = useState({});
  const [suggestions, setSuggestions] = useState("");

  useEffect(() => {
    try {
      const savedData = localStorage.getItem("parentFeedback");

      if (savedData) {
        const data = JSON.parse(savedData);
        setFeedback(data);
        setAnswers(data.answers || {});
        setSuggestions(data.suggestions || "");
      }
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

    if (localStorage.getItem("parentFeedbackEdited") === "true") {
      alert("You have already used your editing option.");
      navigate("/");
      return;
    }

    if (!feedback) {
      alert("No feedback found!");
      return;
    }

    for (let i = 0; i < questions.length; i++) {
      if (!answers[i]) {
        alert(`Please answer Question ${i + 1}`);
        return;
      }
    }

    const updatedFeedback = {
      ...feedback,
      questions: questions,
      answers: answers,
      suggestions: suggestions
    };

    try {
      localStorage.setItem(
        "parentFeedback",
        JSON.stringify(updatedFeedback)
      );

      localStorage.setItem("parentFeedbackEdited", "true");

      alert("Feedback updated successfully!");

      navigate("/");
    } catch (error) {
      console.error("Feedback saving error:", error);
      alert("Unable to save feedback. Please try again.");
    }
  };

  if (!feedback) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-sky-50">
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
      </div>
    </div>
  );
}

export default ChangeParentFeedback;
