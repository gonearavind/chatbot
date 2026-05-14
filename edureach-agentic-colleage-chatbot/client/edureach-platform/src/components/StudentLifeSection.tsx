import { collegeData } from "../data/collegeData";

export default function StudentLifeSection() {
  return (
    <section id="campus" className="bg-white py-20">
      <div className="mx-auto max-w-7xl px-4 md:px-6">
        <div className="mb-12 max-w-3xl">
          <p className="mb-3 text-sm font-semibold uppercase tracking-[0.22em] text-maroon">
            Campus and Student Life
          </p>
          <h2 className="font-heading text-3xl font-bold text-gray-950 md:text-5xl">
            Facilities and campus details described on the official site
          </h2>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {collegeData.campus.features.map((feature) => (
            <div key={feature.title} className="rounded-[1.75rem] border border-gray-100 bg-cream p-6 shadow-lg shadow-maroon/5">
              <p className="text-sm font-semibold uppercase tracking-[0.2em] text-maroon">{feature.category}</p>
              <h3 className="mt-3 font-heading text-2xl font-semibold text-gray-950">{feature.title}</h3>
              <p className="mt-3 leading-7 text-gray-700">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
