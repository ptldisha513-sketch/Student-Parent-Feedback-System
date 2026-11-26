import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { Save } from "lucide-react";

function ChangeParentFeedback() {
  const navigate = useNavigate();

  const feedback = JSON.parse(
    localStorage.getItem("parentFeedback") || "null"
  );

  const [answers, setAnswers] = useState(
    feedback?.answers || {}
  );

  const [suggestions, setSuggestions] = useState(
    feedback?.suggestions || ""
  );

  const language = feedback?.language || "English";

  const translations = {
    English: {
      title: "Change Parent Feedback",
      options: ["Excellent", "Good", "Average", "Poor", "Very Poor"],
      suggestions: "Suggestions or Comments",
      placeholder: "Write your suggestions...",
      save: "Save Changes",
      missing: "No feedback found.",
      edited: "You have already used your edit option.",
      success: "Feedback updated successfully!"
    },
    Gujarati: {
      title: "વાલી પ્રતિસાદમાં ફેરફાર કરો",
      options: ["ઉત્તમ", "સારું", "સરેરાશ", "નબળું", "ખૂબ નબળું"],
      suggestions: "સૂચનો અથવા ટિપ્પણીઓ",
      placeholder: "તમારા સૂચનો લખો...",
      save: "ફેરફારો સાચવો",
      missing: "કોઈ પ્રતિસાદ મળ્યો નથી.",
      edited: "તમે એડિટ કરવાની તકનો ઉપયોગ કરી લીધો છે.",
      success: "પ્રતિસાદ સફળતાપૂર્વક અપડેટ થયો!"
    },
    Hindi: {
      title: "अभिभावक प्रतिक्रिया बदलें",
      options: ["उत्कृष्ट", "अच्छा", "औसत", "खराब", "बहुत खराब"],
      suggestions: "सुझाव या टिप्पणियाँ",
      placeholder: "अपने सुझाव लिखें...",
      save: "बदलाव सेव करें",
      missing: "कोई प्रतिक्रिया नहीं मिली।",
      edited: "आप अपना एडिट विकल्प पहले ही इस्तेमाल कर चुके हैं।",
      success: "प्रतिक्रिया सफलतापूर्वक अपडेट हुई!"
    }
  };

  const t = translations[language] || translations.English;

  if (!feedback) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-sky-50">
        <p>{t.missing}</p>
      </div>
    );
  }

  const handleSave = (e) => {
    e.preventDefault();

    if (
      localStorage.getItem("parentFeedbackEdited") === "true"
    ) {
      alert(t.edited);
      navigate("/MyParentFeedback");
      return;
    }

    if (Object.keys(answers).length !== 10) {
      alert("Please answer all 10 questions.");
      return;
    }

    const updatedFeedback = {
      ...feedback,
      answers,
      suggestions
    };

    localStorage.setItem(
      "parentFeedback",
      JSON.stringify(updatedFeedback)
    );

    localStorage.setItem("parentFeedbackEdited", "true");

    alert(t.success);
    navigate("/MyParentFeedback");
  };

  return (
    <div className="min-h-screen bg-sky-50 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-10">

        <h1 className="text-3xl font-bold text-sky-800 text-center mb-8">
          {t.title}
        </h1>

        <form onSubmit={handleSave}>
          <div className="space-y-6">

            {feedback.questions.map((question, index) => (
              <div
                key={index}
                className="border rounded-xl p-5 bg-sky-50"
              >
                <h3 className="font-semibold mb-4">
                  {index + 1}. {question}
                </h3>

                <div className="grid sm:grid-cols-2 gap-3">
                  {t.options.map((option, optionIndex) => (
                    <label
                      key={optionIndex}
                      className="flex items-center gap-2 bg-white border rounded-lg p-3 cursor-pointer"
                    >
                      <input
                        type="radio"
                        name={`question-${index}`}
                        checked={answers[index] === optionIndex}
                        onChange={() =>
                          setAnswers({
                            ...answers,
                            [index]: optionIndex
                          })
                        }
                        className="accent-sky-600"
                      />

                      {option}
                    </label>
                  ))}
                </div>
              </div>
            ))}

          </div>

          <div className="mt-8">
            <label className="font-semibold">
              {t.suggestions}
            </label>

            <textarea
              value={suggestions}
              onChange={(e) => setSuggestions(e.target.value)}
              placeholder={t.placeholder}
              rows="4"
              className="w-full border rounded-lg p-3 mt-2"
            />
          </div>

          <button
            type="submit"
            className="w-full mt-7 bg-sky-600 hover:bg-sky-700 text-white font-semibold py-3 rounded-lg flex items-center justify-center gap-2"
          >
            <Save size={18} />
            {t.save}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ChangeParentFeedback;