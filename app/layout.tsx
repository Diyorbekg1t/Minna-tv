import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import AppShell from "./components/AppShell";
import { TrailerProvider } from "./context/TrailerContext";
import { AuthProvider } from "./context/AuthContext";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
  display: "swap",
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  title: "minna tv — Watch Original Movies & Series",
  description:
    "Experience premium cinematic storytelling. Stream award-winning originals, hit movies, and breakthrough TV shows on minna tv.",
  keywords: ["minna tv", "streaming", "movies", "tv shows", "originals", "severance", "4k"],
};

export const viewport: Viewport = {
  themeColor: "#000000",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased bg-black`}
    >
      <body className="min-h-full flex flex-col bg-black text-[#f5f5f7] selection:bg-white/25 selection:text-white">
        <AuthProvider>
          <TrailerProvider>
            <AppShell>{children}</AppShell>
          </TrailerProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
