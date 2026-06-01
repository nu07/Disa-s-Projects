"use client";

import { useState } from "react";
import Image from "next/image";
import { gallery } from "@/data";

export default function Gallery() {
  const [selected, setSelected] = useState(null);

  return (
    <section id="gallery" className="px-4 py-20 w-full max-w-5xl mx-auto">
      <h2 className="font-serif text-3xl text-warm-brown text-center mb-12">
        Gallery
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
        {gallery.map((item) => (
          <button
            key={item.id}
            onClick={() => setSelected(item)}
            className="relative aspect-[3/4] rounded-2xl overflow-hidden group cursor-pointer"
          >
            <Image
              src={item.src}
              alt={item.alt}
              fill
              className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
              loading="eager"
              // className="object-cover transition-transform duration-500 group-hover:scale-105"
              // sizes="(max-width: 768px) 50vw, 33vw"
              unoptimized
            />
            <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
          </button>
        ))}
      </div>

      {selected && (
        <div
          className="fixed inset-0 z-50 bg-black/70 flex items-center justify-center p-4"
          onClick={() => setSelected(null)}
        >
          <div
            className="relative max-w-5xl w-full max-h-[90vh] rounded-2xl overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            <Image
              src={selected.src}
              alt={selected.alt}
              width={1200}
              height={1600}
              className="w-full h-auto object-contain max-h-[85vh]"
              preload
              unoptimized
            />
            <button
              onClick={() => setSelected(null)}
              className="absolute top-4 right-4 p-2 bg-white/20 backdrop-blur-sm rounded-full text-white hover:bg-white/40 transition-colors"
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-6 h-6" strokeWidth="2">
                <path d="M18 6 6 18M6 6l12 12" />
              </svg>
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
