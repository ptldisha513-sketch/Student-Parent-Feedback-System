import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  GraduationCap,
  ArrowLeft,
  Save,
} from "lucide-react";

const questions = [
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

const options = [
  ["Excellent", "Good", "Average", "Poor", "Very Poor"],
  ["Excellent", "Good", "Average", "Poor", "Very Poor"],
  ["Excellent", "Good", "Average", "Poor", "Very Poor"],
  ["Very Clean", "Clean", "Average", "Needs Improvement", "Poor"],
  ["Very Satisfied", "Satisfied", "Neutral", "Dissatisfied", "Very Dissatisfied"],
  ["Excellent", "Good", "Average", "Poor", "Very Poor"],
  ["Very Satisfied", "Satisfied", "Neutral", "Dissatisfied", "Very Dissatisfied"],
  ["Excellent", "Good", "Average", "Poor", "Very Poor"],
  ["Very Satisfied", "Satisfied", "Neutral", "Dissatisfied", "Very Dissatisfied"],
  ["Excellent", "Good", "Average", "Poor", "Very Poor"],
];

function EditFeedback() {
  const navigate = useNavigate();

  const [answers, setAnswers] = useState([
    "Excellent",
    "Good",
    "Excellent",
    "Clean",
    "Satisfied",
    "Good",
    "Very Satisfied",
    "Good",
    "Neutral",
    "Excellent",
  ]);

  const [suggestions, setSuggestions] = useState("");

  const handleChange = (index, value) => {
    const updatedAnswers = [...answers];
    updatedAnswers[index] = value;
    setAnswers(updatedAnswers);
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    const updatedFeedback = {
      answers,
      suggestions,
    };

    console.log("Updated Feedback:", updatedFeedback);

    alert("Feedback updated successfully!");

    navigate("/MyFeedback");
  };

  return (
    <div className="min-h-screen bg-slate-50 py-10 px-4">
      <div className="max-w-4xl mx-auto">

        <Link
          to="/MyFeedback"
          className="inline-flex items-center gap-2 text-blue-600 font-semibold mb-6"
        >
          <ArrowLeft size={18} />
          Back to My Feedback
        </Link>

        <div className="bg-white rounded-2xl shadow-lg overflow-hidden">

          <div className="bg-gradient-to-r from-blue-700 to-sky-500 text-white text-center p-8">
            <GraduationCap size={45} className="mx-auto mb-3" />

            <h1 className="text-3xl font-bold">
              Edit My Feedback
            </h1>

            <p className="mt-2 text-blue-50">
              Update your feedback answers.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="p-6 md:p-10">

            <div className="space-y-7">
              {questions.map((question, index) => (
                <div
                  key={index}
                  className="border border-slate-200 rounded-xl p-5"
                >
                  <h3 className="font-semibold text-slate-800 mb-4">
                    {index + 1}. {question}
                  </h3>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    {options[index].map((option, optionIndex) => (
                      <label
                        key={option}
                        className={`flex items-center gap-3 p-3 rounded-lg border cursor-pointer ${
                          answers[index] === option
                            ? "border-blue-600 bg-blue-50 text-blue-700"
                            : "border-slate-200 hover:bg-slate-50"
                        }`}
                      >
                        <input
                          type="radio"
                          name={`question-${index}`}
                          value={option}
                          checked={answers[index] === option}
                          onChange={() => handleChange(index, option)}
                          className="accent-blue-600"
                        />

                        <span className="font-bold">
                          {String.fromCharCode(65 + optionIndex)}.
                        </span>

                        <span>{option}</span>
                      </label>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-8">
              <label className="block font-semibold mb-3">
                Suggestions / Comments (Optional)
              </label>

              <textarea
                value={suggestions}
                onChange={(e) => setSuggestions(e.target.value)}
                rows="4"
                placeholder="Write your suggestions here..."
                className="w-full border border-slate-300 rounded-lg p-3"
              />
            </div>

            <button
              type="submit"
              className="mt-8 w-full bg-blue-600 hover:bg-blue-700 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2"
            >
              <Save size={18} />
              Save Changes
            </button>

          </form>
        </div>

      </div>
    </div>
  );
}

export default EditFeedback;