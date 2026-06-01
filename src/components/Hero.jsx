import Image from "next/image";
import { site } from "@/data";

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 pt-16">
      <div className="text-center max-w-lg">
        <div className="relative w-40 h-40 mx-auto mb-6 rounded-full overflow-hidden border-4 border-sage/30 shadow-lg">
          <Image
            src={site.heroImage}
            alt={site.name}
            fill
            className="object-cover"
            preload
            unoptimized
          />
        </div>
        <h1 className="font-serif text-4xl md:text-5xl text-warm-brown mb-2">
          {site.name}
        </h1>
        <p className="text-sage text-lg md:text-xl font-light">
          {site.tagline}
        </p>
        <div className="mt-6 flex justify-center gap-3">
          <a
            href="#gallery"
            className="px-6 py-2.5 bg-sage text-white rounded-full hover:bg-sage/80 transition-colors text-sm"
          >
            Lihat Gallery
          </a>
          <a
            href="#contact"
            className="px-6 py-2.5 border border-dusty-rose text-dusty-rose rounded-full hover:bg-dusty-rose hover:text-white transition-colors text-sm"
          >
            Hubungi
          </a>
        </div>
      </div>
    </section>
  );
}
