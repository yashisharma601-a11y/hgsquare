import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "HG Square Realtors – Property Buying & Selling Platform",
  description:
    "Discover premium properties, explore the best real estate opportunities, and buy or sell properties with confidence through HG Square Realtors.",
  keywords: [
    "HG Square Realtors",
    "Real Estate",
    "Luxury Properties",
    "Buy Property",
    "Sell Property",
    "Villas",
    "Apartments",
    "Commercial Real Estate",
  ],
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#050505] text-white antialiased selection:bg-[#D9A928] selection:text-black">
        {children}
      </body>
    </html>
  );
}
