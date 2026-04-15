"use client";
import { useState } from "react";

export default function ContactPage() {
  const [sent, setSent] = useState(false);
  return (
    <div className="max-w-screen-2xl mx-auto px-6 md:px-10 py-20">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
        {/* Left */}
        <div>
          <p className="section-label">Get in Touch</p>
          <h1 className="text-4xl md:text-5xl font-serif text-primary tracking-tight mb-6">
            We'd Love to <span className="italic text-secondary">Hear from You</span>
          </h1>
          <p className="text-on-surface/60 font-body leading-relaxed mb-10">
            Questions about an order? Want a bulk quote? Just want to say hello? Our team is here and happy to help.
          </p>
          <div className="space-y-5">
            {[
              { icon: "email", label: "Email", value: "hello@thebespoke.co" },
              { icon: "phone", label: "Phone / WhatsApp", value: "+92 300 0000000" },
              { icon: "schedule", label: "Hours", value: "Mon–Sat, 9am–7pm PKT" },
            ].map((c) => (
              <div key={c.label} className="flex items-center gap-4">
                <div className="w-10 h-10 bg-secondary/10 rounded-xl flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-secondary text-lg">{c.icon}</span>
                </div>
                <div>
                  <p className="text-[9px] font-label uppercase tracking-widest text-on-surface/40">{c.label}</p>
                  <p className="text-sm font-body text-primary">{c.value}</p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Right: Form */}
        <div className="bg-surface-container-lowest rounded-xl p-8 md:p-10 editorial-shadow">
          {sent ? (
            <div className="flex flex-col items-center justify-center h-full py-16 text-center">
              <span className="material-symbols-outlined text-5xl text-secondary mb-4">mark_email_read</span>
              <h2 className="font-serif text-2xl text-primary mb-2">Message Sent!</h2>
              <p className="text-sm text-on-surface/50 font-body">We'll get back to you within 24 hours.</p>
            </div>
          ) : (
            <form onSubmit={(e) => { e.preventDefault(); setSent(true); }} className="space-y-8">
              <h2 className="font-serif text-2xl text-primary">Send a Message</h2>
              {[
                { label: "Full Name", placeholder: "Your name", type: "text" },
                { label: "Email", placeholder: "your@email.com", type: "email" },
                { label: "Subject", placeholder: "Order enquiry, bulk order…", type: "text" },
              ].map((f) => (
                <div key={f.label}>
                  <label className="block text-[10px] uppercase tracking-widest text-on-surface/50 mb-2">{f.label}</label>
                  <input type={f.type} placeholder={f.placeholder} className="input-underline" />
                </div>
              ))}
              <div>
                <label className="block text-[10px] uppercase tracking-widest text-on-surface/50 mb-2">Message</label>
                <textarea rows={4} placeholder="Tell us how we can help…" className="input-underline resize-none" />
              </div>
              <button type="submit" className="btn-primary w-full">Send Message</button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
