import { Routes, Route } from "react-router-dom";
import Login from "./pages/loginPage/components/Login";
import CompanyProfile from "./pages/recruiter_page/Profile_page/CompanyProfile";
import Recruiter from "./pages/recruiter_page/Recruiter";
import Student from "./pages/student_page/student";
import SignRecruiter from "./pages/SignUp_Page/SignRecruiter";
import ThankYouRedirect from "./pages/SignUp_Page/ThankYouRedirect";

function App() {
  return (
    <Routes>
      <Route path="/" element={<Login />} />
      <Route path="/CompanyProfile" element={<CompanyProfile />} />
      <Route path="/RecruiterHome" element={<Recruiter />} />
      <Route path="/StudentHome" element={<Student />} />
      <Route path="/signup" element={<SignRecruiter />} />
      <Route path="/thankyou" element={<ThankYouRedirect />} />
    </Routes>
  );
}

export default App;
