
import React, { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import axios from "axios";
import {
  MessageSquare,
  Send,
  CheckCircle,
  XCircle,
  ArrowLeft,
  GraduationCap,
  Star,
  Lightbulb,
} from "lucide-react";

const API_URL = "https://spark-college-backend.onrender.com/api/student-feedback/parent/";

const emojiOptions = [
  { id: "A", labelIndex: 0, emoji: "🌟", score: 5 },
  { id: "B", labelIndex: 1, emoji: "😊", score: 4 },
  { id: "C", labelIndex: 2, emoji: "😐", score: 3 },
  { id: "D", labelIndex: 3, emoji: "🙁", score: 2 },
  { id: "E", labelIndex: 4, emoji: "😞", score: 1 },
];

const content = {
  English: {
    title: "Parents Feedback Form",
    subtitle: "Your valuable feedback helps us improve our college.",
    language: "Select Language",
    details: "Parent Details",
    name: "Parent Name",
    email: "Parent Email Address",
    contact: "Contact Number",
    roll: "Student Roll Number",
    semester: "Student Semester",
    selectSemester: "Select Semester",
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
      "How would you rate your overall experience with the college?",
    ],
    options: ["Excellent", "Good", "Average", "Poor", "Very Poor"],
    suggestions: "Suggestions or Comments (Optional)",
    placeholder: "Write your suggestions here...",
    submit: "Submit Feedback",
    fillDetails: "Please fill all parent details.",
    answerAll: "Please answer all 10 questions.",
    invalidLogin: "Please login first.",
    rollMismatch: "Student Roll Number does not match your login details.",
    emailMismatch: "Email Address does not match your login details.",
    invalidContact: "Please enter a valid 10-digit contact number.",
    duplicate: "Feedback has already been submitted.",
    success: "Parent Feedback submitted successfully!",
    serverError: "Unable to submit feedback. Please try again.",
  },

  Gujarati: {
    title: "વાલી પ્રતિસાદ ફોર્મ",
    subtitle: "તમારો કિંમતી પ્રતિસાદ અમારી કોલેજને સુધારવામાં મદદ કરે છે.",
    language: "ભાષા પસંદ કરો",
    details: "વાલીની વિગતો",
    name: "વાલીનું નામ",
    email: "વાલીનું ઈમેલ સરનામું",
    contact: "સંપર્ક નંબર",
    roll: "વિદ્યાર્થીનો રોલ નંબર",
    semester: "વિદ્યાર્થીનો સેમેસ્ટર",
    selectSemester: "સેમેસ્ટર પસંદ કરો",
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
      "કોલેજ સાથેના તમારા એકંદર અનુભવને તમે કેવી રીતે મૂલવો છો?",
    ],
    options: ["ઉત્તમ", "સારું", "સરેરાશ", "નબળું", "ખૂબ નબળું"],
    suggestions: "સૂચનો અથવા ટિપ્પણીઓ (વૈકલ્પિક)",
    placeholder: "તમારા સૂચનો અહીં લખો...",
    submit: "પ્રતિસાદ સબમિટ કરો",
    fillDetails: "કૃપા કરીને વાલીની બધી વિગતો ભરો.",
    answerAll: "કૃપા કરીને બધા 10 પ્રશ્નોના જવાબ આપો.",
    invalidLogin: "કૃપા કરીને પહેલા લોગિન કરો.",
    rollMismatch: "વિદ્યાર્થીનો રોલ નંબર લોગિન વિગતો સાથે મેળ ખાતો નથી.",
    emailMismatch: "ઈમેલ સરનામું લોગિન વિગતો સાથે મેળ ખાતું નથી.",
    invalidContact: "કૃપા કરીને 10 અંકનો સાચો સંપર્ક નંબર દાખલ કરો.",
    duplicate: "પ્રતિસાદ પહેલેથી સબમિટ થયો છે.",
    success: "વાલીનો પ્રતિસાદ સફળતાપૂર્વક સબમિટ થયો!",
    serverError: "પ્રતિસાદ સબમિટ થઈ શક્યો નથી. ફરી પ્રયાસ કરો.",
  },

  Hindi: {
    title: "अभिभावक प्रतिक्रिया फॉर्म",
    subtitle: "आपकी बहुमूल्य प्रतिक्रिया हमारे कॉलेज को बेहतर बनाने में मदद करती है।",
    language: "भाषा चुनें",
    details: "अभिभावक की जानकारी",
    name: "अभिभावक का नाम",
    email: "अभिभावक का ईमेल पता",
    contact: "संपर्क नंबर",
    roll: "विद्यार्थी का रोल नंबर",
    semester: "विद्यार्थी का सेमेस्टर",
    selectSemester: "सेमेस्टर चुनें",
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
      "कॉलेज के साथ अपने समग्र अनुभव को आप कैसे आंकते हैं?",
    ],
    options: ["उत्कृष्ट", "अच्छा", "औसत", "खराब", "बहुत खराब"],
    suggestions: "सुझाव या टिप्पणियाँ (वैकल्पिक)",
    placeholder: "अपने सुझाव यहाँ लिखें...",
    submit: "प्रतिक्रिया जमा करें",
    fillDetails: "कृपया अभिभावक की सभी जानकारी भरें।",
    answerAll: "कृपया सभी 10 प्रश्नों के उत्तर दें।",
    invalidLogin: "कृपया पहले लॉगिन करें।",
    rollMismatch: "रोल नंबर लॉगिन जानकारी से मेल नहीं खाता।",
    emailMismatch: "ईमेल लॉगिन जानकारी से मेल नहीं खाता।",
    invalidContact: "कृपया 10 अंकों का सही संपर्क नंबर दर्ज करें।",
    duplicate: "प्रतिक्रिया पहले ही जमा हो चुकी है।",
    success: "अभिभावक की प्रतिक्रिया सफलतापूर्वक जमा हुई!",
    serverError: "प्रतिक्रिया जमा नहीं हो सकी। कृपया फिर से प्रयास करें।",
  },
};

