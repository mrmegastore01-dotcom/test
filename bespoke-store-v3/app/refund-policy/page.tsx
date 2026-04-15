import PolicyPage from "@/components/ui/PolicyPage";
export default function RefundPolicyPage() {
  return (
    <PolicyPage
      title="Refund Policy"
      lastUpdated="January 1, 2025"
      sections={[
        { heading: "Our Commitment", content: "We stand behind every product we sell. If you're not completely satisfied with your purchase, we want to make it right. Our team is committed to resolving any issues quickly and fairly." },
        { heading: "Eligibility for Returns", content: "Non-personalized items may be returned within 7 days of delivery in their original, unused condition. Personalized items are non-refundable unless there is a manufacturing defect or an error in the personalization we produced." },
        { heading: "Defective or Incorrect Items", content: "If your item arrives damaged, defective, or with incorrect personalization, please contact us within 48 hours of receiving your order with photos. We will arrange a free replacement or issue a full refund at no cost to you." },
        { heading: "Refund Process", content: "Approved refunds are processed within 3–5 business days. Refunds are issued to the original payment method. COD orders are refunded via bank transfer or JazzCash/EasyPaisa." },
        { heading: "How to Initiate a Return", content: "Contact our support team via the Contact page or email returns@thebespoke.co. Include your order number, a description of the issue, and photos if applicable. Our team will respond within 24 hours with instructions." },
      ]}
    />
  );
}
