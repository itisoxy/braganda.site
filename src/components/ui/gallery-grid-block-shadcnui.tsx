"use client";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { AnimatePresence, motion } from "framer-motion";
import { ChevronLeft, ChevronRight, Grid, X, ZoomIn } from "lucide-react";
import { KeyboardEvent, useState } from "react";

const galleryImages = [
  {
    id: 1,
    url: "/69aee3e994b44067e140710c_bc conversionss.png",
    title: "BC Conversions",
    category: "Web Dev",
  },
  {
    id: 2,
    url: "/69b4849e5d802ffef008f600_aethetics central 1.png",
    title: "Aesthetics Central",
    category: "Web Dev",
  },
  {
    id: 3,
    url: "/69b48515ca5297bb0b5553f1_luxe cosmetics.png",
    title: "Luxe Cosmetics",
    category: "Branding",
  },
  {
    id: 4,
    url: "/69b485cdaa92daf38f7d7ade_d botox web page.png",
    title: "D Botox",
    category: "Web Dev",
  },
  {
    id: 5,
    url: "/69b48e9185d1b4890e8520b8_abby dental export.png",
    title: "Abby Dental",
    category: "Web Dev",
  },
  {
    id: 6,
    url: "/69b48fb61b04ddcdfafbff29_downton dentistry website.png",
    title: "Downton Dentistry",
    category: "Web Dev",
  },
  {
    id: 7,
    url: "/67c8f8a9f7fedc9309077f1b_hone.png",
    title: "Hone",
    category: "Web Dev",
  },
  {
    id: 8,
    url: "/67c8f8be91add72164c93110_trailquest.png",
    title: "TrailQuest",
    category: "Web Dev",
  },
  {
    id: 9,
    url: "/67cf28a78383e089a8213506_dashboard.png",
    title: "Analytics Dashboard",
    category: "Strategy",
  },
];

export function GalleryGridBlock() {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [filter, setFilter] = useState<string>("All");

  const categories = ["All", ...Array.from(new Set(galleryImages.map((img) => img.category)))];

  const filteredImages =
    filter === "All" ? galleryImages : galleryImages.filter((img) => img.category === filter);

  const handleNext = () => {
    if (selectedImage !== null) {
      const currentIndex = galleryImages.findIndex((img) => img.id === selectedImage);
      const nextIndex = (currentIndex + 1) % galleryImages.length;
      setSelectedImage(galleryImages[nextIndex].id);
    }
  };

  const handlePrev = () => {
    if (selectedImage !== null) {
      const currentIndex = galleryImages.findIndex((img) => img.id === selectedImage);
      const prevIndex = (currentIndex - 1 + galleryImages.length) % galleryImages.length;
      setSelectedImage(galleryImages[prevIndex].id);
    }
  };

  const selectedImageData = galleryImages.find((img) => img.id === selectedImage);

  const handleCardKeyDown = (event: KeyboardEvent<HTMLDivElement>, imageId: number) => {
    if (event.key === "Enter" || event.key === " ") {
      event.preventDefault();
      setSelectedImage(imageId);
    }
  };

  return (
    <section className="w-full bg-background px-4 py-16" aria-labelledby="gallery-heading">
      <div className="mx-auto max-w-[1280px]">
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="mb-12 text-center"
        >
          <span className="label-text mb-4 inline-block">Portfolio</span>
          <h2 id="gallery-heading" className="font-heading font-bold text-4xl uppercase tracking-tight text-[#1B1B1B] mt-2 mb-4">
            Our Work
          </h2>
          <p className="mx-auto max-w-2xl text-[#737373] font-body">
            A selection of websites, campaigns and digital ecosystems we&apos;ve built for ambitious brands.
          </p>
        </motion.div>

        {/* Filter Buttons */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="mb-8 flex flex-wrap justify-center gap-2"
        >
          {categories.map((category) => (
            <button
              key={category}
              onClick={() => setFilter(category)}
              className={`px-4 py-2 text-xs font-heading font-bold uppercase tracking-[1.4px] border transition-colors ${
                filter === category
                  ? "bg-[#B12500] text-white border-[#B12500]"
                  : "bg-transparent text-[#1B1B1B] border-[#E5E5E5] hover:border-[#B12500] hover:text-[#B12500]"
              }`}
            >
              {category}
            </button>
          ))}
        </motion.div>

        {/* Gallery Grid */}
        <motion.div layout className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <AnimatePresence mode="popLayout">
            {filteredImages.map((image, index) => (
              <motion.div
                key={image.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                <div
                  className="group relative cursor-pointer overflow-hidden border border-[#E5E5E5] hover:border-[#B12500] transition-all hover:shadow-xl"
                  onClick={() => setSelectedImage(image.id)}
                  onKeyDown={(event) => handleCardKeyDown(event, image.id)}
                  role="button"
                  tabIndex={0}
                  aria-label={`View ${image.title}`}
                >
                  <div className="relative aspect-square overflow-hidden">
                    <motion.img
                      src={image.url}
                      alt={image.title}
                      className="h-full w-full object-cover"
                      whileHover={{ scale: 1.05 }}
                      transition={{ duration: 0.4 }}
                    />
                    <motion.div
                      initial={{ opacity: 0 }}
                      whileHover={{ opacity: 1 }}
                      transition={{ duration: 0.2 }}
                      className="absolute inset-0 flex flex-col items-center justify-center bg-black/70"
                    >
                      <ZoomIn className="mb-2 h-8 w-8 text-white" />
                      <h3 className="mb-1 font-heading font-bold text-lg uppercase text-white">{image.title}</h3>
                      <span className="text-xs font-body bg-[#B12500] text-white px-3 py-1">{image.category}</span>
                    </motion.div>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

        {/* Lightbox */}
        <AnimatePresence>
          {selectedImage !== null && selectedImageData && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4"
              onClick={() => setSelectedImage(null)}
            >
              <motion.div
                initial={{ scale: 0.8, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.8, opacity: 0 }}
                transition={{ type: "spring", damping: 25, stiffness: 300 }}
                onClick={(e) => e.stopPropagation()}
                className="relative max-h-[90vh] max-w-5xl"
              >
                <button
                  className="absolute -right-12 top-0 text-white/60 hover:text-white p-2"
                  onClick={() => setSelectedImage(null)}
                  aria-label="Close"
                >
                  <X className="h-6 w-6" />
                </button>
                <button
                  className="absolute left-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white p-2"
                  onClick={(e) => { e.stopPropagation(); handlePrev(); }}
                  aria-label="Previous"
                >
                  <ChevronLeft className="h-8 w-8" />
                </button>
                <button
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-white/60 hover:text-white p-2"
                  onClick={(e) => { e.stopPropagation(); handleNext(); }}
                  aria-label="Next"
                >
                  <ChevronRight className="h-8 w-8" />
                </button>
                <motion.img
                  key={selectedImage}
                  src={selectedImageData.url}
                  alt={selectedImageData.title}
                  className="max-h-[80vh] w-auto"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ duration: 0.2 }}
                />
                <div className="mt-4 text-center text-white">
                  <h3 className="font-heading font-bold text-xl uppercase">{selectedImageData.title}</h3>
                  <span className="text-xs font-body bg-[#B12500] text-white px-3 py-1 mt-2 inline-block">
                    {selectedImageData.category}
                  </span>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
