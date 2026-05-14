import { BookOpen, ExternalLink, GraduationCap } from "lucide-react";
import { collegeData } from "../data/collegeData";

export default function CoursesSection() {
  return (
    <section id="courses" className="bg-cream py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-maroon">
              Academics
            </p>
            <h2 className="font-heading text-3xl font-bold text-gray-950 md:text-5xl">
              Departments and programs listed on the official site
            </h2>
          </div>
          <a
            href={collegeData.links.coursesOffered}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-maroon/20 bg-white px-5 py-3 font-semibold text-maroon transition-colors hover:bg-maroon hover:text-white"
          >
            Open official courses page
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {collegeData.academics.departments.map((department) => (
            <div
              key={department.name}
              className="rounded-[1.75rem] border border-white/70 bg-white p-6 shadow-lg shadow-maroon/5 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="flex items-start justify-between gap-4">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-maroon/10">
                  <BookOpen className="h-5 w-5 text-maroon" />
                </div>
                <span className="rounded-full bg-cream px-3 py-1 text-xs font-semibold uppercase tracking-wider text-maroon">
                  {department.status}
                </span>
              </div>
              <h3 className="mt-5 font-heading text-2xl font-semibold text-gray-950">{department.name}</h3>
              <p className="mt-3 leading-7 text-gray-700">{department.note}</p>
              <div className="mt-5 flex flex-wrap gap-2">
                {department.intake ? (
                  <span className="rounded-full border border-gray-200 px-3 py-1 text-sm text-gray-600">
                    Intake: {department.intake}
                  </span>
                ) : null}
                {department.since ? (
                  <span className="rounded-full border border-gray-200 px-3 py-1 text-sm text-gray-600">
                    Since: {department.since}
                  </span>
                ) : null}
              </div>
            </div>
          ))}
        </div>

        <div id="admissions" className="mt-12 rounded-[2rem] border border-maroon/10 bg-white p-8 shadow-xl shadow-maroon/5">
          <div className="flex items-start gap-3">
            <GraduationCap className="mt-1 h-6 w-6 text-maroon" />
            <div>
              <h3 className="font-heading text-2xl font-semibold text-gray-950">Admissions and eligibility</h3>
              <ul className="mt-4 space-y-3 text-gray-700">
                {collegeData.admissions.process.map((step) => (
                  <li key={step}>• {step}</li>
                ))}
              </ul>
              <p className="mt-4 rounded-2xl bg-cream px-4 py-3 text-sm text-gray-700">
                {collegeData.admissions.fees.note}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
