import type { Metadata } from "next";
import { Montserrat, Work_Sans } from "next/font/google";
import "./globals.css";

const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", weight: ["600", "700"] });
const workSans = Work_Sans({ subsets: ["latin"], variable: "--font-work-sans", weight: ["400", "600"] });

export const metadata: Metadata = {
  title: "Medina's Lawn Care | Quality Care. Beautiful Results.",
  description:
    "Professional lawn care services in the Inland Empire & Corona, CA. Mowing, edging, yard cleanups, hedge trimming, weed control & fertilization. Call 951-254-8897 for a free estimate.",
  keywords:
    "lawn care corona ca, lawn maintenance inland empire, yard cleanup, hedge trimming, weed control, fertilization, Medinas Lawn Care",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" className={`${montserrat.variable} ${workSans.variable}`}>
      <head>
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200"
        />
      </head>
      <body className="min-h-full flex flex-col antialiased">{children}</body>
    </html>
  );
}
