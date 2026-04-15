import type { Metadata } from "next";
import Script from "next/script";
import HeroSection from "@/components/layout/HeroSection";
import MarqueeBar from "@/components/ui/MarqueeBar";
import HowItWorksSection from "@/components/layout/HowItWorksSection";
import FeaturedProductsSection from "@/components/layout/FeaturedProductsSection";
import NewArrivalsSection from "@/components/layout/NewArrivalsSection";
import SaleBannerSection from "@/components/layout/SaleBannerSection";
import CollectionsSection from "@/components/layout/CollectionsSection";
import TestimonialsSection from "@/components/layout/TestimonialsSection";
import InstagramSection from "@/components/layout/InstagramSection";
import EmailSubscriptionSection from "@/components/layout/EmailSubscriptionSection";

const BASE_URL = process.env.NEXT_PUBLIC_SITE_URL ?? "https://thebespoke.com";

export const metadata: Metadata = {
  title: "The Bespoke Editorial | Personalized Gifts — Tumblers, Mugs & More",
  description: "Premium personalized tumblers, mugs, water bottles, and apparel. Custom laser engraving, COD available nationwide. Perfect for birthdays, couples, and corporate gifting.",
  openGraph: {
    title: "The Bespoke Editorial | Personalized Gifts",
    description: "Premium personalized gifts with custom engraving. COD available.",
    url: BASE_URL,
    images: [{ url: "https://images.unsplash.com/photo-1602143407151-7111542de6e8?w=1200&q=80", width: 1200, height: 630, alt: "The Bespoke Editorial — Personalized Gifts" }],
  },
};

const organizationSchema = {
  "@context": "https://schema.org",
  "@type": "Organization",
  name: "The Bespoke Editorial",
  url: BASE_URL,
  description: "Premium personalized gifts with custom laser engraving.",
  contactPoint: { "@type": "ContactPoint", contactType: "customer service", availableLanguage: "English" },
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  name: "The Bespoke Editorial",
  url: BASE_URL,
  potentialAction: { "@type": "SearchAction", target: { "@type": "EntryPoint", urlTemplate: `${BASE_URL}/collection/all?q={search_term_string}` }, "query-input": "required name=search_term_string" },
};

export default function HomePage() {
  return (
    <>
      <Script id="org-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(organizationSchema) }} />
      <Script id="website-schema" type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema) }} />
      <HeroSection />
      <MarqueeBar />
      <HowItWorksSection />
      <FeaturedProductsSection />
      <NewArrivalsSection />
      <SaleBannerSection />
      <CollectionsSection />
      <TestimonialsSection />
      <InstagramSection />
      <EmailSubscriptionSection />
    </>
  );
}
