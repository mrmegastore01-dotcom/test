import PolicyPage from "@/components/ui/PolicyPage";
export default function TermsPage() {
  return (
    <PolicyPage
      title="Terms of Service"
      lastUpdated="January 1, 2025"
      sections={[
        { heading: "1. Acceptance of Terms", content: "By accessing and using The Bespoke Editorial website, you accept and agree to be bound by the terms and provision of this agreement. In addition, when using our services, you shall be subject to any posted guidelines or rules applicable to such services." },
        { heading: "2. Products and Personalization", content: "All personalized products are made to order. Because these items are custom-made, they are non-refundable unless there is a defect in the product or an error on our part. Please review your personalization details carefully before submitting your order." },
        { heading: "3. Pricing and Payment", content: "Prices listed on the website are in USD and subject to change without notice. Cash on Delivery (COD) is available for all domestic orders. We reserve the right to cancel orders at our discretion." },
        { heading: "4. Intellectual Property", content: "The content, layout, design, data, databases and graphics on this website are protected by Pakistani and international intellectual property law. You may not reproduce or distribute our content without written permission." },
        { heading: "5. Limitation of Liability", content: "The Bespoke Editorial shall not be liable for any indirect, incidental, special, consequential, or punitive damages resulting from your use of our services or products." },
      ]}
    />
  );
}
