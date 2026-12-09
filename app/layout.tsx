import type { Metadata } from "next";
import { Outfit } from "next/font/google";
import { MotionConfig } from "motion/react";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
});

const title = "Azriel Fauzi Hermansyah | Backend Engineer";
const description =
  "Portfolio of Azriel Fauzi Hermansyah — Backend Engineer & Full-Stack Developer building scalable APIs and microservices with Go, TypeScript, PHP and Java.";

export const metadata: Metadata = {
  title,
  description,
  openGraph: { title, description, type: "website" },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="en" className={`${outfit.variable} antialiased`}>
      <body className="font-sans">
        {/* Turns off transform/layout animations for visitors who prefer reduced motion. */}
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
