import LuxuryLoader from "@/components/LuxuryLoader";
import "./globals.css";

import SmoothScroll from "@/components/SmoothScroll";
import FloatingButtons from "@/components/FloatingButtons";

import {
  Playfair_Display,
  Inter,
  Poppins,
  Allura,
} from "next/font/google";

const allura = Allura({
  subsets: ["latin"],
  weight: "400",
  variable: "--font-logo",
});

const poppins = Poppins({
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  variable: "--font-body",
});

const playfair = Playfair_Display({
  subsets: ["latin"],
  variable: "--font-playfair",
});

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

export const metadata = {
  title: "Hometech Studio",
  description: "Premium Architecture • Interior • Construction",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en"
      className={`
        ${playfair.variable}
        ${inter.variable}
        ${poppins.variable}
        ${allura.variable}
      `}
    >
      <body>
        <LuxuryLoader />

        <SmoothScroll>
          {children}
        </SmoothScroll>

        <FloatingButtons />
      </body>
    </html>
  );
}