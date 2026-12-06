import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/Home";
import StudentLogin from "./pages/StudentLogin";
import StudentFeedback from "./pages/StudentFeedback";
import MyFeedback from "./pages/MyFeedback";
import ChangeMyFeedback from "./pages/ChangeMyFeedback";
import ParentsLogin from "./pages/ParentsLogin";
import ParentsFeedback from "./pages/ParentsFeedback";
import Viewparentsfeedback from "./pages/Viewparentsfeedback";
import ChangeParentFeedback from "./pages/ChangeParentFeedback";
import AdminLogin from "./pages/AdminLogin";
import AdminDashboard from "./pages/AdminDashboard";
import UserDashboard from "./pages/UserDashboard";



function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home/>} />
        <Route path="/StudentLogin" element={<StudentLogin/>} />
        <Route path="/StudentFeedback" element={<StudentFeedback/>} />
        <Route path="/MyFeedback" element={<MyFeedback/>} />
        <Route path="/ChangeMyFeedback" element={<ChangeMyFeedback/>} />
        <Route path="/ParentsLogin" element={<ParentsLogin/>} />
        <Route path="/ParentsFeedback" element={<ParentsFeedback/>} />
        <Route path="/Viewparentsfeedback" element={<Viewparentsfeedback/>} />
        <Route path="/ChangeParentFeedback" element={<ChangeParentFeedback/>} />
        <Route path="/AdminLogin" element={<AdminLogin/>} />
        <Route path="/AdminDashboard" element={<AdminDashboard />} />
        <Route path="/UserDashboard" element={<UserDashboard/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

