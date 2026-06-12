import type { Metadata } from "next";
import { Geist_Mono, Outfit } from "next/font/google";
import "./globals.css";

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ["300", "400", "500", "600", "700", "800"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Sanjeeth J | Elite Full-Stack & Mobile Developer",
  description: "Portfolio of Sanjeeth J, a product-focused Full Stack and Mobile Developer specializing in high-performance MERN, Flutter, and Web3 applications. Builder First, Student Second.",
  keywords: [
    "Sanjeeth J",
    "Sanjeeth",
    "Sri Eshwar College of Engineering",
    "Full Stack Developer",
    "Mobile App Developer",
    "MERN Stack",
    "Flutter Developer",
    "Web3",
    "Product Builder"
  ],
  authors: [{ name: "Sanjeeth J" }],
  openGraph: {
    title: "Sanjeeth J | Elite Full-Stack & Mobile Developer",
    description: "Builder First, Student Second. Product-focused developer specializing in MERN stack, Flutter, and Web3.",
    type: "website",
  }
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full scroll-smooth dark">
      <head>
        <link rel="icon" href="/favicon.ico" sizes="any" />
      </head>
      <body className={`${outfit.variable} ${geistMono.variable} font-sans bg-background text-foreground min-h-full flex flex-col antialiased`}>
        {children}
      </body>
    </html>
  );
}

