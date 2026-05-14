import { academicCalendar } from "./academicCalendar";
import { collegeData } from "./collegeData";

export const siteConfig = {
  name: collegeData.identity.shortName,
  tagline: collegeData.identity.tagline,
  established: collegeData.identity.established,
};

export const images = {
  hero: "",
  campus1: "",
  campus2: "",
  collegeOutdoor: "",
  collegeClassroom: "",
  students: "",
  moreStudents: "",
  fest: "",
  universityFest: "",
  recruter1: "",
  recruter2: "",
  tech1: "",
  tech2: "",
  tech3: "",
  tech4: "",
  teacher1: "",
  teacher2: "",
  teacher3: "",
  teacher4: "",
};

export const navLinks = [
  { label: "Home", href: "/" },
  { label: "About", href: "#about" },
  { label: "Programs", href: "#courses" },
  { label: "Campus", href: "#campus" },
  { label: "Placements", href: "#placements" },
];

export const aboutContent = {
  title: `About ${collegeData.identity.name}`,
  subtitle: collegeData.identity.statusLine,
  description: collegeData.about.summary,
  highlights: collegeData.about.highlights,
};

export const achievementsContent = {
  stats: collegeData.overviewCards,
};

export const coursesContent = {
  btech: collegeData.academics.departments.map((department) => ({
    name: department.name,
    seats: department.intake ?? 0,
    avg: department.note,
  })),
  mtech: [
    { name: "SR24 regulations in effect from academic year 2024-25", seats: 4 },
    { name: "4-year B.Tech program under CBCS", seats: 8 },
    { name: "160 credits required for award of degree", seats: 160 },
  ],
  mba: {
    name: collegeData.admissions.fees.note,
    seats: 0,
    avg: "Official site",
  },
};

export const quotesContent = collegeData.identity.officialQuotes;

export const mentorsContent = collegeData.leadership.map((leader) => ({
  ...leader,
  image: "",
  teaches: leader.focus,
}));

export const campusFeatures = collegeData.campus.features.map((feature) => ({
  title: feature.title,
  desc: feature.description,
  image: "",
}));

export const topRecruiters = collegeData.placements.recentRecruiters;

export const deptPlacements = collegeData.placements.yearWiseOffers.map((year) => ({
  dept: year.academicYear,
  avg: year.offers,
  pct: year.progress,
}));

export const vapiFormContent = {
  courses: collegeData.academics.departments.map((department) => department.name),
  topics: ["Admissions", "Courses", "Academic Calendar", "Placements", "Hostel", "Contact Info", "Fees"],
};

export const contactInfo = collegeData.contact;

export const eventsGallery = collegeData.media.galleryCards.map((card) => ({
  title: card.title,
  image: "",
}));

export const calendarHighlights = academicCalendar.slice(0, 4);
