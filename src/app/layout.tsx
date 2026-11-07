import type { Metadata, Viewport } from "next";
import { Fraunces, DM_Sans, Amiri } from "next/font/google";
import "@/app/globals.css";
import { MotionProvider } from "@/components/shared/MotionProvider";
import { buildMetadata } from "@/lib/seo";

const fraunces = Fraunces({
  subsets: ["latin"],
  variable: "--font-fraunces",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const dmSans = DM_Sans({
  subsets: ["latin"],
  variable: "--font-dm-sans",
  display: "swap",
  weight: ["400", "500", "600", "700"],
});

const amiri = Amiri({
  subsets: ["arabic", "latin"],
  variable: "--font-amiri",
  display: "swap",
  weight: ["400", "700"],
});

export const metadata: Metadata = buildMetadata();

export const viewport: Viewport = {
  themeColor: "#0F1A2B",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${fraunces.variable} ${dmSans.variable} ${amiri.variable}`}
    >
      <body className="min-h-screen bg-ivory-50 text-text font-sans antialiased selection:bg-gold-500 selection:text-ink-900">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
