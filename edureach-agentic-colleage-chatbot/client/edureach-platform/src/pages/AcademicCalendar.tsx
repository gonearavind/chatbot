import { Link } from "react-router-dom";
import { CalendarDays, ExternalLink } from "lucide-react";
import { academicCalendar } from "../data/academicCalendar";
import { collegeData } from "../data/collegeData";

interface AcademicCalendarProps {
  embedded?: boolean;
}

export default function AcademicCalendar({ embedded = false }: AcademicCalendarProps) {
  const entries = embedded ? academicCalendar.slice(0, 6) : academicCalendar;

  return (
    <section className={embedded ? "bg-white py-20" : "min-h-screen bg-white py-16"}>
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-10 flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-maroon">
              Academic Calendar
            </p>
            <h1 className={`${embedded ? "text-3xl md:text-5xl" : "text-4xl md:text-6xl"} font-heading font-bold text-gray-950`}>
              Official A.Y. 2024-2025 calendar highlights
            </h1>
            <p className="mt-4 text-lg leading-8 text-gray-700">
              Timeline below is taken from the official academic calendar PDF published on the Sphoorthy Engineering College website.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <a
              href={collegeData.links.academicCalendarPdf}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-maroon px-5 py-3 font-semibold text-white transition-colors hover:bg-maroon-dark"
            >
              <ExternalLink className="h-4 w-4" />
              Open official PDF
            </a>
            {embedded ? (
              <Link
                to="/academic-calendar"
                className="inline-flex items-center gap-2 rounded-xl border border-maroon/20 bg-white px-5 py-3 font-semibold text-maroon transition-colors hover:border-maroon hover:bg-maroon/5"
              >
                <CalendarDays className="h-4 w-4" />
                View full page
              </Link>
            ) : null}
          </div>
        </div>

        <div className="overflow-hidden rounded-[2rem] border border-gray-100 shadow-xl shadow-maroon/5">
          <div className="overflow-x-auto bg-white">
            <table className="min-w-full border-collapse">
              <thead className="bg-cream">
                <tr>
                  <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-[0.18em] text-maroon">Period</th>
                  <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-[0.18em] text-maroon">Event</th>
                  <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-[0.18em] text-maroon">Details</th>
                </tr>
              </thead>
              <tbody>
                {entries.map((entry) => (
                  <tr key={entry.id} className="border-t border-gray-100 align-top">
                    <td className="px-5 py-4 text-sm font-semibold text-gray-900">{entry.period}</td>
                    <td className="px-5 py-4 text-sm text-gray-900">{entry.event}</td>
                    <td className="px-5 py-4 text-sm leading-7 text-gray-600">{entry.details}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </section>
  );
}
