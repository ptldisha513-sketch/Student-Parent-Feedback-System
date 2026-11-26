import React, { useState } from "react";
import { useNavigate } from "react-router-dom";
import { MessageSquare, Send } from "lucide-react";

function ParentsFeedback() {
  const navigate = useNavigate();

  const [language, setLanguage] = useState("English");
  const [parentName, setParentName] = useState("");
  const [email, setEmail] = useState("");
  const [rollNumber, setRollNumber] = useState("");
  const [relationship, setRelationship] = useState("");
  const [answers, setAnswers] = useState({});
  const [suggestions, setSuggestions] = useState("");

  const content = {
    English: {
      title: "Parents Feedback Form",
      subtitle: "Your valuable feedback helps us improve our college.",
      language: "Select Language",
      details: "Parent Details",
      name: "Parent Name",
      email: "Parent Email Address",
      roll: "Student Roll Number",
      relation: "Select Relationship",
      father: "Father",
      mother: "Mother",
      guardian: "Guardian",
      questionsTitle: "Feedback Questions",
      questions: [
        "How satisfied are you with the overall teaching quality?",
        "How effectively do teachers communicate with parents?",
        "How satisfied are you with updates about your child's academic progress?",
        "How approachable are teachers when you have questions?",
        "How would you rate the discipline and behavior of students?",
        "How satisfied are you with campus cleanliness and maintenance?",
        "How would you rate the safety and security of the college campus?",
        "How satisfied are you with library and computer lab facilities?",
        "How satisfied are you with sports and extracurricular activities?",
        "How would you rate your overall experience with the college?"
      ],
      options: ["Excellent", "Good", "Average", "Poor", "Very Poor"],
      suggestions: "Suggestions or Comments (Optional)",
      placeholder: "Write your suggestions here...",
      submit: "Submit Feedback",
      fillDetails: "Please fill all parent details.",
      answerAll: "Please answer all 10 questions.",
      success: "Parent Feedback submitted successfully!"
    },

    Gujarati: {
      title: "વાલી પ્રતિસાદ ફોર્મ",
      subtitle: "તમારો કિંમતી પ્રતિસાદ અમારી કોલેજને સુધારવામાં મદદ કરે છે.",
      language: "ભાષા પસંદ કરો",
      details: "વાલીની વિગતો",
      name: "વાલીનું નામ",
      email: "વાલીનું ઈમેલ સરનામું",
      roll: "વિદ્યાર્થીનો રોલ નંબર",
      relation: "સંબંધ પસંદ કરો",
      father: "પિતા",
      mother: "માતા",
      guardian: "વાલી",
      questionsTitle: "પ્રતિસાદ પ્રશ્નો",
      questions: [
        "કોલેજમાં શિક્ષણની ગુણવત્તાથી તમે કેટલા સંતુષ્ટ છો?",
        "શિક્ષકો વાલીઓ સાથે કેટલી અસરકારક રીતે વાતચીત કરે છે?",
        "તમારા બાળકની શૈક્ષણિક પ્રગતિ વિશે મળતી માહિતીથી તમે કેટલા સંતુષ્ટ છો?",
        "તમારા પ્રશ્નો માટે શિક્ષકો કેટલા સરળતાથી ઉપલબ્ધ થાય છે?",
        "વિદ્યાર્થીઓના શિસ્ત અને વર્તનને તમે કેવી રીતે મૂલવો છો?",
        "કોલેજની સ્વચ્છતા અને જાળવણીથી તમે કેટલા સંતુષ્ટ છો?",
        "કોલેજ કેમ્પસની સલામતી અને સુરક્ષાને તમે કેવી રીતે મૂલવો છો?",
        "લાઇબ્રેરી અને કમ્પ્યુટર લેબની સુવિધાઓથી તમે કેટલા સંતુષ્ટ છો?",
        "રમતગમત અને અભ્યાસેતર પ્રવૃત્તિઓથી તમે કેટલા સંતુષ્ટ છો?",
        "કોલેજ સાથેના તમારા એકંદર અનુભવને તમે કેવી રીતે મૂલવો છો?"
      ],
      options: ["ઉત્તમ", "સારું", "સરેરાશ", "નબળું", "ખૂબ નબળું"],
      suggestions: "સૂચનો અથવા ટિપ્પણીઓ (વૈકલ્પિક)",
      placeholder: "તમારા સૂચનો અહીં લખો...",
      submit: "પ્રતિસાદ સબમિટ કરો",
      fillDetails: "કૃપા કરીને વાલીની બધી વિગતો ભરો.",
      answerAll: "કૃપા કરીને બધા 10 પ્રશ્નોના જવાબ આપો.",
      success: "વાલીનો પ્રતિસાદ સફળતાપૂર્વક સબમિટ થયો!"
    },

    Hindi: {
      title: "अभिभावक प्रतिक्रिया फॉर्म",
      subtitle: "आपकी बहुमूल्य प्रतिक्रिया हमारे कॉलेज को बेहतर बनाने में मदद करती है।",
      language: "भाषा चुनें",
      details: "अभिभावक की जानकारी",
      name: "अभिभावक का नाम",
      email: "अभिभावक का ईमेल पता",
      roll: "विद्यार्थी का रोल नंबर",
      relation: "रिश्ता चुनें",
      father: "पिता",
      mother: "माता",
      guardian: "अभिभावक",
      questionsTitle: "प्रतिक्रिया प्रश्न",
      questions: [
        "कॉलेज में शिक्षण की गुणवत्ता से आप कितने संतुष्ट हैं?",
        "शिक्षक अभिभावकों से कितनी प्रभावी तरीके से बातचीत करते हैं?",
        "अपने बच्चे की शैक्षणिक प्रगति की जानकारी से आप कितने संतुष्ट हैं?",
        "आपके प्रश्नों के लिए शिक्षक कितनी आसानी से उपलब्ध होते हैं?",
        "विद्यार्थियों के अनुशासन और व्यवहार को आप कैसे आंकते हैं?",
        "कॉलेज परिसर की स्वच्छता और रखरखाव से आप कितने संतुष्ट हैं?",
        "कॉलेज परिसर की सुरक्षा को आप कैसे आंकते हैं?",
        "लाइब्रेरी और कंप्यूटर लैब की सुविधाओं से आप कितने संतुष्ट हैं?",
        "खेलकूद और अन्य गतिविधियों से आप कितने संतुष्ट हैं?",
        "कॉलेज के साथ अपने समग्र अनुभव को आप कैसे आंकते हैं?"
      ],
      options: ["उत्कृष्ट", "अच्छा", "औसत", "खराब", "बहुत खराब"],
      suggestions: "सुझाव या टिप्पणियाँ (वैकल्पिक)",
      placeholder: "अपने सुझाव यहाँ लिखें...",
      submit: "प्रतिक्रिया जमा करें",
      fillDetails: "कृपया अभिभावक की सभी जानकारी भरें।",
      answerAll: "कृपया सभी 10 प्रश्नों के उत्तर दें।",
      success: "अभिभावक की प्रतिक्रिया सफलतापूर्वक जमा हुई!"
    }
  };

  const t = content[language];

  const handleAnswer = (index, value) => {
    setAnswers((previous) => ({
      ...previous,
      [index]: value
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (
      !parentName.trim() ||
      !email.trim() ||
      !rollNumber.trim() ||
      !relationship
    ) {
      alert(t.fillDetails);
      return;
    }

    if (Object.keys(answers).length !== 10) {
      alert(t.answerAll);
      return;
    }

    const feedbackData = {
      parentName,
      email,
      rollNumber,
      relationship,
      language,
      questions: t.questions,
      answers: Object.fromEntries(
        Object.entries(answers).map(([key, value]) => [
          key,
          t.options[value]
        ])
      ),
      suggestions
    };

    localStorage.setItem(
      "parentFeedback",
      JSON.stringify(feedbackData)
    );

    localStorage.removeItem("parentFeedbackEdited");

    alert(t.success);
    navigate("/MyParentFeedback");
  };

  return (
    <div className="min-h-screen bg-sky-50 py-10 px-4">
      <div className="max-w-4xl mx-auto bg-white rounded-2xl shadow-lg p-6 md:p-10">

        <div className="text-right mb-5">
          <label className="font-semibold text-gray-700 mr-2">
            {t.language}:
          </label>

          <select
            value={language}
            onChange={(e) => {
              setLanguage(e.target.value);
              setAnswers({});
            }}
            className="border border-sky-300 rounded-lg p-2"
          >
            <option value="English">English</option>
            <option value="Gujarati">ગુજરાતી</option>
            <option value="Hindi">हिंदी</option>
          </select>
        </div>

        <div className="text-center mb-8">
          <MessageSquare className="mx-auto text-sky-600" size={40} />

          <h1 className="text-3xl font-bold text-sky-800 mt-3">
            {t.title}
          </h1>

          <p className="text-gray-500 mt-2">{t.subtitle}</p>
        </div>

        <form onSubmit={handleSubmit}>
          <h2 className="text-xl font-semibold text-sky-700 mb-4">
            {t.details}
          </h2>

          <div className="grid md:grid-cols-2 gap-4 mb-8">
            <input
              type="text"
              placeholder={t.name}
              value={parentName}
              onChange={(e) => setParentName(e.target.value)}
              className="border rounded-lg p-3 w-full"
            />

            <input
              type="email"
              placeholder={t.email}
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="border rounded-lg p-3 w-full"
            />

            <input
              type="text"
              placeholder={t.roll}
              value={rollNumber}
              onChange={(e) => setRollNumber(e.target.value)}
              className="border rounded-lg p-3 w-full"
            />

            <select
              value={relationship}
              onChange={(e) => setRelationship(e.target.value)}
              className="border rounded-lg p-3 w-full"
            >
              <option value="">{t.relation}</option>
              <option value="Father">{t.father}</option>
              <option value="Mother">{t.mother}</option>
              <option value="Guardian">{t.guardian}</option>
            </select>
          </div>

          <h2 className="text-xl font-semibold text-sky-700 mb-5">
            {t.questionsTitle}
          </h2>

          <div className="space-y-6">
            {t.questions.map((question, index) => (
              <div
                key={index}
                className="border rounded-xl p-5 bg-sky-50"
              >
                <h3 className="font-semibold text-gray-800 mb-4">
                  {index + 1}. {question}
                </h3>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {t.options.map((option, optionIndex) => (
                    <label
                      key={optionIndex}
                      className="flex items-center gap-2 bg-white border rounded-lg p-3 cursor-pointer hover:border-sky-500"
                    >
                      <input
                        type="radio"
                        name={`question-${index}`}
                        value={optionIndex}
                        checked={answers[index] === optionIndex}
                        onChange={() => handleAnswer(index, optionIndex)}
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
            <label className="font-semibold text-gray-800">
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
            <Send size={18} />
            {t.submit}
          </button>
        </form>
      </div>
    </div>
  );
}

export default ParentsFeedback;