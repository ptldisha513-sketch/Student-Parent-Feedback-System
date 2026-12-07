import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";
import {
  Users, GraduationCap, MessageSquare, Search, Trash2,
  LogOut, Home, Star, Eye, X, UserPlus, BookOpen,
  ShieldCheck, ClipboardList, Plus, Pencil, Save,
  ChevronUp, ChevronDown, ToggleLeft, ToggleRight, Building2
} from "lucide-react";

const API_BASE = "https://spark-college-backend.onrender.com/api";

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

const defaultOptions = [
  { id: "A", label: "Excellent", emoji: "🌟" },
  { id: "B", label: "Good", emoji: "😊" },
  { id: "C", label: "Average", emoji: "😐" },
  { id: "D", label: "Poor", emoji: "🙁" },
  { id: "E", label: "Very Poor", emoji: "😞" },
];

const createDefaultForm = () =>
  defaultQuestions.map((question, index) => ({
    id: `question-${index + 1}`,
    question,
    enabled: true,
    options: defaultOptions.map(option => ({ ...option })),
  }));

const readData = key => {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : data ? [data] : [];
  } catch {
    return [];
  }
};

const readForm = key => {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "null");
    return Array.isArray(data) ? data : null;
  } catch {
    return null;
  }
};

const normalizeStudentFeedback = record => ({
  ...record,
  id: record.id ?? record.feedback_id,
  feedbackId: record.feedback_id ?? record.feedbackId,
  name: record.name || "",
  rollNumber: record.roll_number ?? record.rollNumber ?? "",
  email: record.email || "",
  department: record.department || "",
  semester: record.semester ?? "",
  answerScores: record.answer_scores ?? record.answerScores ?? {},
  questionSnapshot: record.question_snapshot ?? record.questionSnapshot ?? [],
  submittedAt: record.submitted_at ?? record.submittedAt ?? "",
  formVersion: record.form_version ?? record.formVersion ?? 1,
  suggestions: record.suggestions || "",
});

const normalizeParentFeedback = record => ({
  ...record,
  id: record.id ?? record.feedback_id,
  feedbackId: record.feedback_id ?? record.feedbackId,
  parentName: record.parent_name ?? record.parentName ?? "",
  name: record.parent_name ?? record.parentName ?? record.name ?? "",
  rollNumber: record.roll_number ?? record.rollNumber ?? "",
  email: record.email || "",
  contactNumber: record.contact_number ?? record.contactNumber ?? "",
  department: record.department || "",
  semester: record.semester ?? "",
  answerScores: record.answer_scores ?? record.answerScores ?? {},
  questionSnapshot: record.question_snapshot ?? record.questionSnapshot ?? [],
  submittedAt: record.submitted_at ?? record.submittedAt ?? "",
  formVersion: record.form_version ?? record.formVersion ?? 1,
  suggestions: record.suggestions || "",
});

const getApiRecords = response => {
  const data = response?.data;
  if (Array.isArray(data)) return data;
  if (Array.isArray(data?.results)) return data.results;
  return [];
};

const getCookie = name => {
  const cookies = document.cookie.split(";");
  for (const cookie of cookies) {
    const trimmed = cookie.trim();
    if (trimmed.startsWith(`${name}=`)) {
      return decodeURIComponent(trimmed.substring(name.length + 1));
    }
  }
  return "";
};

const getRating = answer => {
  const value = String(answer || "").toLowerCase().trim();

  if (value === "a") return 5;
  if (value === "b") return 4;
  if (value === "c") return 3;
  if (value === "d") return 2;
  if (value === "e") return 1;

  if (value.includes("very poor")) return 1;
  if (value.includes("poor")) return 2;
  if (value.includes("average")) return 3;
  if (value.includes("very good")) return 4;
  if (value.includes("excellent")) return 5;
  if (value.includes("good")) return 4;

  const letter = value.match(/^([a-e])\./i);
  if (letter) {
    return 6 - (letter[1].toUpperCase().charCodeAt(0) - 64);
  }
  return null;
};

const getRecordRatings = record => {
  const scores = record.answerScores || record.answer_scores;

  if (scores) {
    const values = Array.isArray(scores) ? scores : Object.values(scores);
    const validScores = values
      .map(Number)
      .filter(value => Number.isFinite(value) && value >= 1 && value <= 5);

    if (validScores.length > 0) return validScores;
  }

  return Object.values(record.answers || {})
    .map(getRating)
    .filter(value => value !== null);
};

const getAnswerLabel = (question, answer, record) => {
  const snapshot = record.questionSnapshot || record.question_snapshot;

  if (Array.isArray(snapshot)) {
    const questionIndex = Number(question);
    const indexedQuestion =
      Number.isInteger(questionIndex) && questionIndex >= 0
        ? snapshot[questionIndex]
        : null;

    const questionData = snapshot.find(item => {
      if (typeof item === "string") return item === question;
      return item?.question === question || item?.text === question;
    }) || indexedQuestion;

    const options = questionData?.options;

    if (Array.isArray(options)) {
      const option = options.find(item => {
        const optionId = String(
          item?.id || item?.value || item?.letter || ""
        ).toUpperCase();
        return optionId === String(answer).toUpperCase();
      });

      if (option) {
        return `${option.emoji || ""} ${option.label || option.text || answer}`.trim();
      }
    }
  }

  const score = (record.answerScores || record.answer_scores)?.[question];
  if (score !== undefined && score !== null) {
    return `${String(answer)} (Rating: ${score}/5)`;
  }
  return String(answer ?? "N/A");
};


// FEEDBACK FORM BUILDER

