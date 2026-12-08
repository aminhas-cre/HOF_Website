import type { Metadata } from "next";
import { Plus_Jakarta_Sans, Inter } from "next/font/google";
import "./globals.css";

// Plus Jakarta Sans for headings, Inter for body: a clean, modern pairing
// common in current fintech and real estate sites.
const jakarta = Plus_Jakarta_Sans({
  subsets: ["latin"],
  weight: ["600", "700", "800"],
  variable: "--font-heading",
  display: "swap",
});

const inter = Inter({
  subsets: ["latin"],
  weight: ["400", "500", "600"],
  variable: "--font-body",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Owner Financing the Halal Way",
  description:
    "Buy a home without riba. Learn owner financing structured the halal way, connect with a community, and get support finding your deal.",
  openGraph: {
    title: "Owner Financing the Halal Way",
    description:
      "Buy a home without riba. Learn owner financing structured the halal way.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={`${jakarta.variable} ${inter.variable}`}>
      <body className="font-sans antialiased">{children}</body>
    </html>
  );
}
