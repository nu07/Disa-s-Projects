import Header from "@/components/Header";
import Hero from "@/components/Hero";
import Bio from "@/components/Bio";
import Gallery from "@/components/Gallery";
import Products from "@/components/Products";
import TikTokEmbed from "@/components/TikTokEmbed";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <>
      <Header />
      <Hero />
      <Bio />
      <Gallery />
      <Products />
      <TikTokEmbed />
      <Contact />

      <footer className="text-center py-8 text-warm-brown-light text-sm border-t border-sage-light/30">
        <p>&copy; 2026 Disa. All rights reserved.</p>
      </footer>
    </>
  );
}