function ParentsFeedback() {
  const navigate = useNavigate();

  let loginData = null;

  try {
    loginData = JSON.parse(
      localStorage.getItem("parentLoginData") || "null"
    );
  } catch {
    loginData = null;
  }

  const [language, setLanguage] = useState("English");
  const [parentName, setParentName] = useState("");
  const [email, setEmail] = useState(loginData?.email || "");
  const [contactNumber, setContactNumber] = useState("");
  const [rollNumber, setRollNumber] = useState(loginData?.rollNumber || "");
  const [semester, setSemester] = useState("");
  const [relationship, setRelationship] = useState("");
  const [answers, setAnswers] = useState({});
  const [suggestions, setSuggestions] = useState("");
  const [popup, setPopup] = useState(null);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const t = content[language];

  const showPopup = (type, message, redirect = false) => {
    setPopup({ type, message, redirect });
  };

  const handleAnswer = (index, option) => {
    setAnswers((previous) => ({
      ...previous,
      [index]: option.id,
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (isSubmitting) return;

    if (!loginData) {
      showPopup("error", t.invalidLogin);
      return;
    }

    if (
      !parentName.trim() ||
      !email.trim() ||
      !contactNumber.trim() ||
      !rollNumber.trim() ||
      !semester ||
      !relationship
    ) {
      showPopup("error", t.fillDetails);
      return;
    }

    if (
      String(rollNumber).trim().toLowerCase() !==
      String(loginData.rollNumber || "").trim().toLowerCase()
    ) {
      showPopup("error", t.rollMismatch);
      return;
    }

    if (
      loginData.email &&
      email.trim().toLowerCase() !== loginData.email.trim().toLowerCase()
    ) {
      showPopup("error", t.emailMismatch);
      return;
    }

    if (!/^[0-9]{10}$/.test(contactNumber)) {
      showPopup("error", t.invalidContact);
      return;
    }

    if (Object.keys(answers).length !== 10) {
      showPopup("error", t.answerAll);
      return;
    }

    const questionSnapshot = t.questions.map((question, index) => {
      const selected = emojiOptions.find(
        (option) => option.id === answers[index]
      );

      return {
        questionId: `parent-q-${index + 1}`,
        question,
        selectedOptionId: selected?.id || null,
        selectedOption: selected ? t.options[selected.labelIndex] : "",
        emoji: selected?.emoji || "",
        score: selected?.score || 0,
        options: emojiOptions.map((option) => ({
          id: option.id,
          label: t.options[option.labelIndex],
          emoji: option.emoji,
          score: option.score,
        })),
      };
    });

    const answerScores = {};
    const savedAnswers = {};

    questionSnapshot.forEach((question, index) => {
      answerScores[index] = question.score;
      savedAnswers[index] = question.selectedOptionId;
    });

    const feedbackData = {
      parent_name: parentName.trim(),
      email: email.trim().toLowerCase(),
      contact_number: contactNumber,
      roll_number: rollNumber.trim(),
      semester: semester,
      relationship: relationship,
      language: language,
      questions: t.questions,
      question_snapshot: questionSnapshot,
      answers: savedAnswers,
      answer_scores: answerScores,
      suggestions: suggestions.trim(),
      submitted_at: new Date().toISOString(),
      form_version: 1,
    };

    try {
      setIsSubmitting(true);

      const response = await axios.post(API_URL, feedbackData, {
        headers: {
          "Content-Type": "application/json",
        },
      });

      console.log("Parent feedback saved:", response.data);

      showPopup("success", t.success, true);
    } catch (error) {
      console.error(
        "Parent feedback submission error:",
        error.response?.data || error.message
      );

      const status = error.response?.status;
      const serverData = error.response?.data;

      if (status === 400) {
        const errorText = JSON.stringify(serverData || {}).toLowerCase();

        if (
          errorText.includes("unique_parent_feedback_per_student") ||
          errorText.includes("already exists") ||
          errorText.includes("unique")
        ) {
          showPopup("error", t.duplicate);
        } else {
          const details =
            typeof serverData === "object"
              ? Object.entries(serverData)
                  .map(([key, value]) => `${key}: ${Array.isArray(value) ? value.join(", ") : value}`)
                  .join("\n")
              : "";

          showPopup("error", details || t.serverError);
        }
      } else {
        showPopup("error", t.serverError);
      }
    } finally {
      setIsSubmitting(false);
    }
  };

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
        <div className="bg-white rounded-2xl shadow-xl border border-slate-200 overflow-hidden">
          <div className="bg-[#102746] text-white px-6 py-8 md:px-10 text-center">
            <div className="w-16 h-16 rounded-2xl bg-[#d4af37] text-[#102746] mx-auto flex items-center justify-center">
              <MessageSquare size={32} />
            </div>

            <h2 className="text-2xl md:text-3xl font-bold mt-4">
              {t.title}
            </h2>
            <p className="text-slate-300 mt-2">{t.subtitle}</p>
            <p className="text-[#d4af37] text-xs tracking-widest mt-3">
              SPARK COLLEGE • PARENT VOICE MATTERS
            </p>
          </div>

          <div className="p-5 md:p-9">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3 mb-8">
              <div>
                <p className="font-semibold text-slate-700">
                  {t.language}
                </p>
                <p className="text-xs text-slate-500">
                  Choose your preferred language
                </p>
              </div>

              <select
                value={language}
                onChange={(e) => setLanguage(e.target.value)}
                className="border border-slate-300 rounded-xl px-4 py-3 bg-white focus:ring-2 focus:ring-[#d4af37] outline-none"
              >
                <option value="English">English</option>
                <option value="Gujarati">ગુજરાતી</option>
                <option value="Hindi">हिंदी</option>
              </select>
            </div>

            <form onSubmit={handleSubmit}>
              <section className="mb-9">
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-lg bg-[#102746] text-white flex items-center justify-center">
                    <GraduationCap size={20} />
                  </div>
                  <h3 className="text-xl font-bold text-[#102746]">
                    {t.details}
                  </h3>
                </div>

                <div className="grid md:grid-cols-2 gap-4">
                  <input
                    type="text"
                    placeholder={t.name}
                    value={parentName}
                    onChange={(e) => setParentName(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl p-3.5 outline-none focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20"
                    required
                  />

                  <input
                    type="email"
                    placeholder={t.email}
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl p-3.5 outline-none focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20"
                    required
                  />

                  <input
                    type="tel"
                    placeholder={t.contact}
                    value={contactNumber}
                    onChange={(e) =>
                      setContactNumber(
                        e.target.value.replace(/\D/g, "").slice(0, 10)
                      )
                    }
                    className="w-full border border-slate-300 rounded-xl p-3.5 outline-none focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20"
                    maxLength={10}
                    inputMode="numeric"
                    required
                  />

                  <input
                    type="text"
                    placeholder={t.roll}
                    value={rollNumber}
                    onChange={(e) => setRollNumber(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl p-3.5 outline-none focus:border-[#d4af37] focus:ring-2 focus:ring-[#d4af37]/20"
                    required
                  />

                  <select
                    value={semester}
                    onChange={(e) => setSemester(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl p-3.5 bg-white outline-none focus:border-[#d4af37]"
                    required
                  >
                    <option value="">{t.selectSemester}</option>
                    {Array.from({ length: 8 }, (_, index) => (
                      <option key={index + 1} value={`Semester ${index + 1}`}>
                        Semester {index + 1}
                      </option>
                    ))}
                  </select>

                  <select
                    value={relationship}
                    onChange={(e) => setRelationship(e.target.value)}
                    className="w-full border border-slate-300 rounded-xl p-3.5 bg-white outline-none focus:border-[#d4af37]"
                    required
                  >
                    <option value="">{t.relation}</option>
                    <option value="Father">{t.father}</option>
                    <option value="Mother">{t.mother}</option>
                    <option value="Guardian">{t.guardian}</option>
                  </select>
                </div>
              </section>

              <section>
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-9 h-9 rounded-lg bg-[#102746] text-white flex items-center justify-center">
                    <Star size={19} />
                  </div>
                  <h3 className="text-xl font-bold text-[#102746]">
                    {t.questionsTitle}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-3 mb-6 p-4 bg-amber-50 rounded-xl border border-amber-100">
                  {emojiOptions.map((option) => (
                    <div
                      key={option.id}
                      className="flex items-center gap-1.5 text-sm"
                    >
                      <span>{option.emoji}</span>
                      <span className="text-slate-700">
                        {t.options[option.labelIndex]}
                      </span>
                    </div>
                  ))}
                </div>

                <div className="space-y-5">
                  {t.questions.map((question, index) => (
                    <div
                      key={index}
                      className="rounded-xl border border-slate-200 p-5 hover:border-[#d4af37]/60 transition"
                    >
                      <h4 className="font-semibold text-slate-800 mb-4">
                        <span className="text-[#b18b19] mr-2">
                          {index + 1}.
                        </span>
                        {question}
                      </h4>

                      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-2">
                        {emojiOptions.map((option) => {
                          const selected = answers[index] === option.id;

                          return (
                            <label
                              key={option.id}
                              className={`flex items-center gap-3 p-3 rounded-xl border cursor-pointer transition ${
                                selected
                                  ? "border-[#c49b25] bg-amber-50 ring-1 ring-[#d4af37]"
                                  : "border-slate-200 hover:bg-slate-50"
                              }`}
                            >
                              <input
                                type="radio"
                                name={`question-${index}`}
                                value={option.id}
                                checked={selected}
                                onChange={() => handleAnswer(index, option)}
                                className="accent-[#b18b19]"
                              />
                              <span className="text-xl">
                                {option.emoji}
                              </span>
                              <span className="text-sm font-medium">
                                {t.options[option.labelIndex]}
                              </span>
                            </label>
                          );
                        })}
                      </div>
                    </div>
                  ))}
                </div>
              </section>

              <section className="mt-8">
                <label className="flex items-center gap-2 font-semibold text-[#102746]">
                  <Lightbulb size={19} className="text-[#b18b19]" />
                  {t.suggestions}
                </label>

                <textarea
                  value={suggestions}
                  onChange={(e) => setSuggestions(e.target.value)}
                  placeholder={t.placeholder}
                  rows={4}
                  className="w-full border border-slate-300 rounded-xl p-4 mt-3 outline-none focus:border-[#d4af37] resize-y"
                />
              </section>

              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full mt-8 bg-[#102746] hover:bg-[#0b192e] disabled:opacity-60 disabled:cursor-not-allowed text-white font-bold py-4 rounded-xl flex items-center justify-center gap-2 transition shadow-lg"
              >
                <Send size={18} />
                {isSubmitting ? "Submitting..." : t.submit}
              </button>
            </form>
          </div>
        </div>

        <p className="text-center text-xs text-slate-500 mt-5">
          SPARK College • LEARN • GROW • EXCEL
        </p>
      </main>

      {popup && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
          <div className="bg-white w-full max-w-sm rounded-2xl shadow-2xl p-8 text-center">
            {popup.type === "success" ? (
              <CheckCircle size={70} className="mx-auto text-green-500 mb-5" />
            ) : (
              <XCircle size={70} className="mx-auto text-red-500 mb-5" />
            )}

            <h2
              className={`text-2xl font-bold mb-3 ${
                popup.type === "success"
                  ? "text-green-600"
                  : "text-red-600"
              }`}
            >
              {popup.type === "success" ? "Success!" : "Error!"}
            </h2>

            <p className="text-slate-600 whitespace-pre-line">
              {popup.message}
            </p>

            <button
              onClick={() => {
                const shouldRedirect = popup.redirect;
                setPopup(null);

                if (shouldRedirect) {
                  navigate("/Viewparentsfeedback");
                }
              }}
              className="mt-6 bg-[#102746] hover:bg-[#0b192e] text-white px-9 py-3 rounded-xl font-semibold"
            >
              OK
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default ParentsFeedback;
