import { ExternalLink, PlayCircle } from "lucide-react";
import { collegeData } from "../data/collegeData";

export default function OfficialVideosSection() {
  return (
    <section className="bg-cream py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-maroon">
            Official Media
          </p>
          <h2 className="font-heading text-3xl font-bold text-gray-950 md:text-5xl">
            Official video and media entry points
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-700">
            Publicly accessible video URLs were not clearly listed on the official pages referenced, so this section links to official media entry points instead of embedding unofficial content.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {collegeData.media.videoCards.map((card) => (
            <a
              key={card.title}
              href={card.url}
              target="_blank"
              rel="noreferrer"
              className="rounded-[1.75rem] border border-gray-100 bg-white p-6 shadow-lg shadow-maroon/5 transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-maroon/10">
                  <PlayCircle className="h-6 w-6 text-maroon" />
                </div>
                <div>
                  <h3 className="font-heading text-2xl font-semibold text-gray-950">{card.title}</h3>
                </div>
              </div>
              <p className="mt-4 leading-7 text-gray-700">{card.description}</p>
              <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-maroon">
                Open official link
                <ExternalLink className="h-4 w-4" />
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
