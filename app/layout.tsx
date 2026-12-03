import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0c0a09",
};
import "./globals.css";
import Header from "./components/header";
import ActiveSessionContextProvider from "@/context/active-session-context";
import Footer from "./components/footer";
import { Analytics } from "@vercel/analytics/react";
import { GridBackground } from "./components/grid-background";
import ThemeContextProvider from "@/context/theme-context";
import ThemeSwitch from "./components/theme-switch";
import SplashScreen from "./components/splash-screen";

const outfit = localFont({
  src: "./fonts/outfit-latin.woff2",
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
  title: "Sharad Bhadait",
  description:
    "Sharad Bhadait is a full-stack software engineer building web applications with React, Next.js, Node.js, Express, PostgreSQL, and MongoDB — Stripe payments, OAuth integrations, async job processing, and LLM-powered products.",
  icons: {
    icon: [
      { url: '/favicon/favicon.ico', sizes: '32x32' },
      { url: '/favicon/favicon-16.png', sizes: '16x16', type: 'image/png' },
      { url: '/favicon/favicon-32.png', sizes: '32x32', type: 'image/png' },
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
    <html lang="en" className="!scroll-smooth overflow-x-hidden" suppressHydrationWarning>
      <head>
        <script
          // Applies the stored theme before first paint to avoid a flash of the wrong theme.
          dangerouslySetInnerHTML={{
            __html: `(function(){try{var stored=localStorage.getItem("theme");document.documentElement.classList.toggle("dark",stored!=="light");}catch(e){document.documentElement.classList.add("dark");}})();`,
          }}
        />
      </head>
      <body
        className={`${outfit.className} ${garamond.variable} bg-stone-100 text-stone-950 relative dark:bg-stone-950 dark:text-stone-50 dark:text-opacity-100 mx-auto overflow-x-hidden`}
      >
        {/* <div className="bg-[#b9afff]  fixed opacity-40 top-[12rem] -z-08 right-[5rem] h-[31.25rem] w-[31.25rem] rounded-full blur-[10rem] sm:w-[68.7rem] dark:bg-[#946263]"></div> */}
        {/* <div className="bg-[#fbb183b9]  fixed opacity-40 top-[1rem] -z-08 right-[9rem] h-[31.25rem] w-[31.25rem] rounded-full blur-[14rem] sm:w-[68.7rem] dark:bg-[#ffc1b0]"></div> */}
        <ThemeContextProvider>
          <ActiveSessionContextProvider>
            <div className="relative w-full max-w-[100vw] overflow-x-hidden">
              <SplashScreen />
              <Header />
              <GridBackground>
                {children}
              </GridBackground>
              <Footer />
              <Analytics />
              <ThemeSwitch />
            </div>
          </ActiveSessionContextProvider>
        </ThemeContextProvider>
      </body>
    </html>
  );
}
