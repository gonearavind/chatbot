import { eventsGallery } from "../data/content";

const EventsGallery = () => (
  <section className="bg-white py-20">
    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
      <div className="mb-12 text-center">
        <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-[#7B1E2B]">Life at Sphoorthy</p>
        <h2 className="text-3xl font-bold text-gray-900 lg:text-4xl">Events & Highlights</h2>
      </div>
      <div className="grid grid-cols-2 gap-3 md:grid-cols-4">
        {eventsGallery.map((item: { title: string; image: string }) => (
          <div key={item.title} className="group relative aspect-square overflow-hidden rounded-lg">
            <img src={item.image} alt={item.title} className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" />
            <div className="absolute inset-0 flex items-end bg-black/0 transition-colors duration-300 group-hover:bg-black/50">
              <p className="translate-y-full p-3 text-sm font-medium text-white transition-transform duration-300 group-hover:translate-y-0">
                {item.title}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  </section>
);

export default EventsGallery;
