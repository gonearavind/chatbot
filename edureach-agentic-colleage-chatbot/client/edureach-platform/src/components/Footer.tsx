import { Download, ExternalLink, GraduationCap, Mail, MapPin, Phone } from "lucide-react";
import { collegeData } from "../data/collegeData";

export default function Footer() {
  return (
    <footer id="contact" className="bg-gray-950 pb-8 pt-16 text-white">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="grid gap-10 lg:grid-cols-[1.1fr_0.9fr_0.9fr_1fr]">
          <div>
            <div className="mb-4 flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-2xl bg-maroon text-white">
                <GraduationCap className="h-5 w-5" />
              </div>
              <div>
                <p className="font-heading text-2xl font-bold">{collegeData.identity.name}</p>
                <p className="text-xs uppercase tracking-[0.22em] text-amber-300">{collegeData.identity.statusLine}</p>
              </div>
            </div>
            <p className="max-w-sm leading-7 text-white/75">
              {collegeData.identity.officialQuotes[0].text}
            </p>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-xl font-semibold">Quick Links</h4>
            <div className="space-y-3 text-sm text-white/75">
              <a href="/#about" className="block transition-colors hover:text-amber-300">About</a>
              <a href="/#courses" className="block transition-colors hover:text-amber-300">Programs</a>
              <a href="/#campus" className="block transition-colors hover:text-amber-300">Campus</a>
              <a href="/#placements" className="block transition-colors hover:text-amber-300">Placements</a>
              <a href="/academic-calendar" className="block transition-colors hover:text-amber-300">Academic Calendar</a>
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-xl font-semibold">Official Resources</h4>
            <div className="space-y-3 text-sm text-white/75">
              <a href={collegeData.links.admissions} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 transition-colors hover:text-amber-300">
                Admissions Procedure
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
              <a href={collegeData.links.yearWisePlacement} target="_blank" rel="noreferrer" className="block transition-colors hover:text-amber-300">
                Year-wise Placement
              </a>
              <a href={collegeData.links.examFees} target="_blank" rel="noreferrer" className="block transition-colors hover:text-amber-300">
                Exam Registration & Fee Payment
              </a>
              <a
                href={collegeData.links.brochure}
                target="_blank"
                rel="noreferrer"
                className="inline-flex items-center gap-2 rounded-xl border border-white/10 px-4 py-2 text-white transition-colors hover:border-amber-300 hover:text-amber-300"
              >
                <Download className="h-4 w-4" />
                Download Brochure
              </a>
            </div>
          </div>

          <div>
            <h4 className="mb-4 font-heading text-xl font-semibold">Contact</h4>
            <div className="space-y-4 text-sm text-white/75">
              <p className="flex items-start gap-3">
                <Mail className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-300" />
                <span>{collegeData.contact.email}</span>
              </p>
              <p className="flex items-start gap-3">
                <Phone className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-300" />
                <span>{collegeData.contact.phone}<br />{collegeData.contact.general}</span>
              </p>
              <p className="flex items-start gap-3">
                <MapPin className="mt-0.5 h-4 w-4 flex-shrink-0 text-amber-300" />
                <span>{collegeData.contact.address}</span>
              </p>
              <p className="rounded-2xl bg-white/5 px-4 py-3 text-white/80">
                {collegeData.admissions.supportHours}
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 border-t border-white/10 pt-6 text-sm text-white/45">
          © 2026 Sphoorthy Engineering College. Content in this demo is sourced from the official website and linked official documents.
        </div>
      </div>
    </footer>
  );
}
