import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  metadataBase: new URL("https://prince-portfolio-eta-three.vercel.app"),
  title: "Prince Kohli | Full Stack MERN Developer",
  description:
    "Full Stack MERN Developer with 1.5+ years of experience building scalable SaaS platforms, real-time systems, and secure APIs. Expert in React, Next.js, Node.js, TypeScript, MongoDB, PostgreSQL, Socket.io, Redis & AWS.",
  icons: {
    icon: "/pk-logo-animated.svg",
    apple: "/pk-logo-animated.svg",
  },
  keywords: [
    "Full Stack Developer",
    "MERN Developer",
    "React Developer",
    "Next.js Developer",
    "Node.js",
    "TypeScript",
    "MongoDB",
    "PostgreSQL",
    "Prisma",
    "Socket.io",
    "Redis",
    "BullMQ",
    "AWS",
    "SaaS Developer",
    "Stripe Integration",
    "Real-time Systems",
    "Portfolio",
    "Prince Kohli",
  ],
  authors: [{ name: "Prince Kohli" }],
  openGraph: {
    title: "Prince Kohli | Full Stack MERN Developer",
    description:
      "Building production-grade SaaS platforms with real-time systems, Stripe integration & scalable backend architecture. 1.5+ years experience.",
    url: "https://prince-portfolio-eta-three.vercel.app/",
    siteName: "Prince Kohli Portfolio",
    locale: "en_US",
    type: "website",
    images: [
      {
        url: "https://prince-portfolio-eta-three.vercel.app/og-image.png",
        width: 1200,
        height: 630,
        alt: "Prince Kohli Portfolio Preview",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Prince Kohli | Full Stack MERN Developer",
    description:
      "Building production-grade SaaS platforms & real-time systems.",
    images: ["https://prince-portfolio-eta-three.vercel.app/og-image.png"],
  },
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={inter.variable}>
      <body className={inter.className}>
        {children}
      </body>
    </html>
  );
}