"use client";

import { useState } from "react";
import { socialLinks } from "@/data";

const icons = {
  tiktok: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.9 2.89 2.89 0 0 1-2.88-2.89 2.89 2.89 0 0 1 2.88-2.89c.28 0 .54.04.79.1V9.74a6.36 6.36 0 0 0-.79-.05A6.33 6.33 0 0 0 2.1 15.97a6.34 6.34 0 0 0 6.38 6.28 6.33 6.33 0 0 0 6.33-6.33v-7a4.83 4.83 0 0 0 3.77 1.76v-3Z" />
    </svg>
  ),
  instagram: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069zM12 0C8.741 0 8.333.014 7.053.072 2.695.272.273 2.69.073 7.052.014 8.333 0 8.741 0 12c0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98C8.333 23.986 8.741 24 12 24c3.259 0 3.668-.014 4.948-.072 4.354-.2 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98C15.668.014 15.259 0 12 0zm0 5.838a6.162 6.162 0 1 0 0 12.324 6.162 6.162 0 0 0 0-12.324zM12 16a4 4 0 1 1 0-8 4 4 0 0 1 0 8zm6.406-11.845a1.44 1.44 0 1 0 0 2.881 1.44 1.44 0 0 0 0-2.881z" />
    </svg>
  ),
  shopee: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm5.64 6.75c-.29-.12-.66-.32-1.14-.5l.01-1.13c0-1.47-.87-2.62-2.18-2.62h-1.58c-.43-.6-1.12-.88-1.9-.88-1.32 0-2.26 1.05-2.26 2.26 0 .23.03.46.09.68-1.21.3-2.7.53-3.42 1.15-.82.7-1.01 1.95-.3 3.02.28.42.75.79 1.3 1.01-.9 3.75-1.83 5.82-2.71 6.77h12.72c-.88-.95-1.81-3.02-2.71-6.77.55-.22 1.02-.59 1.3-1.01.71-1.07.52-2.32-.3-3.02-.21-.18-.53-.31-.92-.44z" />
    </svg>
  ),
  tokopedia: (
    <svg viewBox="0 0 24 24" fill="currentColor" className="w-5 h-5">
      <path d="M21.5 5.5c0 .83-.67 1.5-1.5 1.5h-1v10c0 1.1-.9 2-2 2H7c-1.1 0-2-.9-2-2V7H4c-.83 0-1.5-.67-1.5-1.5S3.17 4 4 4h16c.83 0 1.5.67 1.5 1.5zM9 9.5c0-.83-.67-1.5-1.5-1.5S6 8.67 6 9.5v6c0 .83.67 1.5 1.5 1.5S9 16.33 9 15.5v-6zm4 0c0-.83-.67-1.5-1.5-1.5S10 8.67 10 9.5v6c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-6zm4 0c0-.83-.67-1.5-1.5-1.5S14 8.67 14 9.5v6c0 .83.67 1.5 1.5 1.5s1.5-.67 1.5-1.5v-6z" />
    </svg>
  ),
};

export default function Header() {
  const [visible, setVisible] = useState(true);

  if (!visible) return null;

  return (
    <div className="fixed top-0 left-0 right-0 z-50 bg-cream/95 backdrop-blur-sm border-b border-sage-light/30">
      <div className="max-w-4xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center gap-3 overflow-x-auto">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-sage/10 text-sage hover:bg-sage hover:text-white transition-colors text-sm whitespace-nowrap"
            >
              {icons[link.icon]}
              <span className="hidden sm:inline">{link.name}</span>
            </a>
          ))}
        </div>
        {/* <button
          onClick={() => setVisible(false)}
          className="ml-3 p-1.5 text-warm-brown hover:text-foreground transition-colors shrink-0"
          aria-label="Tutup"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" className="w-5 h-5" strokeWidth="2">
            <path d="M18 6 6 18M6 6l12 12" />
          </svg>
        </button> */}
      </div>
    </div>
  );
}
