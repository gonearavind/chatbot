import { useEffect, useRef } from "react";
import { collegeData } from "../data/collegeData";

interface MentorsSectionProps {
  onReachMentors?: () => void;
}

export default function MentorsSection({ onReachMentors }: MentorsSectionProps) {
  const sectionRef = useRef<HTMLElement>(null);
  const triggered = useRef(false);

  useEffect(() => {
    const handleScroll = () => {
      if (!onReachMentors || triggered.current || !sectionRef.current) return;
      const rect = sectionRef.current.getBoundingClientRect();
      if (rect.top < window.innerHeight && rect.bottom > 0) {
        triggered.current = true;
        onReachMentors();
      }
    };

    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, [onReachMentors]);

  return (
    <section id="leadership" ref={sectionRef} className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-maroon">
            Leadership
          </p>
          <h2 className="font-heading text-3xl font-bold text-gray-950 md:text-5xl">
            People named on official Sphoorthy pages
          </h2>
        </div>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-4">
          {collegeData.leadership.map((leader) => (
            <article key={leader.name} className="rounded-[1.75rem] border border-gray-100 bg-cream p-6 shadow-lg shadow-maroon/5">
              <div className="inline-flex rounded-full border border-maroon/20 px-3 py-1 text-xs font-semibold uppercase tracking-wider text-maroon">
                {leader.role}
              </div>
              <h3 className="mt-5 font-heading text-2xl font-semibold text-gray-950">{leader.name}</h3>
              <p className="mt-3 leading-7 text-gray-700">{leader.bio}</p>
              <p className="mt-4 text-sm text-gray-500">Focus: {leader.focus}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
