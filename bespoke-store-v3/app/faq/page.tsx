"use client";
import { useState } from "react";

const FAQS = [
  { q: "What products can be personalized?", a: "All of our tumblers, mugs, and water bottles support laser engraving. T-shirts support custom print. Simply select a product, choose personalization, and enter your text during checkout." },
  { q: "How long does production take?", a: "Personalized items are produced within 1–2 business days. Standard delivery takes 3–5 business days. Express options are available at checkout." },
  { q: "Is Cash on Delivery (COD) available?", a: "Yes! COD is available nationwide. You pay only when your order arrives at your door — no upfront payment required." },
  { q: "Can I order in bulk for corporate gifting?", a: "Absolutely. We offer bulk pricing starting from 10 units. Contact us via the contact page and we'll prepare a custom quote within 24 hours." },
  { q: "What if I'm not happy with my order?", a: "We offer a 7-day return policy on all products. If there's an issue with personalization or quality, we'll reprint or refund — no questions asked." },
  { q: "Can I preview my personalization before placing an order?", a: "Yes! Our personalization tool shows you a live preview of your engraving or print before you add to cart." },
  { q: "What font styles are available?", a: "We offer 8 font styles including Classic Serif, Modern Sans, Script, and Monogram styles. You can preview all options in the product customizer." },
  { q: "Do you ship internationally?", a: "Currently we ship nationwide. International shipping is coming soon — join our newsletter to be notified first." },
];

export default function FAQPage() {
  const [open, setOpen] = useState<number | null>(0);
  return (
    <div className="max-w-3xl mx-auto px-6 md:px-10 py-20">
      <p className="section-label">Support</p>
      <h1 className="text-4xl md:text-5xl font-serif text-primary tracking-tight mb-4">
        Frequently Asked <span className="italic text-secondary">Questions</span>
      </h1>
      <p className="text-on-surface/55 font-body mb-14">
        Can't find what you're looking for? <a href="/contact" className="text-secondary hover:underline">Contact our team</a>.
      </p>
      <div className="space-y-3">
        {FAQS.map((faq, i) => (
          <div key={i} className="bg-surface-container-lowest rounded-xl overflow-hidden editorial-shadow">
            <button
              onClick={() => setOpen(open === i ? null : i)}
              className="w-full flex items-center justify-between px-7 py-5 text-left"
            >
              <span className="font-serif text-base text-primary pr-4">{faq.q}</span>
              <span className={`material-symbols-outlined text-secondary shrink-0 transition-transform duration-300 ${open === i ? "rotate-180" : ""}`}>
                expand_more
              </span>
            </button>
            {open === i && (
              <div className="px-7 pb-6 text-sm text-on-surface/65 font-body leading-relaxed">
                {faq.a}
              </div>
            )}
          </div>
        ))}
      </div>
    </div>
  );
}
