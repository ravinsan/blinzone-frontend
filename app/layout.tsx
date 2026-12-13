import type { Metadata, Viewport } from "next";
import "./globals.css";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import { constructMetadata } from "@/lib/seo";

export const metadata: Metadata = constructMetadata();

export const viewport: Viewport = {
  themeColor: "#2563eb",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full bg-white text-[lab(11_5.92_-30.18)]" suppressHydrationWarning>
      <body
        className="min-h-full flex flex-col bg-white text-[lab(11_5.92_-30.18)] antialiased"
        suppressHydrationWarning
      >
        <Header />
        <main className="flex-1 bg-white">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
