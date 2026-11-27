import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import StudentLogin from "./pages/StudentLogin";
import StudentFeedback from "./pages/StudentFeedback";
import MyFeedback from "./pages/MyFeedback";
import ChangeMyFeedback from "./pages/ChangeMyFeedback";
import ParentsLogin from "./pages/ParentsLogin";
import ParentsFeedback from "./pages/ParentsFeedback";
import Viewparentsfeedback from "./pages/Viewparentsfeedback";
import ChangeParentFeedback from "./pages/ChangeParentsFeedback";
import AdminLogin from "./pages/AdminLogin";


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
        <Route path="/ChangeParentsFeedback" element={<ChangeParentFeedback/>} />
        <Route path="/AdminLogin" element={<AdminLogin/>} />

      </Routes>
    </BrowserRouter>
  );
}

export default App;

