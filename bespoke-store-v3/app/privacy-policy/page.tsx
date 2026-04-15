import PolicyPage from "@/components/ui/PolicyPage";
export default function PrivacyPolicyPage() {
  return (
    <PolicyPage
      title="Privacy Policy"
      lastUpdated="January 1, 2025"
      sections={[
        { heading: "Information We Collect", content: "We collect information you provide directly to us, such as when you create an account, make a purchase, or contact us for support. This includes name, email address, shipping address, phone number, and payment information." },
        { heading: "How We Use Your Information", content: "We use the information we collect to process transactions, send order confirmations and updates, respond to inquiries, improve our services, and send promotional communications (with your consent)." },
        { heading: "Information Sharing", content: "We do not sell, trade, or otherwise transfer your personally identifiable information to third parties except for trusted partners who assist in operating our website and conducting our business, as long as those parties agree to keep this information confidential." },
        { heading: "Cookies", content: "We use cookies to enhance your experience on our website, analyze usage patterns, and personalize content. You can control cookie settings through your browser preferences." },
        { heading: "Data Security", content: "We implement security measures to protect your personal information. However, no method of transmission over the internet is 100% secure. We strive to use commercially acceptable means to protect your personal information." },
        { heading: "Contact Us", content: "If you have questions about this Privacy Policy, please contact us at privacy@thebespoke.co or through our Contact page." },
      ]}
    />
  );
}
