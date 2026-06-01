import { Playfair_Display, Inter } from "next/font/google";
import "./globals.css";

const playfair = Playfair_Display({
  variable: "--font-serif",
  subsets: ["latin"],
});

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
});

export const metadata = {
  metadataBase: new URL("https://disa.my.id"),
  title: "Disa — Hijab Fashion Cottagecore",
  description:
    "Portfolio hijab fashion dengan aesthetic cottagecore. Temukan inspirasi gaya hijab lembut, natural, dan elegan.",
  openGraph: {
    title: "Disa — Hijab Fashion Cottagecore",
    description:
      "Portfolio hijab fashion dengan aesthetic cottagecore. Temukan inspirasi gaya hijab lembut, natural, dan elegan.",
    siteName: "Disa Portfolio",
    images: [
      {
        url: "/images/hero.jpg",
        width: 400,
        height: 400,
        alt: "Disa",
      },
    ],
    locale: "id_ID",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Disa — Hijab Fashion Cottagecore",
    description:
      "Portfolio hijab fashion dengan aesthetic cottagecore. Temukan inspirasi gaya hijab lembut, natural, dan elegan.",
    images: ["/images/hero.jpg"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="id" className={`${playfair.variable} ${inter.variable}`}>
      <body className="min-h-screen flex flex-col">
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              "@context": "https://schema.org",
              "@type": "Person",
              name: "Disa",
              description:
                "Hijab fashion enthusiast dengan aesthetic cottagecore",
              sameAs: [
                "https://www.tiktok.com/@username",
                "https://www.instagram.com/username",
                "https://shopee.co.id/username",
                "https://www.tokopedia.com/username",
              ],
            }),
          }}
        />
        {children}
      </body>
    </html>
  );
}
