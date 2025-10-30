// src/App.js
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./components/Login";
import Admin from "./pages/Admin";
import Driver from "./pages/Driver";
import CurricularStaff from "./pages/CurricularStaff";
import Student from "./pages/Student";
import ExtraCurricularStaff from "./pages/ExtraCurricularStaff";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/Curricularstaff" element={<CurricularStaff />} />
         <Route path="/student" element={<Student />} />
        <Route path="/ExtraCurricularstaff" element={<ExtraCurricularStaff />} />
        <Route path="/admin" element={<Admin />} />
        <Route path="/driver" element={<Driver />} />
        
      </Routes>
    </BrowserRouter>
  );
}
