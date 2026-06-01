import Script from "next/script";
import { tiktokEmbed } from "@/data";

export default function TikTokEmbed() {
  return (
    <section id="tiktok" className="px-4 py-20 max-w-5xl mx-auto text-center">
      <h2 className="font-serif text-3xl text-warm-brown text-center mb-4">
        TikTok
      </h2>
      <p className="text-warm-brown-light mb-8">
        Ikuti aku di TikTok untuk konten sehari-hari
      </p>

      <div className="flex justify-center">
        <blockquote
          className="tiktok-embed"
          cite={tiktokEmbed.videoUrl}
          data-video-id={tiktokEmbed.videoId}
          style={{ maxWidth: "605px", minWidth: "325px" }}
        >
          <section>
            <a
              target="_blank"
              rel="noopener noreferrer"
              href={tiktokEmbed.url}
            >
              @{tiktokEmbed.username}
            </a>
          </section>
        </blockquote>
      </div>

      <Script
        src="https://www.tiktok.com/embed.js"
        strategy="afterInteractive"
      />

      <div className="mt-8">
        <a
          href={tiktokEmbed.url}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-block px-6 py-2.5 bg-black text-white rounded-full hover:bg-black/80 transition-colors text-sm"
        >
          Lihat Semua Video
        </a>
      </div>
    </section>
  );
}
