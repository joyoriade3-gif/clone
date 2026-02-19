import { BrowserRouter, Routes, Route } from "react-router-dom";
import LandingPage from "./pages/LandingPage";
import AdminLogin from "./pages/AdminLogin";
import StudentLogin from "./pages/StudentLogin";
import PublicDashboard from "./pages/PublicDashboard";
import React from 'react';
import AdminDashbord from "./pages/AdminDashbord";
import FullStackProgramTrack from "./pages/FullStackProgramTrack";
import StudentDasboard from "./pages/StudentDasboard";
import DigitalLiteracyProgramTrack from "./pages/DigitalLiteracyProgramTrack";



const App = () => {
  return (
    <div>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/AdminLogin" element={<AdminLogin />} />
          <Route path="/StudentLogin" element={<StudentLogin />} />
          <Route path="/PublicDashboard" element={<PublicDashboard />} />
          <Route path="/next-section" element={<AdminDashbord />} /> 
          <Route path="/students/frontend" element={<FullStackProgramTrack />} />
          <Route path="/StudentDashboard" element={<StudentDasboard />} />
          <Route path="/students/Digiral Marketing" element={<DigitalLiteracyProgramTrack />} />
        </Routes>
      </BrowserRouter>
    </div>
  );
}

export default App