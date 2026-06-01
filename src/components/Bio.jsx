import { bio } from "@/data";

export default function Bio() {
  return (
    <section className="px-4 py-20 max-w-2xl mx-auto">
      <h2 className="font-serif text-3xl text-warm-brown text-center mb-6">
        {bio.title}
      </h2>
      <div className="space-y-4 text-center text-warm-brown-light leading-relaxed">
        {bio.paragraphs.map((p, i) => (
          <p key={i}>{p}</p>
        ))}
      </div>
    </section>
  );
}
