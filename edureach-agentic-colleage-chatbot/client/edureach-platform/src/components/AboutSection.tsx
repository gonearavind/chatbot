import { ExternalLink, MapPin, ShieldCheck } from "lucide-react";
import { collegeData } from "../data/collegeData";

export default function AboutSection() {
  return (
    <section id="about" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-maroon">
            About the Institution
          </p>
          <h2 className="font-heading text-3xl font-bold text-gray-950 md:text-5xl">
            Official profile of {collegeData.identity.name}
          </h2>
          <p className="mt-5 text-lg leading-8 text-gray-700">
            {collegeData.about.summary}
          </p>
        </div>

        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="rounded-[2rem] border border-maroon/10 bg-[linear-gradient(180deg,_#fff9f7_0%,_#ffffff_100%)] p-8 shadow-xl shadow-maroon/5">
            <div className="grid gap-4 md:grid-cols-2">
              {collegeData.about.highlights.map((item) => (
                <div key={item.label} className="rounded-2xl border border-white bg-white p-5 shadow-sm">
                  <p className="text-3xl font-bold text-maroon">{item.value}</p>
                  <p className="mt-2 text-sm text-gray-600">{item.label}</p>
                </div>
              ))}
            </div>
            <div className="mt-6 rounded-2xl bg-maroon px-6 py-5 text-white">
              <p className="font-heading text-2xl font-semibold">{collegeData.identity.officialQuotes[0].text}</p>
              <p className="mt-3 text-sm text-white/80">{collegeData.identity.officialQuotes[0].author}</p>
            </div>
          </div>

          <div className="space-y-4">
            <div className="rounded-[2rem] border border-gray-100 bg-gray-50 p-6">
              <div className="flex items-start gap-3">
                <MapPin className="mt-1 h-5 w-5 text-maroon" />
                <div>
                  <h3 className="font-heading text-2xl font-semibold text-gray-950">Location</h3>
                  <p className="mt-2 leading-7 text-gray-700">{collegeData.contact.address}</p>
                </div>
              </div>
            </div>

            <div className="rounded-[2rem] border border-gray-100 bg-gray-50 p-6">
              <div className="flex items-start gap-3">
                <ShieldCheck className="mt-1 h-5 w-5 text-maroon" />
                <div>
                  <h3 className="font-heading text-2xl font-semibold text-gray-950">Recognition</h3>
                  <ul className="mt-3 space-y-2 text-gray-700">
                    {collegeData.identity.recognition.map((item) => (
                      <li key={item}>• {item}</li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            <a
              href={collegeData.links.website}
              target="_blank"
              rel="noreferrer"
              className="flex items-center justify-between rounded-[2rem] border border-maroon/15 bg-white px-6 py-5 text-gray-900 transition-colors hover:bg-cream"
            >
              <div>
                <p className="text-sm uppercase tracking-[0.2em] text-maroon">Official Website</p>
                <p className="mt-2 font-semibold">{collegeData.links.website}</p>
              </div>
              <ExternalLink className="h-5 w-5 text-maroon" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
