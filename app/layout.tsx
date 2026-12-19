import type { Metadata, Viewport } from "next";
import { Fraunces, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/ui/ThemeProvider";
import { SpotifyPlayerProvider } from "@/components/ui/PersistentSpotifyPlayer";
import StructuredData from "@/components/seo/StructuredData";
import Navbar from "@/components/ui/Navbar";
import Footer from "@/components/ui/Footer";
import { SITE_KEYWORDS, SITE_NAME, SITE_URL } from "@/lib/seo";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  style: ["normal", "italic"],
  display: "swap",
});

const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#FBF6EC" },
    { media: "(prefers-color-scheme: dark)", color: "#09122B" },
  ],
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "AGP Music — Assemblage of Gospel Propellers | BCS Gospel Music",
    template: "%s · AGP Music",
  },
  description:
    "Assemblage of Gospel Propellers (AGP Music) — Brotherhood of the Cross and Star (BCS) white garment gospel music group dedicated to propagating and propelling the Gospel of Jesus Christ through worship and song. Listen to debut album 'Prophecy Fulfilled'.",
  keywords: SITE_KEYWORDS,
  category: "Music",
  authors: [{ name: "Assemblage of Gospel Propellers (AGP Music)", url: SITE_URL }],
  creator: "AGP Music",
  publisher: "Assemblage of Gospel Propellers",
  alternates: {
    canonical: "/",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-image-preview": "large",
      "max-snippet": -1,
      "max-video-preview": -1,
    },
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "any" },
      { url: "/icon.png", type: "image/png" },
    ],
    shortcut: "/favicon.ico",
    apple: "/apple-icon.png",
  },
  openGraph: {
    title: "AGP Music — Assemblage of Gospel Propellers | BCS Gospel Music",
    description:
      "Brotherhood of the Cross and Star (BCS) white garment gospel music propagating the Gospel through song. Debut album 'Prophecy Fulfilled' out now.",
    url: "/",
    siteName: SITE_NAME,
    type: "website",
    locale: "en_US",
    images: [
      {
        url: "/images/banner_new.png",
        width: 1200,
        height: 1200,
        alt: "AGP Music — Prophecy Fulfilled Debut Album",
      },
      {
        url: "/images/AGPLogo.jpeg",
        width: 1024,
        height: 1024,
        alt: "AGP Music Official Logo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "AGP Music — Assemblage of Gospel Propellers | BCS Gospel Music",
    description:
      "Brotherhood of the Cross and Star (BCS) white garment gospel music propagating the Gospel through song.",
    images: ["/images/banner_new.png"],
  },
};

const themeInitScript = `(function(){try{var t=localStorage.getItem('agp-theme');var d=t?t==='dark':window.matchMedia('(prefers-color-scheme: dark)').matches;if(d){document.documentElement.classList.add('dark');}else{document.documentElement.classList.remove('dark');}}catch(e){}})();`;

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      suppressHydrationWarning
      className={`${fraunces.variable} ${jakarta.variable}`}
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: themeInitScript }} />
      </head>
      <body className="min-h-[100dvh] bg-canvas font-body text-ink antialiased">
        <StructuredData />
        <ThemeProvider>
          <SpotifyPlayerProvider>
            <a
              href="#main-content"
              className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-xl focus:border-2 focus:border-outline focus:bg-gold focus:px-4 focus:py-2 focus:text-xs focus:font-bold focus:uppercase focus:tracking-editorial focus:text-sapphire-deep focus:shadow-cartoon-sm"
            >
              Skip to content
            </a>
            <Navbar />
            <main id="main-content" className="flex-1">
              {children}
            </main>
            <Footer />
          </SpotifyPlayerProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