function FormBuilder() {
  const [formType, setFormType] = useState("student");
  const [studentQuestions, setStudentQuestions] = useState(createDefaultForm);
  const [parentQuestions, setParentQuestions] = useState(createDefaultForm);
  const [editingId, setEditingId] = useState(null);
  const [questionText, setQuestionText] = useState("");
  const [options, setOptions] = useState(
    defaultOptions.map(option => ({ ...option }))
  );
  const [message, setMessage] = useState("");
  const [versions, setVersions] = useState([]);
  const [currentVersion, setCurrentVersion] = useState(null);
  const [isActive, setIsActive] = useState(true);
  const [loadingVersions, setLoadingVersions] = useState(false);
  const [saving, setSaving] = useState(false);

  const questions = formType === "student" ? studentQuestions : parentQuestions;
  const setQuestions =
    formType === "student" ? setStudentQuestions : setParentQuestions;

  const versionsUrl =
    `${API_BASE}/student-feedback/forms/${formType}/versions/`;

  const resetEditor = () => {
    setEditingId(null);
    setQuestionText("");
    setOptions(defaultOptions.map(option => ({ ...option })));
  };

  const loadFormVersions = async (type = formType) => {
    setLoadingVersions(true);
    setMessage("");

    try {
      const response = await axios.get(
        `${API_BASE}/student-feedback/forms/${type}/versions/`,
        { withCredentials: true }
      );

      const data = response.data || {};
      const receivedVersions = Array.isArray(data.versions)
        ? data.versions
        : [];

      setVersions(receivedVersions);
      setCurrentVersion(data.current_version ?? null);
      setIsActive(data.is_active !== false);

      if (receivedVersions.length > 0) {
        const latest = receivedVersions[0];
        const latestQuestions = Array.isArray(latest.questions)
          ? latest.questions
          : [];

        const normalized = latestQuestions.map((item, index) => ({
          id: item.id || `question-${index + 1}`,
          question: item.question || item.text || "",
          enabled: item.enabled !== false,
          options: Array.isArray(item.options) && item.options.length
            ? item.options.map(option => ({ ...option }))
            : defaultOptions.map(option => ({ ...option })),
        }));

        if (type === "student") {
          setStudentQuestions(normalized);
        } else {
          setParentQuestions(normalized);
        }
      } else {
        const key = type === "student"
          ? "studentFeedbackFormConfig"
          : "parentFeedbackFormConfig";
        const localDraft = readForm(key);

        if (localDraft) {
          if (type === "student") setStudentQuestions(localDraft);
          else setParentQuestions(localDraft);
        } else {
          const defaults = createDefaultForm();
          if (type === "student") setStudentQuestions(defaults);
          else setParentQuestions(defaults);
        }
      }
    } catch (error) {
      console.error("Form version loading error:", error);
      setMessage(
        error.response?.status === 403
          ? "Permission denied. Please login again as Django Super Admin."
          : "Could not load form versions. Check backend and login session."
      );
    } finally {
      setLoadingVersions(false);
    }
  };

  useEffect(() => {
    resetEditor();
    loadFormVersions(formType);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [formType]);

  const saveForm = async () => {
    if (saving) return;

    if (questions.length === 0) {
      setMessage("Please add at least one question before publishing.");
      return;
    }

    const invalidQuestion = questions.find(
      item => !item.question?.trim()
    );

    if (invalidQuestion) {
      setMessage("Every question must have question text.");
      return;
    }

    const invalidOptions = questions.find(
      item =>
        !Array.isArray(item.options) ||
        item.options.length === 0 ||
        item.options.some(option => !option.label?.trim())
    );

    if (invalidOptions) {
      setMessage("Every question must have valid answer options.");
      return;
    }

    setSaving(true);
    setMessage("");

    try {
      await axios.get(`${API_BASE}/accounts/csrf/`, {
        withCredentials: true,
      });

      const csrfToken = getCookie("csrftoken");
      if (!csrfToken) {
        throw new Error("CSRF token missing. Please login again.");
      }

      const payload = {
        questions: questions.map((item, index) => ({
          id: item.id || `question-${index + 1}`,
          question: item.question.trim(),
          enabled: item.enabled !== false,
          options: item.options.map(option => ({
            id: option.id,
            label: option.label.trim(),
            emoji: option.emoji || "",
          })),
        })),
      };

      await axios.post(versionsUrl, payload, {
        withCredentials: true,
        headers: { "X-CSRFToken": csrfToken },
      });

      const key = formType === "student"
        ? "studentFeedbackFormConfig"
        : "parentFeedbackFormConfig";

      localStorage.setItem(key, JSON.stringify(questions));

      await loadFormVersions(formType);
      setMessage(
        `${formType === "student" ? "Student" : "Parent"} form published successfully. A new version has been created.`
      );
      resetEditor();
    } catch (error) {
      console.error("Form publishing error:", error);
      setMessage(
        error.response?.data?.detail ||
        error.response?.data?.error ||
        error.response?.data?.message ||
        error.message ||
        "Form could not be published."
      );
    } finally {
      setSaving(false);
    }
  };

  const changeFormStatus = async () => {
    try {
      await axios.get(`${API_BASE}/accounts/csrf/`, {
        withCredentials: true,
      });

      const csrfToken = getCookie("csrftoken");
      if (!csrfToken) {
        throw new Error("CSRF token missing. Please login again.");
      }

      const nextStatus = !isActive;

      await axios.patch(
        `${API_BASE}/student-feedback/forms/${formType}/status/`,
        { is_active: nextStatus },
        {
          withCredentials: true,
          headers: { "X-CSRFToken": csrfToken },
        }
      );

      setIsActive(nextStatus);
      setMessage(
        nextStatus
          ? "Feedback form has been activated."
          : "Feedback form has been deactivated."
      );
    } catch (error) {
      console.error("Form status update error:", error);
      setMessage(
        error.response?.data?.detail ||
        error.response?.data?.error ||
        error.message ||
        "Could not update form status."
      );
    }
  };

  const restoreVersion = version => {
    if (!Array.isArray(version.questions)) return;

    const restored = version.questions.map((item, index) => ({
      id: item.id || `question-${index + 1}`,
      question: item.question || item.text || "",
      enabled: item.enabled !== false,
      options: Array.isArray(item.options) && item.options.length
        ? item.options.map(option => ({ ...option }))
        : defaultOptions.map(option => ({ ...option })),
    }));

    setQuestions(restored);
    resetEditor();
    setMessage(
      `Version ${version.version} loaded into the editor. Click Publish New Version to save it as a new version.`
    );
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const addOrUpdateQuestion = event => {
    event.preventDefault();
    setMessage("");

    if (!questionText.trim()) {
      setMessage("Please enter a question.");
      return;
    }

    if (options.some(option => !option.label.trim())) {
      setMessage("Please fill all option labels.");
      return;
    }

    if (editingId) {
      setQuestions(previous =>
        previous.map(item =>
          item.id === editingId
            ? {
                ...item,
                question: questionText.trim(),
                options: options.map(option => ({ ...option })),
              }
            : item
        )
      );
      setMessage("Question updated. Publish New Version to save changes.");
    } else {
      setQuestions(previous => [
        ...previous,
        {
          id: `question-${Date.now()}`,
          question: questionText.trim(),
          enabled: true,
          options: options.map(option => ({ ...option })),
        },
      ]);
      setMessage("Question added. Publish New Version to save changes.");
    }

    resetEditor();
  };

  const editQuestion = item => {
    setEditingId(item.id);
    setQuestionText(item.question);
    setOptions(
      Array.isArray(item.options) && item.options.length
        ? item.options.map(option => ({ ...option }))
        : defaultOptions.map(option => ({ ...option }))
    );
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const deleteQuestion = id => {
    if (!window.confirm("Remove this question from the next version?")) return;
    setQuestions(previous => previous.filter(item => item.id !== id));
    if (editingId === id) resetEditor();
    setMessage("Question removed from editor. Publish New Version to save.");
  };

  const toggleQuestion = id => {
    setQuestions(previous =>
      previous.map(item =>
        item.id === id ? { ...item, enabled: !item.enabled } : item
      )
    );
    setMessage("Question status changed. Publish New Version to save.");
  };

  const moveQuestion = (index, direction) => {
    const newIndex = index + direction;
    if (newIndex < 0 || newIndex >= questions.length) return;

    const updated = [...questions];
    [updated[index], updated[newIndex]] = [
      updated[newIndex],
      updated[index],
    ];
    setQuestions(updated);
    setMessage("Question order changed. Publish New Version to save.");
  };

  const updateOption = (index, field, value) => {
    setOptions(previous =>
      previous.map((option, i) =>
        i === index ? { ...option, [field]: value } : option
      )
    );
  };

  return (
    <div>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-slate-800">
          Manage Feedback Forms
        </h2>
        <p className="text-slate-500 mt-1">
          Create, edit, enable, disable and publish versioned feedback forms.
        </p>
      </div>

      <div className="bg-white rounded-xl border border-slate-200 p-4 mb-6">
        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Select Feedback Form
        </label>
        <select
          value={formType}
          onChange={event => setFormType(event.target.value)}
          className="w-full md:w-80 border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
        >
          <option value="student">Student Feedback Form</option>
          <option value="parent">Parents Feedback Form</option>
        </select>

        <div className="flex flex-wrap items-center gap-3 mt-4">
          <span className={`text-sm font-semibold px-3 py-2 rounded-lg ${
            isActive
              ? "bg-green-50 text-green-700"
              : "bg-red-50 text-red-700"
          }`}>
            {isActive ? "Form Active" : "Form Inactive"}
          </span>
          <button
            type="button"
            onClick={changeFormStatus}
            className={`px-4 py-2 rounded-lg font-semibold text-sm ${
              isActive
                ? "bg-red-50 text-red-700 hover:bg-red-100"
                : "bg-green-50 text-green-700 hover:bg-green-100"
            }`}
          >
            {isActive ? "Deactivate Form" : "Activate Form"}
          </button>
          <button
            type="button"
            onClick={() => loadFormVersions(formType)}
            className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 font-semibold text-sm"
          >
            Refresh Versions
          </button>
        </div>
      </div>

      <form
        onSubmit={addOrUpdateQuestion}
        className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 md:p-7 mb-6"
      >
        <h3 className="text-lg font-bold text-slate-800 mb-5 flex items-center gap-2">
          <Plus size={21} />
          {editingId ? "Edit Question" : "Add New Question"}
        </h3>

        <label className="block text-sm font-semibold text-slate-700 mb-2">
          Question
        </label>
        <textarea
          value={questionText}
          onChange={event => setQuestionText(event.target.value)}
          rows={2}
          placeholder="Enter feedback question..."
          className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500 mb-5"
        />

        <h4 className="font-semibold text-slate-700 mb-3">
          Answer Options (A–E)
        </h4>
        <div className="space-y-3">
          {options.map((option, index) => (
            <div
              key={option.id}
              className="grid grid-cols-[42px_1fr_75px] gap-3 items-center"
            >
              <span className="bg-blue-50 text-blue-700 font-bold rounded-lg p-3 text-center">
                {option.id}
              </span>
              <input
                value={option.label}
                onChange={event =>
                  updateOption(index, "label", event.target.value)
                }
                placeholder="Option label"
                className="min-w-0 border border-slate-300 rounded-lg px-3 py-3 outline-none focus:ring-2 focus:ring-blue-500"
              />
              <input
                value={option.emoji || ""}
                onChange={event =>
                  updateOption(index, "emoji", event.target.value)
                }
                aria-label={`${option.id} option emoji`}
                className="w-full border border-slate-300 rounded-lg px-2 py-3 text-center"
              />
            </div>
          ))}
        </div>

        <div className="flex flex-wrap gap-3 mt-6">
          <button
            type="submit"
            className="flex items-center gap-2 bg-blue-600 hover:bg-blue-700 text-white px-5 py-3 rounded-lg font-semibold"
          >
            <Save size={18} />
            {editingId ? "Update Question" : "Add Question"}
          </button>

          {editingId && (
            <button
              type="button"
              onClick={resetEditor}
              className="bg-slate-200 hover:bg-slate-300 text-slate-700 px-5 py-3 rounded-lg font-semibold"
            >
              Cancel Edit
            </button>
          )}
        </div>
      </form>

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        <div className="p-5 border-b flex flex-wrap justify-between items-center gap-3">
          <div>
            <h3 className="font-bold text-slate-800">
              {formType === "student" ? "Student" : "Parents"} Questions
            </h3>
            <p className="text-sm text-slate-500 mt-1">
              {questions.filter(item => item.enabled).length} active of{" "}
              {questions.length} questions
            </p>
          </div>
          <button
            type="button"
            onClick={saveForm}
            disabled={saving}
            className="bg-blue-600 hover:bg-blue-700 disabled:opacity-60 text-white px-5 py-3 rounded-lg font-semibold flex items-center gap-2"
          >
            <Save size={18} />
            {saving ? "Publishing..." : "Publish New Version"}
          </button>
        </div>

        {loadingVersions && (
          <p className="p-4 bg-blue-50 text-blue-700 text-sm">
            Loading form versions from server...
          </p>
        )}

        {questions.length === 0 ? (
          <p className="p-8 text-center text-slate-500">
            No questions added yet.
          </p>
        ) : (
          <div className="p-4 space-y-3">
            {questions.map((item, index) => (
              <div
                key={item.id}
                className={`border rounded-xl p-4 ${
                  item.enabled
                    ? "border-slate-200"
                    : "border-red-200 bg-red-50/50"
                }`}
              >
                <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4">
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center gap-2 mb-2">
                      <span className="text-sm font-bold text-blue-700">
                        Question {index + 1}
                      </span>
                      <span className={`text-xs px-2 py-1 rounded-full ${
                        item.enabled
                          ? "bg-green-50 text-green-700"
                          : "bg-red-100 text-red-700"
                      }`}>
                        {item.enabled ? "Active" : "Disabled"}
                      </span>
                    </div>
                    <p className="font-semibold text-slate-800">
                      {item.question}
                    </p>
                    <div className="flex flex-wrap gap-2 mt-3">
                      {(item.options || []).map(option => (
                        <span
                          key={option.id}
                          className="text-xs bg-slate-100 text-slate-700 px-3 py-2 rounded-lg"
                        >
                          {option.id}. {option.label} {option.emoji}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    <button
                      type="button"
                      onClick={() => moveQuestion(index, -1)}
                      disabled={index === 0}
                      title="Move up"
                      className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-30"
                    >
                      <ChevronUp size={19} />
                    </button>
                    <button
                      type="button"
                      onClick={() => moveQuestion(index, 1)}
                      disabled={index === questions.length - 1}
                      title="Move down"
                      className="p-2 rounded-lg bg-slate-100 hover:bg-slate-200 disabled:opacity-30"
                    >
                      <ChevronDown size={19} />
                    </button>
                    <button
                      type="button"
                      onClick={() => toggleQuestion(item.id)}
                      title={item.enabled ? "Disable question" : "Enable question"}
                      className="p-2 rounded-lg bg-amber-50 text-amber-700 hover:bg-amber-100"
                    >
                      {item.enabled
                        ? <ToggleRight size={19} />
                        : <ToggleLeft size={19} />}
                    </button>
                    <button
                      type="button"
                      onClick={() => editQuestion(item)}
                      title="Edit question"
                      className="p-2 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100"
                    >
                      <Pencil size={18} />
                    </button>
                    <button
                      type="button"
                      onClick={() => deleteQuestion(item.id)}
                      title="Remove question"
                      className="p-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
                    >
                      <Trash2 size={18} />
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {message && (
        <p className="mt-4 bg-blue-50 text-blue-700 border border-blue-100 rounded-lg p-4 text-sm font-medium">
          {message}
        </p>
      )}

      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm mt-6 overflow-hidden">
        <div className="p-5 border-b">
          <h3 className="font-bold text-slate-800">Version History</h3>
          <p className="text-sm text-slate-500 mt-1">
            Previously published forms remain available as older versions.
          </p>
          {currentVersion !== null && (
            <p className="text-sm font-semibold text-blue-700 mt-2">
              Current Version: {currentVersion}
            </p>
          )}
        </div>

        {versions.length === 0 ? (
          <p className="p-6 text-center text-slate-500">
            No published versions yet. Publish the first version above.
          </p>
        ) : (
          <div className="divide-y">
            {versions.map((version, index) => (
              <div
                key={version.id || version.version || index}
                className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3"
              >
                <div>
                  <p className="font-semibold text-slate-800">
                    Version {version.version}
                    {Number(version.version) === Number(currentVersion) && (
                      <span className="ml-2 text-xs bg-green-50 text-green-700 px-2 py-1 rounded-full">
                        Current
                      </span>
                    )}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {version.created_at
                      ? new Date(version.created_at).toLocaleString()
                      : "Date not available"}
                    {version.created_by
                      ? ` • Created by ${version.created_by}`
                      : ""}
                  </p>
                  <p className="text-xs text-slate-500 mt-1">
                    {Array.isArray(version.questions)
                      ? version.questions.length
                      : 0} questions
                  </p>
                </div>
                <button
                  type="button"
                  onClick={() => restoreVersion(version)}
                  className="px-4 py-2 rounded-lg bg-slate-100 hover:bg-slate-200 text-slate-700 text-sm font-semibold"
                >
                  Load into Editor
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <p className="text-xs text-slate-500 mt-4">
        Publishing creates a new version on the Django backend. Loading an older
        version only copies it into the editor; it does not overwrite history.
        Existing feedback records are not edited by this form builder.
      </p>
    </div>
  );
}


// COLLEGE MANAGEMENT - DJANGO + MYSQL CONNECTED

const defaultCollegeProfile = {
  collegeName: "SPARK COLLEGE",
  address: "",
  pincode: "",
  email: "",
  contactNumber: "",
  website: "",
  logoUrl: "/spark-logo.jpeg",
  campusPhoto: "/spark-campus.png",
  tagline: "LEARN • GROW • EXCEL",
  facilities: [
    { id: "library", name: "Library", image: "/library.png", description: "A quiet space for reading, research and learning." },
    { id: "computer-lab", name: "Computer Lab", image: "/computer-lab.png", description: "Computer systems for practical learning." },
    { id: "classrooms", name: "Smart Classrooms", image: "/classrooms.png", description: "Comfortable classrooms for interactive lessons." },
    { id: "science-lab", name: "Science Lab", image: "/science-lab.png", description: "A space for practical and experimental learning." },
    { id: "sports", name: "Sports Facilities", image: "/sports.png", description: "Opportunities for sports and physical activities." },
    { id: "cafeteria", name: "Cafeteria", image: "/cafeteria.png", description: "A welcoming place for students to relax." },
    { id: "auditorium", name: "Auditorium", image: "/auditorium.png", description: "A venue for events and college activities." },
    { id: "student-support", name: "Student Support", image: "/student-support.png", description: "Guidance and support for students." },
  ],
};

const normalizeCollegeProfile = data => ({
  ...defaultCollegeProfile,
  ...data,
  collegeName: data?.collegeName || defaultCollegeProfile.collegeName,
  address: data?.address || "",
  pincode: data?.pincode || "",
  email: data?.email || "",
  contactNumber: data?.contactNumber || "",
  website: data?.website || "",
  logoUrl: data?.logoUrl || defaultCollegeProfile.logoUrl,
  campusPhoto: data?.campusPhoto || defaultCollegeProfile.campusPhoto,
  tagline: data?.tagline || defaultCollegeProfile.tagline,
  facilities: Array.isArray(data?.facilities) && data.facilities.length
    ? data.facilities
    : defaultCollegeProfile.facilities,
});

function CollegeManagement() {
  const [profile, setProfile] = useState(defaultCollegeProfile);
  const [logoFile, setLogoFile] = useState(null);
  const [notice, setNotice] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [profileLoaded, setProfileLoaded] = useState(false);

  const updateField = (field, value) => {
    setProfile(previous => ({ ...previous, [field]: value }));
  };

  const loadProfile = async () => {
    setLoading(true);
    setNotice("");
    setProfileLoaded(false);

    try {
      const response = await axios.get(
        `${API_BASE}/accounts/college-profile/`,
        { withCredentials: true }
      );

      setProfile(normalizeCollegeProfile(response.data));
      setProfileLoaded(true);
    } catch (error) {
      console.error("College profile loading error:", error);
      setNotice(
        "College profile could not be loaded from the database. Please check the Django backend."
      );
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProfile();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const updateFacility = (id, field, value) => {
    setProfile(previous => ({
      ...previous,
      facilities: previous.facilities.map(item =>
        item.id === id ? { ...item, [field]: value } : item
      ),
    }));
  };

  const addFacility = () => {
    setProfile(previous => ({
      ...previous,
      facilities: [
        ...previous.facilities,
        {
          id: `facility-${Date.now()}`,
          name: "New Facility",
          image: "/facility.png",
          description: "Add a short facility description.",
        },
      ],
    }));
  };

  const removeFacility = id => {
    if (!window.confirm("Remove this facility from the college profile?")) return;
    setProfile(previous => ({
      ...previous,
      facilities: previous.facilities.filter(item => item.id !== id),
    }));
  };

  const saveProfile = async event => {
    event.preventDefault();

    if (saving) return;

    if (!profileLoaded) {
      setNotice("Please load the college profile from the database before saving.");
      return;
    }

    if (!profile.collegeName.trim()) {
      setNotice("Please enter the college name.");
      return;
    }

    if (profile.pincode && !/^\d{6}$/.test(profile.pincode.trim())) {
      setNotice("Pincode must contain exactly 6 digits.");
      return;
    }

    if (profile.email && !/^[^\s@]+@gmail\.com$/i.test(profile.email.trim())) {
      setNotice("Please enter a valid Gmail address.");
      return;
    }

    if (
      profile.contactNumber &&
      !/^\d{10}$/.test(profile.contactNumber.replace(/\s/g, ""))
    ) {
      setNotice("Contact number must contain exactly 10 digits.");
      return;
    }

    if (
      profile.website &&
      !/^https?:\/\/.+/i.test(profile.website.trim())
    ) {
      setNotice("Website must start with http:// or https://.");
      return;
    }

    setSaving(true);
    setNotice("");

    try {
      await axios.get(`${API_BASE}/accounts/csrf/`, {
        withCredentials: true,
      });

      const csrfToken = getCookie("csrftoken");

      if (!csrfToken) {
        throw new Error("CSRF token missing. Please logout and login again.");
      }

      const formData = new FormData();

      formData.append("collegeName", profile.collegeName.trim());
      formData.append("address", profile.address.trim());
      formData.append("pincode", profile.pincode.trim());
      formData.append("email", profile.email.trim());
      formData.append("contactNumber", profile.contactNumber.trim());
      formData.append("website", profile.website.trim());
      formData.append("logoUrl", profile.logoUrl || "");
      formData.append("campusPhoto", profile.campusPhoto || "");
      formData.append("tagline", profile.tagline || "");
      formData.append("facilities", JSON.stringify(profile.facilities));

      if (logoFile) {
        formData.append("logo", logoFile);
      }

      const response = await axios.post(
        `${API_BASE}/accounts/college-profile/update/`,
        formData,
        {
          withCredentials: true,
          headers: {
            "X-CSRFToken": csrfToken,
          },
        }
      );

      if (response.data?.profile) {
        setProfile(normalizeCollegeProfile(response.data.profile));
      }

      setLogoFile(null);
      setNotice("College profile saved successfully in the database.");
    } catch (error) {
      console.error(
        "College profile saving error:",
        error.response?.status,
        error.response?.data || error.message
      );

      if (error.response?.status === 401) {
        setNotice("Your Django login session has expired. Please logout and login again.");
      } else if (error.response?.status === 403) {
        setNotice("Permission denied. Please login as Django Super Admin.");
      } else {
        setNotice(
          error.response?.data?.message ||
          error.response?.data?.detail ||
          error.message ||
          "College profile could not be saved."
        );
      }
    } finally {
      setSaving(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="rounded-2xl bg-[#0b192e] text-white p-6 md:p-8 border border-[#d4af37]/50">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="p-3 rounded-xl bg-[#d4af37] text-[#0b192e]">
              <Building2 size={26} />
            </div>
            <div>
              <h2 className="text-2xl font-bold">College Management</h2>
              <p className="text-sm text-slate-300 mt-1">
                Manage the SPARK COLLEGE profile, campus photo and facilities.
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={loadProfile}
            disabled={loading}
            className="bg-white/10 hover:bg-white/20 border border-white/20 text-white px-4 py-2 rounded-lg text-sm font-semibold disabled:opacity-50"
          >
            {loading ? "Loading..." : "Reload from Database"}
          </button>
        </div>
      </div>

      {loading && (
        <div className="bg-blue-50 border border-blue-100 text-blue-700 rounded-xl p-4 text-sm">
          Loading college profile from Django database...
        </div>
      )}

      <form onSubmit={saveProfile} className="space-y-6">
        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 md:p-7">
          <h3 className="text-lg font-bold text-[#102746] mb-5">College Profile</h3>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {[
              ["collegeName", "College Name", "SPARK COLLEGE", "text"],
              ["email", "Gmail Address", "example@gmail.com", "email"],
              ["contactNumber", "Contact Number", "10-digit contact number", "tel"],
              ["pincode", "Pincode", "6-digit pincode", "text"],
              ["website", "Website", "https://example.com", "url"],
              ["logoUrl", "College Logo Path / URL", "/spark-logo.jpeg", "text"],
              ["campusPhoto", "Campus Photo Path / URL", "/spark-campus.png", "text"],
              ["tagline", "College Tagline", "LEARN • GROW • EXCEL", "text"],
            ].map(([field, label, placeholder, type]) => (
              <div key={field}>
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  {label}
                </label>
                <input
                  type={type}
                  value={profile[field] || ""}
                  onChange={event => updateField(field, event.target.value)}
                  placeholder={placeholder}
                  className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#d4af37]"
                />
              </div>
            ))}

            <div className="md:col-span-2">
              <label className="block text-sm font-semibold text-slate-700 mb-2">
                Full Address
              </label>
              <textarea
                rows={3}
                value={profile.address || ""}
                onChange={event => updateField("address", event.target.value)}
                placeholder="Enter complete college address"
                className="w-full border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-[#d4af37]"
              />
            </div>
          </div>

          <div className="mt-5">
            <label className="block text-sm font-semibold text-slate-700 mb-2">
              Upload College Logo
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={event => setLogoFile(event.target.files?.[0] || null)}
              className="w-full border border-slate-300 rounded-lg px-4 py-3"
            />
            <p className="text-xs text-slate-500 mt-2">
              Select an image file. It will be uploaded to the Django server when you save.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-5">
            <div className="rounded-xl bg-slate-50 p-3">
              <p className="text-xs font-semibold text-slate-500 mb-2">LOGO PREVIEW</p>
              <img
                src={
                  logoFile
                    ? URL.createObjectURL(logoFile)
                    : profile.logoUrl || "/spark-logo.jpeg"
                }
                alt="College logo preview"
                className="h-28 w-full object-contain"
                onError={event => {
                  event.currentTarget.style.display = "none";
                }}
              />
            </div>

            <div className="rounded-xl bg-slate-50 p-3">
              <p className="text-xs font-semibold text-slate-500 mb-2">CAMPUS PHOTO PREVIEW</p>
              <img
                src={profile.campusPhoto || "/spark-campus.png"}
                alt="Campus preview"
                className="h-28 w-full object-cover rounded-lg"
                onError={event => {
                  event.currentTarget.style.display = "none";
                }}
              />
            </div>
          </div>
        </section>

        <section className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 md:p-7">
          <div className="flex flex-wrap justify-between items-center gap-3 mb-5">
            <div>
              <h3 className="text-lg font-bold text-[#102746]">Campus Facilities</h3>
              <p className="text-sm text-slate-500 mt-1">
                Edit facility names, descriptions and image paths.
              </p>
            </div>
            <button
              type="button"
              onClick={addFacility}
              className="flex items-center gap-2 rounded-lg bg-[#0b192e] text-[#f5d76e] px-4 py-2.5 font-semibold"
            >
              <Plus size={18} /> Add Facility
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {profile.facilities.map(facility => (
              <div
                key={facility.id}
                className="border border-slate-200 rounded-xl p-4 space-y-3"
              >
                <div className="flex items-center justify-between gap-2">
                  <span className="text-sm font-bold text-[#102746]">Facility</span>
                  <button
                    type="button"
                    onClick={() => removeFacility(facility.id)}
                    className="p-2 rounded-lg text-red-600 hover:bg-red-50"
                    title="Remove facility"
                  >
                    <Trash2 size={17} />
                  </button>
                </div>

                <input
                  value={facility.name || ""}
                  onChange={event =>
                    updateFacility(facility.id, "name", event.target.value)
                  }
                  placeholder="Facility name"
                  className="w-full border rounded-lg px-3 py-2.5"
                />

                <input
                  value={facility.image || ""}
                  onChange={event =>
                    updateFacility(facility.id, "image", event.target.value)
                  }
                  placeholder="Image path, e.g. /library.png"
                  className="w-full border rounded-lg px-3 py-2.5"
                />

                <textarea
                  rows={2}
                  value={facility.description || ""}
                  onChange={event =>
                    updateFacility(facility.id, "description", event.target.value)
                  }
                  placeholder="Short description"
                  className="w-full border rounded-lg px-3 py-2.5"
                />

                <img
                  src={facility.image}
                  alt={`${facility.name} preview`}
                  className="w-full h-36 object-cover rounded-lg bg-slate-100"
                  onError={event => {
                    event.currentTarget.style.display = "none";
                  }}
                />
              </div>
            ))}
          </div>
        </section>

        <div className="flex flex-wrap items-center gap-3">
          <button
            type="submit"
            disabled={saving || loading || !profileLoaded}
            className="flex items-center gap-2 bg-[#0b192e] hover:bg-[#102746] text-[#f5d76e] px-6 py-3 rounded-lg font-semibold disabled:opacity-50"
          >
            <Save size={18} />
            {saving ? "Saving to Database..." : "Save College Details"}
          </button>

          {notice && (
            <p className="text-sm font-medium text-[#102746]">
              {notice}
            </p>
          )}
        </div>
      </form>

      <p className="text-xs text-slate-500">
        College profile details and facilities are saved through the Django backend.
        Uploaded logo files are stored by the backend. Campus and facility image paths
        should point to valid image URLs or files.
      </p>
    </div>
  );
}


// ADMIN DASHBOARD

function AdminDashboard() {
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [parents, setParents] = useState([]);
  const [admins, setAdmins] = useState([]);
  const [activeTab, setActiveTab] = useState("overview");
  const [search, setSearch] = useState("");
  const [departmentFilter, setDepartmentFilter] = useState("all");
  const [semester, setSemester] = useState("all");
  const [loadingFeedback, setLoadingFeedback] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [selected, setSelected] = useState(null);
  const [selectedType, setSelectedType] = useState("student");
  const [message, setMessage] = useState("");

  const [pendingDelete, setPendingDelete] = useState(null);
  const [deleteDialog, setDeleteDialog] = useState(null);
  const [deleting, setDeleting] = useState(false);

  const [adminForm, setAdminForm] = useState({
    name: "",
    email: "",
    username: "",
    password: "",
  });

  const isSuperAdmin = localStorage.getItem("adminRole") === "superadmin";

  useEffect(() => {
    if (localStorage.getItem("adminLoggedIn") !== "true") {
      navigate("/AdminLogin");
      return;
    }

    setAdmins(readData("adminAccounts"));
    let cancelled = false;

    const loadFeedback = async () => {
      setLoadingFeedback(true);
      setLoadError("");

      try {
        const [studentResponse, parentResponse] = await Promise.all([
          axios.get(`${API_BASE}/student-feedback/`, { withCredentials: true }),
          axios.get(`${API_BASE}/student-feedback/parent/`, { withCredentials: true }),
        ]);

        if (cancelled) return;

        setStudents(getApiRecords(studentResponse).map(normalizeStudentFeedback));
        setParents(getApiRecords(parentResponse).map(normalizeParentFeedback));
      } catch (error) {
        console.error(
          "Admin feedback loading error:",
          error.response?.status,
          error.response?.data || error.message
        );

        if (!cancelled) {
          setLoadError(
            error.response?.status === 403
              ? "Admin permission denied. Please login again and check Django admin permissions."
              : "Feedback records could not be loaded from the server. Please make sure the Django backend is running."
          );
        }
      } finally {
        if (!cancelled) setLoadingFeedback(false);
      }
    };

    loadFeedback();

    return () => {
      cancelled = true;
    };
  }, [navigate]);

  const saveAdmins = data => {
    setAdmins(data);
    localStorage.setItem("adminAccounts", JSON.stringify(data));
  };

  const allRatings = [...students, ...parents].flatMap(getRecordRatings);
  const average = allRatings.length
    ? (
        allRatings.reduce((sum, value) => sum + value, 0) / allRatings.length
      ).toFixed(2)
    : "N/A";

  const ratingCounts = [5, 4, 3, 2, 1].map(rating => ({
    rating,
    count: allRatings.filter(value => value === rating).length,
  }));

  const semesterStudents = students.filter(
    item => semester === "all" || String(item.semester) === semester
  );

  const semesterParents = parents.filter(parent => {
    if (semester === "all") return true;
    return students.some(
      student =>
        String(student.rollNumber) === String(parent.rollNumber) &&
        String(student.semester) === semester
    );
  });

  const currentData = activeTab === "student" ? students : parents;

  const availableDepartments = [
    ...new Set(
      currentData
        .map(item => String(item.department || "").trim())
        .filter(Boolean)
    ),
  ].sort((a, b) => a.localeCompare(b));

  const filteredData = currentData.filter(item => {
    const name = item.name || item.studentName || item.parentName || "";
    const matchesSearch =
      `${name} ${item.rollNumber || ""} ${item.email || ""} ${item.department || ""}`
        .toLowerCase()
        .includes(search.toLowerCase());

    const matchesDepartment =
      departmentFilter === "all" ||
      String(item.department || "").trim() === departmentFilter;

    return matchesSearch && matchesDepartment;
  });

  const deleteFeedback = (type, item) => {
    const feedbackId =
      item.feedbackId ||
      item.feedback_id ||
      (typeof item.id === "string" ? item.id : "");

    if (!feedbackId) {
      setDeleteDialog({
        kind: "error",
        title: "Feedback ID Missing",
        message: "Feedback ID was not found. Please refresh the dashboard and try again.",
      });
      return;
    }

    setPendingDelete({ type, item, feedbackId });
    setDeleteDialog({
      kind: "confirm",
      title: "Delete Feedback?",
      message: `Are you sure you want to permanently delete this ${type === "student" ? "student" : "parent"} feedback record? This action cannot be undone.`,
    });
  };

  const confirmDeleteFeedback = async () => {
    if (!pendingDelete || deleting) return;

    const { type, feedbackId } = pendingDelete;
    const isStudent = type === "student";

    const deleteUrl = isStudent
      ? `${API_BASE}/student-feedback/${encodeURIComponent(feedbackId)}/delete/`
      : `${API_BASE}/student-feedback/parent/${encodeURIComponent(feedbackId)}/delete/`;

    setDeleting(true);

    try {
      await axios.get(`${API_BASE}/accounts/csrf/`, {
        withCredentials: true,
      });

      const csrfToken = getCookie("csrftoken");
      if (!csrfToken) {
        throw new Error("CSRF token was not received. Please logout and login again.");
      }

      await axios.delete(deleteUrl, {
        withCredentials: true,
        headers: { "X-CSRFToken": csrfToken },
      });

      if (isStudent) {
        setStudents(previous =>
          previous.filter(record =>
            String(record.feedbackId || record.feedback_id || record.id) !==
            String(feedbackId)
          )
        );
      } else {
        setParents(previous =>
          previous.filter(record =>
            String(record.feedbackId || record.feedback_id || record.id) !==
            String(feedbackId)
          )
        );
      }

      if (
        selected &&
        String(selected.feedbackId || selected.feedback_id || selected.id) ===
          String(feedbackId)
      ) {
        setSelected(null);
      }

      setPendingDelete(null);
      setDeleteDialog({
        kind: "success",
        title: "Feedback Deleted",
        message: `${isStudent ? "Student" : "Parent"} feedback has been successfully deleted from the database.`,
      });
    } catch (error) {
      console.error(
        "Feedback deletion error:",
        error.response?.status,
        error.response?.data || error.message
      );

      let errorMessage =
        error.response?.data?.detail ||
        error.response?.data?.error ||
        error.response?.data?.message ||
        error.message ||
        "Feedback could not be deleted. Please check the backend server.";

      if (error.response?.status === 403) {
        errorMessage =
          "Django denied this request. Your admin session may have expired, the logged-in user may not have staff permission, or CSRF validation failed. Please logout and login again.";
      } else if (error.response?.status === 404) {
        errorMessage =
          "Feedback record was not found on the server. Please refresh the dashboard.";
      }

      setPendingDelete(null);
      setDeleteDialog({
        kind: "error",
        title: "Delete Failed",
        message: errorMessage,
      });
    } finally {
      setDeleting(false);
    }
  };

  const createAdmin = event => {
    event.preventDefault();
    setMessage("");

    if (!isSuperAdmin) {
      setMessage("Only Super Admin can create admin accounts.");
      return;
    }

    const { name, email, username, password } = adminForm;

    if (!name.trim() || !email.trim() || !username.trim() || !password.trim()) {
      setMessage("Please fill all fields.");
      return;
    }

    if (password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    const exists = admins.some(
      admin =>
        String(admin.username || "").toLowerCase() === username.trim().toLowerCase() ||
        String(admin.email || "").toLowerCase() === email.trim().toLowerCase()
    );

    if (exists) {
      setMessage("Username or email already exists.");
      return;
    }

    const newAdmin = {
      id: Date.now(),
      name: name.trim(),
      email: email.trim(),
      username: username.trim(),
      password,
      role: "admin",
    };

    saveAdmins([...admins, newAdmin]);
    setAdminForm({ name: "", email: "", username: "", password: "" });
    setMessage("Admin account created successfully.");
  };

  const deleteAdmin = id => {
    if (!isSuperAdmin) return;
    if (!window.confirm("Delete this admin account?")) return;
    saveAdmins(admins.filter(admin => admin.id !== id));
  };

  const logout = () => {
    localStorage.removeItem("adminLoggedIn");
    localStorage.removeItem("adminRole");
    localStorage.removeItem("adminUsername");
    navigate("/");
  };

  const openFeedback = (item, type) => {
    setSelected(item);
    setSelectedType(type);
  };

  const menus = [
    { id: "overview", label: "Overview", icon: Home },
    { id: "student", label: "Student Feedback", icon: GraduationCap },
    { id: "parents", label: "Parents Feedback", icon: Users },
    { id: "semester", label: "Semester Records", icon: BookOpen },
    { id: "college", label: "College Management", icon: Building2 },
    { id: "forms", label: "Manage Feedback Forms", icon: ClipboardList },
    ...(isSuperAdmin
      ? [{ id: "admins", label: "Admin Management", icon: ShieldCheck }]
      : []),
  ];

  return (
    <div className="min-h-screen bg-slate-100">
      <header className="bg-[#0b192e] text-white shadow-sm border-b border-[#d4af37]/50 px-4 md:px-8 py-4 flex justify-between items-center">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-[#f5d76e]">
            SPARK COLLEGE — Admin Dashboard
          </h1>
          <p className="text-xs md:text-sm text-slate-300">
            Student & Parents Feedback Management System
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-white/10 text-white hover:bg-white/20"
          >
            <Home size={18} />
            <span className="hidden sm:inline">Home</span>
          </button>
          <button
            onClick={logout}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-red-500/15 text-red-200 hover:bg-red-500/25"
          >
            <LogOut size={18} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      <div className="flex flex-col md:flex-row">
        <aside className="w-full md:w-64 bg-white border-r border-slate-200 p-4">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
            Main Menu
          </h2>
          <nav className="flex md:flex-col gap-2 overflow-x-auto">
            {menus.map(menu => {
              const Icon = menu.icon;
              return (
                <button
                  key={menu.id}
                  onClick={() => {
                    setActiveTab(menu.id);
                    setSearch("");
                    setDepartmentFilter("all");
                    setSelected(null);
                  }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl whitespace-nowrap text-sm font-medium transition ${
                    activeTab === menu.id
                      ? "bg-[#0b192e] text-[#f5d76e] shadow-md"
                      : "text-slate-600 hover:bg-amber-50 hover:text-[#102746]"
                  }`}
                >
                  <Icon size={19} />
                  {menu.label}
                </button>
              );
            })}
          </nav>
        </aside>

        <main className="flex-1 p-4 md:p-8 min-w-0">
          {loadError && (
            <div className="mb-5 rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700">
              {loadError}
            </div>
          )}

          {loadingFeedback && (
            <div className="mb-5 rounded-xl border border-blue-100 bg-blue-50 p-4 text-sm text-blue-700">
              Loading feedback records from the server...
            </div>
          )}

          {activeTab === "college" && <CollegeManagement />}
          {activeTab === "forms" && <FormBuilder />}

          {activeTab === "overview" && (
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-800">Dashboard Overview</h2>
                <p className="text-slate-500 mt-1">Overall feedback statistics and ratings</p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
                <StatCard title="Total Student Feedback" value={students.length} icon={GraduationCap} color="blue" />
                <StatCard title="Total Parents Feedback" value={parents.length} icon={Users} color="purple" />
                <StatCard title="Total Feedback" value={students.length + parents.length} icon={MessageSquare} color="green" />
                <StatCard title="Average Rating" value={average} icon={Star} color="orange" />
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 md:p-7">
                <h3 className="text-lg font-bold text-slate-800 mb-6">Overall Rating Analysis</h3>
                <div className="space-y-5">
                  {ratingCounts.map(item => {
                    const percentage = allRatings.length
                      ? (item.count / allRatings.length) * 100
                      : 0;

                    return (
                      <div key={item.rating}>
                        <div className="flex justify-between mb-2 text-sm">
                          <span className="font-medium text-slate-700 flex items-center gap-2">
                            {item.rating} <Star size={15} className="text-yellow-500" /> Star
                          </span>
                          <span className="text-slate-500">
                            {item.count} responses ({percentage.toFixed(1)}%)
                          </span>
                        </div>
                        <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-[#d4af37] rounded-full transition-all"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
                {allRatings.length === 0 && (
                  <p className="text-center text-slate-400 mt-6">No rating data available yet.</p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                  <div className="flex items-center gap-3 mb-3">
                    <GraduationCap className="text-blue-600" size={24} />
                    <h3 className="font-bold text-slate-800">Student Feedback</h3>
                  </div>
                  <p className="text-3xl font-bold text-blue-700">{students.length}</p>
                  <button
                    onClick={() => setActiveTab("student")}
                    className="mt-4 text-sm font-semibold text-blue-600 hover:underline"
                  >
                    View Student Records →
                  </button>
                </div>

                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                  <div className="flex items-center gap-3 mb-3">
                    <Users className="text-purple-600" size={24} />
                    <h3 className="font-bold text-slate-800">Parents Feedback</h3>
                  </div>
                  <p className="text-3xl font-bold text-purple-700">{parents.length}</p>
                  <button
                    onClick={() => setActiveTab("parents")}
                    className="mt-4 text-sm font-semibold text-purple-600 hover:underline"
                  >
                    View Parents Records →
                  </button>
                </div>
              </div>
            </div>
          )}

          {(activeTab === "student" || activeTab === "parents") && (
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-800">
                  {activeTab === "student" ? "Student Feedback Records" : "Parents Feedback Records"}
                </h2>
                <p className="text-slate-500 mt-1">Search, view and manage submitted feedback</p>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-4 mb-5">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="relative">
                    <Search size={19} className="absolute left-3 top-3 text-slate-400" />
                    <input
                      type="text"
                      value={search}
                      onChange={event => setSearch(event.target.value)}
                      placeholder="Search by name, roll number or email..."
                      className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                    />
                  </div>
                  <div>
                    <select
                      value={departmentFilter}
                      onChange={event => setDepartmentFilter(event.target.value)}
                      className="w-full border border-slate-300 rounded-lg px-4 py-3 bg-white outline-none focus:ring-2 focus:ring-[#d4af37]"
                    >
                      <option value="all">All Departments</option>
                      {availableDepartments.map(department => (
                        <option key={department} value={department}>{department}</option>
                      ))}
                    </select>
                  </div>
                </div>
                <p className="text-xs text-slate-500 mt-3">
                  Filter {activeTab === "student" ? "student" : "parent"} feedback by department.
                </p>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-4 border-b border-slate-200 flex justify-between items-center">
                  <h3 className="font-bold text-slate-800">Feedback List</h3>
                  <span className="text-sm text-slate-500">{filteredData.length} Records</span>
                </div>
                <RecordTable
                  data={filteredData}
                  type={activeTab}
                  onView={openFeedback}
                  onDelete={deleteFeedback}
                />
              </div>
            </div>
          )}

          {activeTab === "semester" && (
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-800">Semester-wise Records</h2>
                <p className="text-slate-500 mt-1">View student and linked parent feedback by semester</p>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-5 mb-6">
                <label className="block text-sm font-semibold text-slate-700 mb-2">Select Semester</label>
                <select
                  value={semester}
                  onChange={event => setSemester(event.target.value)}
                  className="w-full md:w-72 border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Semesters</option>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map(sem => (
                    <option key={sem} value={String(sem)}>Semester {sem}</option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="bg-white p-5 rounded-xl border border-slate-200">
                  <p className="text-sm text-slate-500">Student Feedback</p>
                  <p className="text-3xl font-bold text-blue-700 mt-2">{semesterStudents.length}</p>
                </div>
                <div className="bg-white p-5 rounded-xl border border-slate-200">
                  <p className="text-sm text-slate-500">Linked Parent Feedback</p>
                  <p className="text-3xl font-bold text-purple-700 mt-2">{semesterParents.length}</p>
                </div>
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-6">
                <div className="p-4 border-b border-slate-200">
                  <h3 className="font-bold text-slate-800">Student Records</h3>
                </div>
                <RecordTable data={semesterStudents} type="student" onView={openFeedback} onDelete={deleteFeedback} />
              </div>

              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-slate-200">
                  <h3 className="font-bold text-slate-800">Parent Records</h3>
                </div>
                <RecordTable data={semesterParents} type="parents" onView={openFeedback} onDelete={deleteFeedback} />
              </div>
            </div>
          )}

          {activeTab === "admins" && (
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-800">Admin Management</h2>
                <p className="text-slate-500 mt-1">Create and manage admin accounts</p>
              </div>

              {!isSuperAdmin ? (
                <div className="bg-red-50 text-red-700 p-5 rounded-xl">
                  Only Super Admin can manage admin accounts.
                </div>
              ) : (
                <>
                  <form
                    onSubmit={createAdmin}
                    className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 md:p-7 mb-6"
                  >
                    <h3 className="text-lg font-bold text-slate-800 mb-5 flex items-center gap-2">
                      <UserPlus size={21} /> Create New Admin
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      {[
                        ["name", "Full Name", "Enter full name", "text"],
                        ["email", "Email Address", "Enter email", "email"],
                        ["username", "Username", "Create username", "text"],
                        ["password", "Password", "Minimum 8 characters", "password"],
                      ].map(([key, label, placeholder, type]) => (
                        <div key={key}>
                          <label className="block text-sm font-medium mb-2">{label}</label>
                          <input
                            type={type}
                            value={adminForm[key]}
                            onChange={event =>
                              setAdminForm(previous => ({
                                ...previous,
                                [key]: event.target.value,
                              }))
                            }
                            className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                            placeholder={placeholder}
                          />
                        </div>
                      ))}
                    </div>

                    {message && (
                      <p className="mt-4 text-sm font-medium text-blue-700">{message}</p>
                    )}

                    <button
                      type="submit"
                      className="mt-5 bg-[#0b192e] hover:bg-[#102746] text-[#f5d76e] px-6 py-3 rounded-lg font-semibold"
                    >
                      Create Admin Account
                    </button>
                  </form>

                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-5 border-b">
                      <h3 className="font-bold text-slate-800">Admin Accounts ({admins.length})</h3>
                    </div>

                    {admins.length === 0 ? (
                      <p className="p-6 text-center text-slate-500">
                        No additional admin accounts created.
                      </p>
                    ) : (
                      <div className="overflow-x-auto">
                        <table className="w-full text-sm">
                          <thead className="bg-slate-50 text-slate-600">
                            <tr>
                              <th className="p-4 text-left">Name</th>
                              <th className="p-4 text-left">Email</th>
                              <th className="p-4 text-left">Username</th>
                              <th className="p-4 text-left">Role</th>
                              <th className="p-4 text-center">Action</th>
                            </tr>
                          </thead>
                          <tbody>
                            {admins.map(admin => (
                              <tr key={admin.id} className="border-t">
                                <td className="p-4">{admin.name}</td>
                                <td className="p-4">{admin.email}</td>
                                <td className="p-4">{admin.username}</td>
                                <td className="p-4">
                                  <span className="bg-blue-50 text-blue-700 px-3 py-1 rounded-full text-xs">
                                    {admin.role || "admin"}
                                  </span>
                                </td>
                                <td className="p-4 text-center">
                                  <button
                                    onClick={() => deleteAdmin(admin.id)}
                                    className="text-red-600 hover:bg-red-50 p-2 rounded-lg"
                                    title="Delete admin"
                                  >
                                    <Trash2 size={18} />
                                  </button>
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>
                    )}
                  </div>
                </>
              )}
            </div>
          )}

          {selected && (
            <div className="fixed inset-0 z-40 bg-black/50 flex items-center justify-center p-3">
              <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-white border-b p-5 flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-bold text-slate-800">Feedback Details</h3>
                    <p className="text-sm text-slate-500">
                      {selectedType === "student" ? "Student Feedback" : "Parents Feedback"}
                    </p>
                  </div>
                  <button
                    onClick={() => setSelected(null)}
                    className="p-2 rounded-lg hover:bg-slate-100"
                  >
                    <X size={22} />
                  </button>
                </div>

                <div className="p-5 space-y-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                    <DetailItem label="Name" value={selected.name || selected.studentName || selected.parentName || selected.parent_name} />
                    <DetailItem label="Email" value={selected.email} />
                    <DetailItem label="Roll Number" value={selected.rollNumber || selected.roll_number} />
                    <DetailItem label="Semester" value={selected.semester} />
                    <DetailItem label="Department / Class" value={selected.department || selected.class} />
                    <DetailItem label="Contact Number" value={selected.contactNumber || selected.contact_number || selected.phone} />
                  </div>

                  <div className="border-t pt-4">
                    <h4 className="font-bold text-slate-800 mb-4">Submitted Answers</h4>
                    {Object.entries(selected.answers || {}).length === 0 ? (
                      <p className="text-slate-500">No answers available.</p>
                    ) : (
                      <div className="space-y-3">
                        {Object.entries(selected.answers || {}).map(([question, answer]) => {
                          const snapshot = selected.questionSnapshot || selected.question_snapshot;
                          const questionText =
                            Array.isArray(snapshot)
                              ? snapshot[Number(question)]?.question || snapshot[Number(question)]?.text
                              : "";

                          return (
                            <div key={question} className="bg-slate-50 rounded-lg p-4">
                              <p className="text-sm font-semibold text-slate-700">
                                {questionText || question}
                              </p>
                              <p className="text-sm text-blue-700 mt-2">
                                {getAnswerLabel(question, answer, selected)}
                              </p>
                            </div>
                          );
                        })}
                      </div>
                    )}
                  </div>

                  {(selected.comments || selected.suggestions) && (
                    <div className="border-t pt-4">
                      <h4 className="font-bold text-slate-800 mb-2">Additional Comments</h4>
                      <p className="text-sm text-slate-600 bg-slate-50 p-4 rounded-lg">
                        {selected.comments || selected.suggestions}
                      </p>
                    </div>
                  )}
                </div>

                <div className="border-t p-4 flex justify-end">
                  <button
                    onClick={() => setSelected(null)}
                    className="bg-[#0b192e] hover:bg-[#102746] text-[#f5d76e] px-6 py-2 rounded-lg"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}

          {deleteDialog && (
            <div className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
              <div className="bg-white w-full max-w-md rounded-2xl shadow-2xl overflow-hidden">
                <div className="bg-[#0b192e] px-6 py-5 border-b-2 border-[#d4af37] flex items-center justify-between">
                  <h3 className="text-lg font-bold text-[#f5d76e]">
                    {deleteDialog.title}
                  </h3>
                  <button
                    type="button"
                    disabled={deleting}
                    onClick={() => {
                      setDeleteDialog(null);
                      setPendingDelete(null);
                    }}
                    className="text-white/80 hover:text-white p-1"
                    aria-label="Close popup"
                  >
                    <X size={21} />
                  </button>
                </div>

                <div className="p-6">
                  <div className={`mx-auto mb-4 w-14 h-14 rounded-full flex items-center justify-center ${
                    deleteDialog.kind === "confirm"
                      ? "bg-amber-50 text-amber-600"
                      : deleteDialog.kind === "success"
                        ? "bg-green-50 text-green-600"
                        : "bg-red-50 text-red-600"
                  }`}>
                    {deleteDialog.kind === "confirm" ? (
                      <Trash2 size={27} />
                    ) : deleteDialog.kind === "success" ? (
                      <ShieldCheck size={29} />
                    ) : (
                      <X size={29} />
                    )}
                  </div>

                  <p className="text-center text-slate-700 leading-relaxed">
                    {deleteDialog.message}
                  </p>

                  {deleteDialog.kind === "confirm" ? (
                    <div className="flex flex-col-reverse sm:flex-row gap-3 mt-7">
                      <button
                        type="button"
                        disabled={deleting}
                        onClick={() => {
                          setDeleteDialog(null);
                          setPendingDelete(null);
                        }}
                        className="flex-1 rounded-lg border border-slate-300 bg-white hover:bg-slate-50 text-slate-700 px-4 py-3 font-semibold disabled:opacity-50"
                      >
                        Cancel
                      </button>
                      <button
                        type="button"
                        disabled={deleting}
                        onClick={confirmDeleteFeedback}
                        className="flex-1 rounded-lg bg-red-600 hover:bg-red-700 text-white px-4 py-3 font-semibold disabled:opacity-60"
                      >
                        {deleting ? "Deleting..." : "Yes, Delete"}
                      </button>
                    </div>
                  ) : (
                    <button
                      type="button"
                      onClick={() => setDeleteDialog(null)}
                      className="mt-7 w-full rounded-lg bg-[#0b192e] hover:bg-[#102746] text-[#f5d76e] px-4 py-3 font-semibold"
                    >
                      OK
                    </button>
                  )}
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}


// REUSABLE COMPONENTS

function StatCard({ title, value, icon: Icon, color }) {
  const colors = {
    blue: "bg-blue-50 text-blue-700",
    purple: "bg-purple-50 text-purple-700",
    green: "bg-green-50 text-green-700",
    orange: "bg-orange-50 text-orange-700",
  };

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <h3 className="text-3xl font-bold text-slate-800 mt-2">{value}</h3>
        </div>
        <div className={`p-3 rounded-xl ${colors[color] || colors.blue}`}>
          <Icon size={25} />
        </div>
      </div>
    </div>
  );
}

function RecordTable({ data, type, onView, onDelete }) {
  if (!data.length) {
    return (
      <p className="text-center text-slate-500 p-8">
        No feedback records found.
      </p>
    );
  }

  return (
    <div className="overflow-x-auto">
      <table className="w-full text-sm">
        <thead className="bg-slate-50 text-slate-600">
          <tr>
            <th className="p-4 text-left">Name</th>
            <th className="p-4 text-left">Roll Number</th>
            <th className="p-4 text-left">Email</th>
            <th className="p-4 text-left">Department</th>
            <th className="p-4 text-left">Semester</th>
            <th className="p-4 text-center">Actions</th>
          </tr>
        </thead>
        <tbody>
          {data.map((item, index) => (
            <tr
              key={item.id || `${item.rollNumber}-${item.email}-${index}`}
              className="border-t hover:bg-slate-50"
            >
              <td className="p-4 font-medium text-slate-800">
                {item.name || item.studentName || item.parentName || "N/A"}
              </td>
              <td className="p-4">{item.rollNumber || "N/A"}</td>
              <td className="p-4">{item.email || "N/A"}</td>
              <td className="p-4">{item.department || "Not available"}</td>
              <td className="p-4">{item.semester || "N/A"}</td>
              <td className="p-4">
                <div className="flex justify-center gap-2">
                  <button
                    onClick={() => onView(item, type)}
                    className="p-2 rounded-lg text-blue-600 hover:bg-blue-50"
                    title="View feedback"
                  >
                    <Eye size={18} />
                  </button>
                  <button
                    onClick={() => onDelete(type, item)}
                    className="p-2 rounded-lg text-red-600 hover:bg-red-50"
                    title="Delete feedback"
                  >
                    <Trash2 size={18} />
                  </button>
                </div>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

function DetailItem({ label, value }) {
  return (
    <div className="bg-slate-50 rounded-lg p-3">
      <p className="text-xs text-slate-500 mb-1">{label}</p>
      <p className="text-sm font-semibold text-slate-800">{value || "N/A"}</p>
    </div>
  );
}

export default AdminDashboard;