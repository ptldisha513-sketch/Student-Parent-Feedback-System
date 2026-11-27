import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  LayoutDashboard,
  Users,
  GraduationCap,
  MessageSquare,
  Search,
  Trash2,
  LogOut,
  Home,
  Star,
  Eye,
  X,
  UserPlus,
  BookOpen,
  ShieldCheck
} from "lucide-react";

// Read LocalStorage data
const readData = (key) => {
  try {
    const data = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(data) ? data : data ? [data] : [];
  } catch {
    return [];
  }
};

// Dashboard Component
function AdminDashboard() {
  const navigate = useNavigate();

  const [students, setStudents] = useState([]);
  const [parents, setParents] = useState([]);
  const [admins, setAdmins] = useState([]);

  const [activeTab, setActiveTab] = useState("overview");
  const [search, setSearch] = useState("");
  const [semester, setSemester] = useState("all");

  const [selected, setSelected] = useState(null);
  const [selectedType, setSelectedType] = useState("student");
  const [message, setMessage] = useState("");

  const [adminForm, setAdminForm] = useState({
    name: "",
    email: "",
    username: "",
    password: ""
  });

  const isSuperAdmin =
    localStorage.getItem("adminRole") === "superadmin";

  // Login Check and Load Data
  useEffect(() => {
    if (localStorage.getItem("adminLoggedIn") !== "true") {
      navigate("/AdminLogin");
      return;
    }

    setStudents(readData("studentFeedback"));
    setParents(readData("parentFeedback"));
    setAdmins(readData("adminAccounts"));
  }, [navigate]);

  // Save Functions
  const saveStudents = (data) => {
    setStudents(data);
    localStorage.setItem("studentFeedback", JSON.stringify(data));
  };

  const saveParents = (data) => {
    setParents(data);
    localStorage.setItem("parentFeedback", JSON.stringify(data));
  };

  const saveAdmins = (data) => {
    setAdmins(data);
    localStorage.setItem("adminAccounts", JSON.stringify(data));
  };

  // Rating Calculation
  const getRating = (answer) => {
    const value = String(answer || "").toLowerCase().trim();

    if (value.includes("very poor")) return 1;
    if (value.includes("poor")) return 2;
    if (value.includes("average")) return 3;
    if (value.includes("excellent")) return 5;
    if (value.includes("very good")) return 4;
    if (value.includes("good")) return 4;

    const letter = value.match(/^([a-e])\./i);

    if (letter) {
      return 6 - (
        letter[1].toUpperCase().charCodeAt(0) - 64
      );
    }

    return null;
  };

  const allRatings = [...students, ...parents]
    .flatMap((item) => Object.values(item.answers || {}))
    .map(getRating)
    .filter((value) => value !== null);

  const average = allRatings.length
    ? (
        allRatings.reduce((sum, value) => sum + value, 0) /
        allRatings.length
      ).toFixed(2)
    : "N/A";

  const ratingCounts = [5, 4, 3, 2, 1].map((rating) => ({
    rating,
    count: allRatings.filter((value) => value === rating).length
  }));

  // Semester Records
  const semesterStudents = students.filter(
    (item) =>
      semester === "all" ||
      String(item.semester) === semester
  );

  const semesterParents = parents.filter((parent) => {
    if (semester === "all") return true;

    return students.some(
      (student) =>
        String(student.rollNumber) === String(parent.rollNumber) &&
        String(student.semester) === semester
    );
  });

  // Search Feedback
  const currentData =
    activeTab === "student" ? students : parents;

  const filteredData = currentData.filter((item) => {
    const name =
      item.name || item.studentName || item.parentName || "";

    return `${name} ${item.rollNumber || ""} ${item.email || ""}`
      .toLowerCase()
      .includes(search.toLowerCase());
  });

  // Delete Feedback
  const deleteFeedback = (type, index) => {
    if (!window.confirm("Are you sure you want to delete this feedback?")) {
      return;
    }

    if (type === "student") {
      const updated = [...students];
      updated.splice(index, 1);
      saveStudents(updated);
    } else {
      const updated = [...parents];
      updated.splice(index, 1);
      saveParents(updated);
    }

    setSelected(null);
  };

  // Create Admin
  const createAdmin = (e) => {
    e.preventDefault();
    setMessage("");

    if (!isSuperAdmin) {
      setMessage("Only Super Admin can create admin accounts.");
      return;
    }

    const { name, email, username, password } = adminForm;

    if (
      !name.trim() ||
      !email.trim() ||
      !username.trim() ||
      !password.trim()
    ) {
      setMessage("Please fill all fields.");
      return;
    }

    if (password.length < 8) {
      setMessage("Password must contain at least 8 characters.");
      return;
    }

    const exists = admins.some(
      (admin) =>
        admin.username.toLowerCase() === username.trim().toLowerCase() ||
        admin.email.toLowerCase() === email.trim().toLowerCase()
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
      role: "admin"
    };

    saveAdmins([...admins, newAdmin]);

    setAdminForm({
      name: "",
      email: "",
      username: "",
      password: ""
    });

    setMessage("Admin account created successfully.");
  };

  // Delete Admin
  const deleteAdmin = (id) => {
    if (!isSuperAdmin) return;

    if (!window.confirm("Delete this admin account?")) return;

    saveAdmins(admins.filter((admin) => admin.id !== id));
  };

  // Logout
  const logout = () => {
    localStorage.removeItem("adminLoggedIn");
    localStorage.removeItem("adminRole");
    navigate("/");
  };

  // Open Feedback Details
  const openFeedback = (item, type) => {
    setSelected(item);
    setSelectedType(type);
  };

  // Sidebar Menu
  const menus = [
    { id: "overview", label: "Overview", icon: Home },
    { id: "student", label: "Student Feedback", icon: GraduationCap },
    { id: "parents", label: "Parents Feedback", icon: Users },
    { id: "semester", label: "Semester Records", icon: BookOpen },
    ...(isSuperAdmin
      ? [{
          id: "admins",
          label: "Admin Management",
          icon: ShieldCheck
        }]
      : [])
  ];
  return (
    <div className="min-h-screen bg-slate-100">
      {/* Top Navbar */}
      <header className="bg-white shadow-sm border-b border-slate-200 px-4 md:px-8 py-4 flex justify-between items-center">
        <div>
          <h1 className="text-xl md:text-2xl font-bold text-blue-900">
            Admin Dashboard
          </h1>
          <p className="text-xs md:text-sm text-slate-500">
            Student & Parents Feedback Management System
          </p>
        </div>

        <div className="flex gap-2">
          <button
            onClick={() => navigate("/")}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-blue-50 text-blue-700 hover:bg-blue-100"
          >
            <Home size={18} />
            <span className="hidden sm:inline">Home</span>
          </button>

          <button
            onClick={logout}
            className="flex items-center gap-2 px-3 py-2 rounded-lg bg-red-50 text-red-600 hover:bg-red-100"
          >
            <LogOut size={18} />
            <span className="hidden sm:inline">Logout</span>
          </button>
        </div>
      </header>

      <div className="flex flex-col md:flex-row">
        {/* Sidebar */}
        <aside className="w-full md:w-64 bg-white border-r border-slate-200 p-4">
          <h2 className="text-xs font-bold text-slate-400 uppercase tracking-wider mb-4">
            Main Menu
          </h2>

          <nav className="flex md:flex-col gap-2 overflow-x-auto">
            {menus.map((menu) => {
              const Icon = menu.icon;

              return (
                <button
                  key={menu.id}
                  onClick={() => {
                    setActiveTab(menu.id);
                    setSearch("");
                    setSelected(null);
                  }}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl whitespace-nowrap text-sm font-medium transition ${
                    activeTab === menu.id
                      ? "bg-blue-600 text-white shadow-md"
                      : "text-slate-600 hover:bg-blue-50 hover:text-blue-700"
                  }`}
                >
                  <Icon size={19} />
                  {menu.label}
                </button>
              );
            })}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 p-4 md:p-8 min-w-0">
          {/* Overview */}
          {activeTab === "overview" && (
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-800">
                  Dashboard Overview
                </h2>
                <p className="text-slate-500 mt-1">
                  Overall feedback statistics and ratings
                </p>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-4 mb-8">
                <StatCard
                  title="Total Student Feedback"
                  value={students.length}
                  icon={GraduationCap}
                  color="blue"
                />

                <StatCard
                  title="Total Parents Feedback"
                  value={parents.length}
                  icon={Users}
                  color="purple"
                />

                <StatCard
                  title="Total Feedback"
                  value={students.length + parents.length}
                  icon={MessageSquare}
                  color="green"
                />

                <StatCard
                  title="Average Rating"
                  value={average}
                  icon={Star}
                  color="orange"
                />
              </div>

              {/* Rating Analysis */}
              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-5 md:p-7">
                <h3 className="text-lg font-bold text-slate-800 mb-6">
                  Overall Rating Analysis
                </h3>

                <div className="space-y-5">
                  {ratingCounts.map((item) => {
                    const percentage = allRatings.length
                      ? (item.count / allRatings.length) * 100
                      : 0;

                    return (
                      <div key={item.rating}>
                        <div className="flex justify-between mb-2 text-sm">
                          <span className="font-medium text-slate-700 flex items-center gap-2">
                            {item.rating} <Star size={15} className="text-yellow-500" />
                            Star
                          </span>

                          <span className="text-slate-500">
                            {item.count} responses ({percentage.toFixed(1)}%)
                          </span>
                        </div>

                        <div className="w-full h-3 bg-slate-100 rounded-full overflow-hidden">
                          <div
                            className="h-full bg-blue-600 rounded-full transition-all"
                            style={{ width: `${percentage}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>

                {allRatings.length === 0 && (
                  <p className="text-center text-slate-400 mt-6">
                    No rating data available yet.
                  </p>
                )}
              </div>

              {/* Quick Summary */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mt-6">
                <div className="bg-white rounded-2xl p-6 border border-slate-200 shadow-sm">
                  <div className="flex items-center gap-3 mb-3">
                    <GraduationCap className="text-blue-600" size={24} />
                    <h3 className="font-bold text-slate-800">
                      Student Feedback
                    </h3>
                  </div>

                  <p className="text-3xl font-bold text-blue-700">
                    {students.length}
                  </p>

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
                    <h3 className="font-bold text-slate-800">
                      Parents Feedback
                    </h3>
                  </div>

                  <p className="text-3xl font-bold text-purple-700">
                    {parents.length}
                  </p>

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

          {/* Student and Parents Feedback Sections */}
          {(activeTab === "student" || activeTab === "parents") && (
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-800">
                  {activeTab === "student"
                    ? "Student Feedback Records"
                    : "Parents Feedback Records"}
                </h2>

                <p className="text-slate-500 mt-1">
                  Search, view and manage submitted feedback
                </p>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-4 mb-5">
                <div className="relative">
                  <Search
                    size={19}
                    className="absolute left-3 top-3 text-slate-400"
                  />

                  <input
                    type="text"
                    value={search}
                    onChange={(e) => setSearch(e.target.value)}
                    placeholder="Search by name, roll number or email..."
                    className="w-full border border-slate-300 rounded-lg pl-10 pr-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                  />
                </div>
              </div>

              <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
                <div className="p-4 border-b border-slate-200 flex justify-between items-center">
                  <h3 className="font-bold text-slate-800">
                    Feedback List
                  </h3>

                  <span className="text-sm text-slate-500">
                    {filteredData.length} Records
                  </span>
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
          {/* Semester Records */}
          {activeTab === "semester" && (
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-800">
                  Semester-wise Records
                </h2>
                <p className="text-slate-500 mt-1">
                  View student and linked parent feedback by semester
                </p>
              </div>

              <div className="bg-white rounded-xl border border-slate-200 p-5 mb-6">
                <label className="block text-sm font-semibold text-slate-700 mb-2">
                  Select Semester
                </label>

                <select
                  value={semester}
                  onChange={(e) => setSemester(e.target.value)}
                  className="w-full md:w-72 border border-slate-300 rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                >
                  <option value="all">All Semesters</option>
                  {[1, 2, 3, 4, 5, 6, 7, 8].map((sem) => (
                    <option key={sem} value={String(sem)}>
                      Semester {sem}
                    </option>
                  ))}
                </select>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-6">
                <div className="bg-white p-5 rounded-xl border border-slate-200">
                  <p className="text-sm text-slate-500">
                    Student Feedback
                  </p>
                  <p className="text-3xl font-bold text-blue-700 mt-2">
                    {semesterStudents.length}
                  </p>
                </div>

                <div className="bg-white p-5 rounded-xl border border-slate-200">
                  <p className="text-sm text-slate-500">
                    Linked Parent Feedback
                  </p>
                  <p className="text-3xl font-bold text-purple-700 mt-2">
                    {semesterParents.length}
                  </p>
                </div>
              </div>

              {/* Semester Student Records */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden mb-6">
                <div className="p-4 border-b border-slate-200">
                  <h3 className="font-bold text-slate-800">
                    Student Records
                  </h3>
                </div>

                <RecordTable
                  data={semesterStudents}
                  type="student"
                  onView={openFeedback}
                  onDelete={deleteFeedback}
                />
              </div>

              {/* Semester Parent Records */}
              <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                <div className="p-4 border-b border-slate-200">
                  <h3 className="font-bold text-slate-800">
                    Parent Records
                  </h3>
                </div>

                <RecordTable
                  data={semesterParents}
                  type="parents"
                  onView={openFeedback}
                  onDelete={deleteFeedback}
                />
              </div>
            </div>
          )}
          {/* Admin Management */}
          {activeTab === "admins" && (
            <div>
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-slate-800">
                  Admin Management
                </h2>
                <p className="text-slate-500 mt-1">
                  Create and manage admin accounts
                </p>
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
                      <UserPlus size={21} />
                      Create New Admin
                    </h3>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Full Name
                        </label>
                        <input
                          type="text"
                          value={adminForm.name}
                          onChange={(e) =>
                            setAdminForm({
                              ...adminForm,
                              name: e.target.value
                            })
                          }
                          className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Enter full name"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Email Address
                        </label>
                        <input
                          type="email"
                          value={adminForm.email}
                          onChange={(e) =>
                            setAdminForm({
                              ...adminForm,
                              email: e.target.value
                            })
                          }
                          className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Enter email"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Username
                        </label>
                        <input
                          type="text"
                          value={adminForm.username}
                          onChange={(e) =>
                            setAdminForm({
                              ...adminForm,
                              username: e.target.value
                            })
                          }
                          className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Create username"
                        />
                      </div>

                      <div>
                        <label className="block text-sm font-medium mb-2">
                          Password
                        </label>
                        <input
                          type="password"
                          value={adminForm.password}
                          onChange={(e) =>
                            setAdminForm({
                              ...adminForm,
                              password: e.target.value
                            })
                          }
                          className="w-full border rounded-lg px-4 py-3 outline-none focus:ring-2 focus:ring-blue-500"
                          placeholder="Minimum 8 characters"
                        />
                      </div>
                    </div>

                    {message && (
                      <p className="mt-4 text-sm font-medium text-blue-700">
                        {message}
                      </p>
                    )}

                    <button
                      type="submit"
                      className="mt-5 bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold"
                    >
                      Create Admin Account
                    </button>
                  </form>

                  <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
                    <div className="p-5 border-b">
                      <h3 className="font-bold text-slate-800">
                        Admin Accounts ({admins.length})
                      </h3>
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
                            {admins.map((admin) => (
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

          {/* Feedback Details Popup */}
          {selected && (
            <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-3">
              <div className="bg-white rounded-2xl shadow-xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
                <div className="sticky top-0 bg-white border-b p-5 flex justify-between items-center">
                  <div>
                    <h3 className="text-xl font-bold text-slate-800">
                      Feedback Details
                    </h3>
                    <p className="text-sm text-slate-500">
                      {selectedType === "student"
                        ? "Student Feedback"
                        : "Parents Feedback"}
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
                    <DetailItem
                      label="Name"
                      value={
                        selected.name ||
                        selected.studentName ||
                        selected.parentName
                      }
                    />
                    <DetailItem
                      label="Email"
                      value={selected.email}
                    />
                    <DetailItem
                      label="Roll Number"
                      value={selected.rollNumber}
                    />
                    <DetailItem
                      label="Semester"
                      value={selected.semester}
                    />
                    <DetailItem
                      label="Department / Class"
                      value={selected.department || selected.class}
                    />
                    <DetailItem
                      label="Contact Number"
                      value={selected.contactNumber || selected.phone}
                    />
                  </div>

                  <div className="border-t pt-4">
                    <h4 className="font-bold text-slate-800 mb-4">
                      Submitted Answers
                    </h4>

                    {Object.entries(selected.answers || {}).length === 0 ? (
                      <p className="text-slate-500">
                        No answers available.
                      </p>
                    ) : (
                      <div className="space-y-3">
                        {Object.entries(selected.answers || {}).map(
                          ([question, answer], index) => (
                            <div
                              key={question}
                              className="bg-slate-50 rounded-lg p-4"
                            >
                              <p className="text-sm font-semibold text-slate-700">
                                {question}
                              </p>
                              <p className="text-sm text-blue-700 mt-2">
                                {String(answer)}
                              </p>
                            </div>
                          )
                        )}
                      </div>
                    )}
                  </div>

                  {(selected.comments || selected.suggestions) && (
                    <div className="border-t pt-4">
                      <h4 className="font-bold text-slate-800 mb-2">
                        Additional Comments
                      </h4>
                      <p className="text-sm text-slate-600 bg-slate-50 p-4 rounded-lg">
                        {selected.comments || selected.suggestions}
                      </p>
                    </div>
                  )}
                </div>

                <div className="border-t p-4 flex justify-end">
                  <button
                    onClick={() => setSelected(null)}
                    className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg"
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          )}
        </main>
      </div>
    </div>
  );
}

// Statistics Card
function StatCard({ title, value, icon: Icon, color }) {
  const colors = {
    blue: "bg-blue-50 text-blue-700",
    purple: "bg-purple-50 text-purple-700",
    green: "bg-green-50 text-green-700",
    orange: "bg-orange-50 text-orange-700"
  };

  return (
    <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm">
      <div className="flex justify-between items-center">
        <div>
          <p className="text-sm text-slate-500">{title}</p>
          <h3 className="text-3xl font-bold text-slate-800 mt-2">
            {value}
          </h3>
        </div>

        <div className={`p-3 rounded-xl ${colors[color] || colors.blue}`}>
          <Icon size={25} />
        </div>
      </div>
    </div>
  );
}

// Feedback Table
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

              <td className="p-4">
                {item.rollNumber || "N/A"}
              </td>

              <td className="p-4">
                {item.email || "N/A"}
              </td>

              <td className="p-4">
                {item.semester || "N/A"}
              </td>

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
                    onClick={() => onDelete(type, index)}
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

// Feedback Detail Item
function DetailItem({ label, value }) {
  return (
    <div className="bg-slate-50 rounded-lg p-3">
      <p className="text-xs text-slate-500 mb-1">{label}</p>
      <p className="text-sm font-semibold text-slate-800">
        {value || "N/A"}
      </p>
    </div>
  );
}

export default AdminDashboard;