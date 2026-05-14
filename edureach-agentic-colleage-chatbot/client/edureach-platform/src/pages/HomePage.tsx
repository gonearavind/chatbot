import { useState } from "react";
import AboutSection from "../components/AboutSection";
import AchievementsSection from "../components/AchievementsSection";
import CollegeGallery from "../components/CollegeGallery";
import CounselorCTA from "../components/CounselorCTA";
import CoursesSection from "../components/CoursesSection";
import Footer from "../components/Footer";
import HeroSection from "../components/HeroSection";
import HiringStatsSection from "../components/HiringStatsSection";
import MentorsSection from "../components/MentorsSection";
import OfficialVideosSection from "../components/OfficialVideosSection";
import QuotesSection from "../components/QuotesSection";
import StudentLifeSection from "../components/StudentLifeSection";
import CallPopup from "../components/CallPopup";
import AcademicCalendar from "./AcademicCalendar";

export default function HomePage() {
  const [showCallPopup, setShowCallPopup] = useState(false);

  return (
    <div>
      <HeroSection />
      <AboutSection />
      <AchievementsSection />
      <CoursesSection />
      <AcademicCalendar embedded />
      <QuotesSection />
      <MentorsSection />
      <StudentLifeSection />
      <CollegeGallery />
      <OfficialVideosSection />
      <HiringStatsSection />
      <CounselorCTA onOpenCall={() => setShowCallPopup(true)} />
      <Footer />
      <CallPopup open={showCallPopup} onClose={() => setShowCallPopup(false)} />
    </div>
  );
}
