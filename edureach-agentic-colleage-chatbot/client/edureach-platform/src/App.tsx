import { Navigate, Route, Routes } from "react-router-dom";
import type { ReactNode } from "react";
import Navbar from "./components/Navbar";
import FloatingChatButton from "./components/FloatingChatButton";
import HomePage from "./pages/HomePage";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import AcademicCalendar from "./pages/AcademicCalendar";

function WithNavbar({ children }: { children: ReactNode }) {
  return (
    <>
      <Navbar />
      {children}
    </>
  );
}

export default function App() {
  return (
    <>
      <Routes>
        <Route path="/" element={<WithNavbar><HomePage /></WithNavbar>} />
        <Route path="/academic-calendar" element={<WithNavbar><AcademicCalendar /></WithNavbar>} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>

      <FloatingChatButton />
    </>
  );
}
