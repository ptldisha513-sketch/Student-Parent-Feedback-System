import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "./pages/home";
import StudentLogin from "./pages/StudentLogin";
import StudentFeedback from "./pages/StudentFeedback";
import MyFeedback from "./pages/MyFeedback";
import ChangeMyFeedback from "./pages/ChangeMyFeedback";
import ParentsLogin from "./pages/ParentsLogin";
import ParentsFeedback from "./pages/ParentsFeedback";
import MyParentsFeedback from "./pages/MyparentsFeedback";
import ChangeParentsFeedback from "./pages/ChangeParentsFeedback";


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
        <Route path="/MyParentsFeedback" element={<MyParentsFeedback/>}/>
         <Route path="/ChangeParentsFeedback" element={<ChangeParentsFeedback/>} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;

