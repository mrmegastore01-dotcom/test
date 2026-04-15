import PolicyPage from "@/components/ui/PolicyPage";
export default function ShippingPolicyPage() {
  return (
    <PolicyPage
      title="Shipping Policy"
      lastUpdated="January 1, 2025"
      sections={[
        { heading: "Processing Time", content: "Personalized orders are processed within 1–2 business days. Standard (non-personalized) products are dispatched within 24 hours of order confirmation." },
        { heading: "Delivery Times", content: "Standard Delivery: 3–5 business days. Express Delivery: 1–2 business days. Overnight Delivery: Next business day (order must be placed before 2pm). Times are estimates and may vary depending on your location." },
        { heading: "Shipping Rates", content: "Standard Shipping: Free on orders over $100, otherwise $9.99. Express Shipping: $14.99. Overnight Shipping: $24.99. Cash on Delivery is available nationwide at no extra charge." },
        { heading: "Order Tracking", content: "Once your order is dispatched, you will receive a tracking number via SMS and email. You can also track your order from your account dashboard." },
        { heading: "Delivery Failures", content: "If a delivery attempt fails, our courier will try again the next business day. After two failed attempts, the order will be returned to our warehouse and you will be contacted to arrange re-delivery." },
      ]}
    />
  );
}
