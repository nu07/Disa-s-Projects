import Image from "next/image";
import { products } from "@/data";

export default function Products() {
  return (
    <section id="products" className="px-4 py-20 w-full max-w-5xl mx-auto">
      <h2 className="font-serif text-3xl text-warm-brown text-center mb-12">
        Produk Favorit
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {products.map((product) => (
          <div
            key={product.id}
            className="bg-white/60 rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow"
          >
            <div className="relative aspect-[3/4]">
              <Image
                src={product.image}
                alt={product.name}
                fill
                className="object-cover"
                sizes="(max-width: 768px) 50vw, 25vw"
                unoptimized
              />
            </div>
            <div className="p-3 space-y-2">
              <h3 className="font-semibold text-sm text-foreground line-clamp-2">
                {product.name}
              </h3>
              <p className="text-sage font-medium text-sm">{product.price}</p>
              <div className="flex gap-2">
                <a
                  href={product.shopee}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center px-2 py-1.5 bg-orange-500 text-white rounded-full text-xs hover:bg-orange-600 transition-colors"
                >
                  Shopee
                </a>
                <a
                  href={product.tokopedia}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex-1 text-center px-2 py-1.5 bg-green-600 text-white rounded-full text-xs hover:bg-green-700 transition-colors"
                >
                  Tokopedia
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
