import { BookOpen, Building2, ExternalLink, Home, Newspaper, Utensils } from "lucide-react";
import { collegeData } from "../data/collegeData";

const icons = [Building2, Home, BookOpen, Newspaper, Building2, Utensils];

export default function CollegeGallery() {
  return (
    <section className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-maroon">
            Gallery Links
          </p>
          <h2 className="font-heading text-3xl font-bold text-gray-950 md:text-5xl">
            Official campus, facilities, and admissions pages
          </h2>
          <p className="mt-4 text-lg leading-8 text-gray-700">
            The official pages referenced below are used instead of stock imagery so the content stays accurate.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {collegeData.media.galleryCards.map((card, index) => {
            const Icon = icons[index % icons.length];
            return (
              <a
                key={card.title}
                href={card.url}
                target="_blank"
                rel="noreferrer"
                className="group rounded-[1.75rem] border border-gray-100 bg-cream p-6 shadow-lg shadow-maroon/5 transition-transform duration-300 hover:-translate-y-1"
              >
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl bg-maroon/10">
                  <Icon className="h-6 w-6 text-maroon" />
                </div>
                <h3 className="mt-5 font-heading text-2xl font-semibold text-gray-950">{card.title}</h3>
                <p className="mt-3 leading-7 text-gray-700">{card.description}</p>
                <div className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-maroon">
                  Open official page
                  <ExternalLink className="h-4 w-4 transition-transform group-hover:translate-x-0.5" />
                </div>
              </a>
            );
          })}
        </div>
      </div>
    </section>
  );
}
