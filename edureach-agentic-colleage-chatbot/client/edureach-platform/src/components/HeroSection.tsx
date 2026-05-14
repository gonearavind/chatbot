import { useMemo, useState } from "react";
import { Link } from "react-router-dom";
import { ArrowRight, CalendarDays, Download, Search } from "lucide-react";
import { collegeData } from "../data/collegeData";

const searchTargets = [
  { label: "Courses & Departments", keywords: ["course", "courses", "department", "departments", "cse", "aiml", "data science", "cyber"], href: "#courses" },
  { label: "Admissions Process", keywords: ["admission", "admissions", "apply", "eapcet", "eligibility", "category"], href: "#admissions" },
  { label: "Academic Calendar", keywords: ["calendar", "academic calendar", "semester", "mid exam"], href: "/academic-calendar" },
  { label: "Placements", keywords: ["placement", "placements", "offers", "recruiters"], href: "#placements" },
  { label: "Hostel & Campus", keywords: ["hostel", "campus", "cafeteria", "library"], href: "#campus" },
  { label: "Contact", keywords: ["contact", "phone", "email", "location"], href: "#contact" },
];

export default function HeroSection() {
  const [query, setQuery] = useState("");

  const suggestion = useMemo(() => {
    const normalized = query.trim().toLowerCase();
    if (!normalized) return null;
    return searchTargets.find((target) => target.keywords.some((keyword) => normalized.includes(keyword))) ?? null;
  }, [query]);

  return (
    <section
      id="hero"
      className="relative overflow-hidden border-b border-amber-100 bg-[radial-gradient(circle_at_top,_rgba(123,30,43,0.12),_transparent_40%),linear-gradient(180deg,_#fff8f5_0%,_#ffffff_58%,_#faf7f5_100%)]"
    >
      <div className="mx-auto grid max-w-7xl gap-12 px-4 py-20 md:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:py-24">
        <div>
          <div className="mb-6 flex flex-wrap gap-2">
            {collegeData.heroBadges.map((badge) => (
              <span key={badge} className="rounded-full border border-maroon/15 bg-white px-3 py-1 text-sm font-semibold text-maroon shadow-sm">
                {badge}
              </span>
            ))}
          </div>

          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.25em] text-maroon/80">
            Nadargul, Hyderabad
          </p>
          <h1 className="max-w-4xl font-heading text-4xl font-bold leading-tight text-gray-950 md:text-6xl">
            {collegeData.identity.name}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 text-gray-700 md:text-xl">
            {collegeData.about.summary}
          </p>

          <div className="mt-8 grid gap-4 rounded-3xl border border-maroon/10 bg-white/90 p-4 shadow-xl shadow-maroon/5 sm:grid-cols-[1fr_auto]">
            <label className="flex items-center gap-3 rounded-2xl border border-transparent bg-cream px-4 py-3 focus-within:border-maroon/30">
              <Search className="h-5 w-5 text-maroon" />
              <input
                type="text"
                value={query}
                onChange={(event) => setQuery(event.target.value)}
                placeholder="Search courses, admissions, placements, hostel..."
                className="w-full bg-transparent text-sm text-gray-700 outline-none placeholder:text-gray-400"
              />
            </label>
            {suggestion ? (
              suggestion.href.startsWith("/") ? (
                <Link
                  to={suggestion.href}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-maroon px-5 py-3 font-semibold text-white transition-colors hover:bg-maroon-dark"
                >
                  Open {suggestion.label}
                  <ArrowRight className="h-4 w-4" />
                </Link>
              ) : (
                <a
                  href={suggestion.href}
                  className="inline-flex items-center justify-center gap-2 rounded-2xl bg-maroon px-5 py-3 font-semibold text-white transition-colors hover:bg-maroon-dark"
                >
                  Go to {suggestion.label}
                  <ArrowRight className="h-4 w-4" />
                </a>
              )
            ) : (
              <a
                href="#admissions"
                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-maroon px-5 py-3 font-semibold text-white transition-colors hover:bg-maroon-dark"
              >
                Explore Official Info
                <ArrowRight className="h-4 w-4" />
              </a>
            )}
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={collegeData.links.brochure}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-maroon px-6 py-3 font-semibold text-white transition-colors hover:bg-maroon-dark"
            >
              <Download className="h-4 w-4" />
              Download Brochure
            </a>
            <Link
              to="/academic-calendar"
              className="inline-flex items-center gap-2 rounded-xl border border-maroon/20 bg-white px-6 py-3 font-semibold text-maroon transition-colors hover:border-maroon hover:bg-maroon/5"
            >
              <CalendarDays className="h-4 w-4" />
              View Academic Calendar
            </Link>
          </div>
        </div>

        <div className="rounded-[2rem] border border-maroon/10 bg-white p-6 shadow-2xl shadow-maroon/5">
          <div className="grid gap-4 md:grid-cols-2">
            {collegeData.overviewCards.map((card) => (
              <div key={card.label} className="rounded-2xl border border-gray-100 bg-cream px-4 py-5">
                <p className="text-2xl font-bold text-maroon">{card.value}</p>
                <p className="mt-1 text-sm text-gray-600">{card.label}</p>
              </div>
            ))}
          </div>

          <div className="mt-6 rounded-2xl bg-gray-950 p-5 text-white">
            <p className="text-sm uppercase tracking-[0.2em] text-amber-300">Official Contact</p>
            <p className="mt-3 text-lg font-semibold">{collegeData.contact.phone}</p>
            <p className="text-sm text-white/75">{collegeData.contact.general}</p>
            <p className="mt-3 text-sm leading-6 text-white/80">{collegeData.contact.address}</p>
            <p className="mt-4 text-sm text-white/75">{collegeData.admissions.supportHours}</p>
          </div>
        </div>
      </div>
    </section>
  );
}
