import { Building2, ExternalLink, TrendingUp } from "lucide-react";
import { collegeData } from "../data/collegeData";

export default function HiringStatsSection() {
  return (
    <section id="placements" className="bg-cream py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-12 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-maroon">
              Placements
            </p>
            <h2 className="font-heading text-3xl font-bold text-gray-950 md:text-5xl">
              Year-wise offers published by SPHN
            </h2>
          </div>
          <a
            href={collegeData.links.yearWisePlacement}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-2 rounded-xl border border-maroon/20 bg-white px-5 py-3 font-semibold text-maroon transition-colors hover:bg-maroon hover:text-white"
          >
            Open official placement page
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1fr_0.9fr]">
          <div className="rounded-[2rem] bg-white p-7 shadow-xl shadow-maroon/5">
            <div className="mb-6 flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-maroon/10">
                <TrendingUp className="h-5 w-5 text-maroon" />
              </div>
              <div>
                <h3 className="font-heading text-2xl font-semibold text-gray-950">Official year-wise placement figures</h3>
                <p className="text-sm text-gray-500">Source: Year Wise Placement at SPHN</p>
              </div>
            </div>
            <div className="space-y-4">
              {collegeData.placements.yearWiseOffers.map((item) => (
                <div key={item.academicYear} className="rounded-2xl border border-gray-100 bg-cream p-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-lg font-semibold text-gray-900">{item.academicYear}</p>
                      <p className="text-sm text-gray-500">Academic Year</p>
                    </div>
                    <div className="text-right">
                      <p className="text-2xl font-bold text-maroon">{item.offers}</p>
                      <p className="text-sm text-gray-500">Total offers</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
            <p className="mt-5 text-sm leading-7 text-gray-600">
              Exact highest-package and average-package figures were not publicly available on the official pages referenced,
              so they are intentionally not shown here.
            </p>
          </div>

          <div className="space-y-6">
            <div className="rounded-[2rem] bg-white p-7 shadow-xl shadow-maroon/5">
              <div className="mb-5 flex items-center gap-3">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-maroon/10">
                  <Building2 className="h-5 w-5 text-maroon" />
                </div>
                <div>
                  <h3 className="font-heading text-2xl font-semibold text-gray-950">Recent recruiters from placement circulars</h3>
                  <p className="text-sm text-gray-500">Names visible on the official placement circulars page</p>
                </div>
              </div>
              <div className="flex flex-wrap gap-2">
                {collegeData.placements.recentRecruiters.map((company) => (
                  <span key={company} className="rounded-full border border-gray-200 px-3 py-1.5 text-sm text-gray-700">
                    {company}
                  </span>
                ))}
              </div>
            </div>

            <div className="rounded-[2rem] bg-gray-950 p-7 text-white">
              <h3 className="font-heading text-2xl font-semibold">Placement note</h3>
              <p className="mt-4 leading-8 text-white/80">
                {collegeData.placements.note}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
