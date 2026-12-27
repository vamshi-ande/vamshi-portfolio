import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import { Lazy } from "@/components/motion/Lazy";
import { Footer } from "@/components/site/Footer";
import { Header } from "@/components/site/Header";
import { ld, personLd } from "@/lib/seo";
import { site } from "@/lib/site";
import "./globals.css";

// Cut from the open-source originals to the characters and axes this site uses: a third of the weight.
// Portfolio Sans is Mona Sans (wdth 75-100, wght 480-800), renamed as its licence asks. Newsreader keeps its optical sizes.
const mona = localFont({ src: "../assets/fonts/portfolio-sans.woff2", variable: "--font-mona", weight: "480 800", declarations: [{ prop: "font-stretch", value: "75% 100%" }] });
const news = localFont({ src: "../assets/fonts/newsreader.woff2", variable: "--font-news", weight: "400", adjustFontFallback: "Times New Roman" });
// Used for a few phrases, so it isn't preloaded.
const newsItalic = localFont({ src: "../assets/fonts/newsreader-italic.woff2", variable: "--font-news-italic", weight: "400", style: "italic", preload: false, adjustFontFallback: "Times New Roman" });

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: { default: site.title, template: `%s | ${site.name}` },
  description: site.description,
  applicationName: site.name,
  authors: [{ name: site.name, url: site.url }],
  creator: site.name,
  alternates: { canonical: "/" },
  openGraph: { type: "website", siteName: site.name, locale: "en_IN", url: "/", title: site.title, description: site.description },
  twitter: { card: "summary_large_image", title: site.title, description: site.description },
};

export const viewport: Viewport = { themeColor: "#110c13", colorScheme: "dark" };

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en-IN" className={`${mona.variable} ${news.variable} ${newsItalic.variable}`}>
      <body className="flex min-h-dvh flex-col antialiased">
        <a href="#main" className="ui fixed top-2 left-2 z-[100] -translate-y-20 bg-paper px-5 py-3 text-ink focus:translate-y-0">
          Skip to content
        </a>
        <Lazy>
          <Header />
          {children}
          <Footer />
        </Lazy>
        <script type="application/ld+json" dangerouslySetInnerHTML={ld(personLd)} />
      </body>
    </html>
  );
}
