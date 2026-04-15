import type { Metadata, Viewport } from "next";
import "./globals.css";
import { CartProvider } from "@/lib/cartContext";
import { AuthProvider } from "@/lib/authContext";
import AnnouncementBar from "@/components/layout/AnnouncementBar";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import CartDrawer from "@/components/layout/CartDrawer";

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://thebespoke.com";

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default: "The Bespoke Editorial | Personalized Gifts",
    template: "%s | The Bespoke Editorial",
  },
  description:
    "Premium personalized tumblers, mugs, water bottles, and apparel. Custom engraving, COD available nationwide. The finest personalized gifts for every occasion.",
  keywords: [
    "personalized gifts", "custom tumblers", "engraved mugs",
    "personalized water bottles", "custom t-shirts", "birthday gifts",
    "couple gifts", "corporate gifts", "COD", "cash on delivery",
  ],
  openGraph: {
    title: "The Bespoke Editorial | Personalized Gifts",
    description: "Premium personalized tumblers, mugs, water bottles & apparel. COD available.",
    type: "website",
    locale: "en_US",
    siteName: "The Bespoke Editorial",
    url: SITE_URL,
  },
  twitter: {
    card: "summary_large_image",
    title: "The Bespoke Editorial | Personalized Gifts",
    description: "Premium personalized gifts. COD available.",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: { index: true, follow: true },
  },
  alternates: { canonical: SITE_URL },
};

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#171819",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Noto+Serif:ital,wght@0,400;0,600;0,700;1,400;1,700&family=Manrope:wght@300;400;500;600;700&display=swap"
          rel="stylesheet"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@20..48,100..700,0..1,-50..200&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="bg-surface text-on-surface font-body antialiased">
        <AuthProvider>
          <CartProvider>
            <AnnouncementBar />
            <Header />
            <main className="min-h-screen">{children}</main>
            <Footer />
            <CartDrawer />
          </CartProvider>
        </AuthProvider>
      </body>
    </html>
  );
}
