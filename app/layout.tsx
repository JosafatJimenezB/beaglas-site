import type { Metadata } from "next";
import { Syne, Space_Mono } from "next/font/google";
import "./globals.css";
import CustomCursor from "@/components/CustomCursor";
import FilmGrain from "@/components/FilmGrain";
import Navigation from "@/components/Navigation";
import { ReactLenis } from "lenis/react";

const syne = Syne({
  variable: "--font-syne",
  subsets: ["latin"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  weight: ["400", "700"],
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Beaglas | Cinematic Experiences",
  description: "Contamos historias. Creamos experiencias.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <ReactLenis root>
        <body
          className={`${syne.variable} ${spaceMono.variable} antialiased bg-bg-black text-text-off-white overflow-x-hidden`}
        >
          <FilmGrain />
          <CustomCursor />
          <Navigation />
          {children}
        </body>
      </ReactLenis>
    </html>
  );
}
