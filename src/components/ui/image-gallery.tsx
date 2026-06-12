"use client";

export default function ImageGallery() {
  const images = [
    "/portfolio-bc-conversions.png",
    "/portfolio-aesthetics-central.png",
    "/portfolio-luxe-cosmetics.png",
    "/portfolio-d-botox.png",
    "/portfolio-abby-dental.png",
    "/portfolio-downton-dentistry.png",
  ];

  return (
    <section className="w-full py-16 px-6">
      <div className="max-w-[1280px] mx-auto">
        <div className="flex items-center gap-2 h-[400px] w-full">
          {images.map((src, idx) => (
            <div
              key={idx}
              className="relative flex-grow transition-all w-20 rounded-none overflow-hidden h-[400px] duration-500 hover:flex-[4]"
              style={{ flexBasis: "80px", transition: "flex 0.5s ease" }}
            >
              <img
                className="h-full w-full object-cover object-center"
                src={src}
                alt={`Portfolio work ${idx + 1}`}
              />
              <div className="absolute inset-0 bg-black/20 hover:bg-transparent transition-colors" />
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
