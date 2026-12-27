import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";


export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#fbf3e8",
};
import "./globals.css";
import "./portfolio.css";
import "../public/assets/motion/motion.css";
import Header from "./components/header";
import Footer from "./components/footer";
import ThemeContextProvider from "@/context/theme-context";

const outfit = localFont({
  src: "./fonts/outfit-latin.woff2",
  variable: "--font-outfit",
  weight: "100 900",
  display: "swap",
});
const garamond = localFont({
  src: [
    { path: "./fonts/eb-garamond-latin.woff2", weight: "400 800", style: "normal" },
    { path: "./fonts/eb-garamond-italic-latin.woff2", weight: "400 800", style: "italic" },
  ],
  display: "swap",
  adjustFontFallback: "Times New Roman",
  variable: "--font-garamond",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://iamsharad.in"),
  alternates: {
    canonical: "https://iamsharad.in"
  },
  other: { "page-type": "service", "site-kind": "other" },
  title: "Sharad Bhadait",
  description:
    "Sharad Bhadait is a full-stack software engineer building web applications with React, Next.js, Node.js, Express, PostgreSQL, and MongoDB — Stripe payments, OAuth integrations, async job processing, and LLM-powered products.",
  icons: {
    icon: [
      { url: '/favicon/favicon.ico', sizes: '32x32' },
      { url: '/favicon/favicon-16.png', sizes: '16x16', type: 'image/png' },
    ],
    apple: '/favicon/favicon-180.png',
    other: [
      {
        rel: 'icon',
        url: '/favicon/favicon-192.png',
        sizes: '192x192',
        type: 'image/png',
      },
      {
        rel: 'icon',
        url: '/favicon/favicon-512.png',
        sizes: '512x512',
        type: 'image/png',
      }
    ]

  },
  verification: {
    google: ["fjfT-n1xIl3UgMjielWkqtL3rAOEoZJGPbSFF0635WY", "T6-2SxCm2PXVl1wmX9Y0FzZtGk6C1mid3TDMwQIAz54"],
  },
  openGraph: {
    title: "Sharad Bhadait",
    description:
      "Full-stack software engineer building web applications with React, Next.js, Node.js, Express, PostgreSQL, and MongoDB — payment workflows, OAuth integrations, and AI products built with Groq, OpenRouter, and LangChain.",
    images: [{ url: "/sharad-unbac.png", alt: "Sharad Bhadait" }],
    type: "website",
    url: "https://iamsharad.in",
  },

};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" data-type="service" data-radius="soft" data-buttons="tonal" data-motion="live" suppressHydrationWarning>
      <head>
        {/* Apply stored preference before paint. */}
        <script dangerouslySetInnerHTML={{
          __html: `try{document.documentElement.classList.toggle("dark",localStorage.getItem("theme")==="dark")}catch{}`,
        }} />
        <script
          defer
          src="https://cloud.umami.is/script.js"
          data-website-id="c0f398b0-54e4-4b95-a241-09c940113f3f"
          data-domains="iamsharad.in,www.iamsharad.in"
        />
      </head>
      <body className={`${outfit.className} ${outfit.variable} ${garamond.variable}`}>
        <ThemeContextProvider>
          <Header />
          {children}
          <Footer />
        </ThemeContextProvider>
      </body>
    </html>
  );
}
