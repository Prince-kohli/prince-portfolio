import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

export const metadata = {
  title: "Prince Kohli | Full Stack MERN Developer",
  description:
    "Full Stack MERN Developer specializing in scalable SaaS platforms, secure API architecture, and production-level web systems. React, Next.js, Node.js, MongoDB, AWS.",
  keywords: [
    "Full Stack Developer",
    "MERN Developer",
    "React Developer",
    "Next.js",
    "Node.js",
    "MongoDB",
    "AWS",
    "SaaS",
    "Portfolio",
  ],
  authors: [{ name: "Prince kohli" }],
  openGraph: {
    title: "Prince kohli | Full Stack MERN Developer",
    description:
      "Building scalable SaaS platforms & secure web systems. 1+ year of production-level experience.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Prince kohli | Full Stack MERN Developer",
    description:
      "Building scalable SaaS platforms & secure web systems.",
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
