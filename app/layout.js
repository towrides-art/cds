import localFont from "next/font/local";
import { Open_Sans, Playfair_Display, Mulish } from "next/font/google";

import "./globals.css";

const geistSans = localFont({
  src: "./fonts/GeistVF.woff",
  variable: "--font-geist-sans",
  weight: "100 900",
});
const geistMono = localFont({
  src: "./fonts/GeistMonoVF.woff",
  variable: "--font-geist-mono",
  weight: "100 900",
});
const open_sans = Open_Sans({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-open-sans",
  weight: ["300", "400", "500", "600", "700", "800"],
});
const playfair_display = Playfair_Display({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-playfair-display",
  weight: ["400", "500", "600", "700", "800"],
});
const mulish = Mulish({
  subsets: ["latin"],
  display: "swap",
  variable: "--font-mulish",
  weight: ["300", "400", "500", "600", "700", "800"],
});

export const metadata = {
  title: "CDS Lifesciences Group - Trusted Lifesci Partner",
  description:
    "A boutique advisory firm for your licensing, divestitures and M&A solutions.",
  openGraph: {
    title: "CDS Lifesciences Group",
    description:
      "A boutique advisory firm for your licensing, divestitures and M&A solutions.",
    siteName: "CDS Lifesciences Group",
    url: "https://www.cdslifescigroup.com/",
    images: [
      {
        url: "https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/cds-lifesciences-group-logo-2.webp", // Must be an absolute URL
        width: 833,
        height: 261,
      },
    ],
  },
  icons: {
    icon: "https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/favicon-32x32.png",
    shortcut:
      "https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/favicon-16x16.png",
    apple:
      "https://wglrvrrmhtxnkqftkwpc.supabase.co/storage/v1/object/public/cds/apple-touch-icon.png",
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} ${open_sans.variable} ${playfair_display.variable} ${mulish.variable} antialiased`}
    >
      <body className="header--fixed">{children}</body>
    </html>
  );
}
