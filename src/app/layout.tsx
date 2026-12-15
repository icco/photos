import "./globals.css";

import { ThemeProvider } from "@icco/react-common/ThemeProvider";
import { WebVitals } from "@icco/react-common/WebVitals";
import type { Metadata, Viewport } from "next";
import { Roboto, Roboto_Mono, Roboto_Slab } from "next/font/google";
import { headers } from "next/headers";

import Footer from "@/components/Footer";
import Header from "@/components/Header";

const roboto = Roboto({
  weight: "400",
  variable: "--font-roboto",
  subsets: ["latin"],
});

const robotoSlab = Roboto_Slab({
  variable: "--font-roboto-slab",
  subsets: ["latin"],
});

const robotoMono = Roboto_Mono({
  subsets: ["latin"],
  variable: "--font-roboto-mono",
  display: "swap",
});

export const metadata: Metadata = {
  title: "Photos",
  description: "Upload, browse, and share your photos.",
};

export const viewport: Viewport = {
  viewportFit: "cover",
  initialScale: 1.0,
  width: "device-width",
};

export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const nonce = (await headers()).get("x-nonce") ?? undefined;
  return (
    <html
      lang="en"
      className={`${roboto.variable} ${robotoSlab.variable} ${robotoMono.variable}`}
      suppressHydrationWarning
    >
      <body>
        <ThemeProvider nonce={nonce}>
          <Header />
          <WebVitals analyticsPath="/analytics/photos" />
          <main className="px-4 mx-auto max-w-xl py-8">{children}</main>
          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
