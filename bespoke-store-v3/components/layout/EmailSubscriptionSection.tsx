"use client";

import { useState } from "react";

export default function EmailSubscriptionSection() {
  const [email, setEmail] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      setSubmitted(true);
      setEmail("");
    }
  };

  return (
    <section className="py-24 bg-primary-container relative overflow-hidden">
      {/* Decorative blobs */}
      <div className="absolute inset-0 opacity-10 pointer-events-none">
        <div className="absolute top-0 left-1/4 w-64 h-64 bg-secondary rounded-full blur-3xl" />
        <div className="absolute bottom-0 right-1/4 w-48 h-48 bg-secondary-container rounded-full blur-3xl" />
      </div>

      <div className="relative z-10 max-w-screen-2xl mx-auto px-6 md:px-10 text-center">
        <p className="text-[10px] font-label uppercase tracking-[0.3em] text-secondary mb-4">
          Join the Atelier
        </p>
        <h2 className="text-3xl md:text-5xl font-serif text-on-primary leading-tight tracking-tight mb-4">
          Be First to Know
        </h2>
        <p className="text-on-primary/50 font-body text-sm md:text-base max-w-md mx-auto mb-10">
          Exclusive offers, new collections, and personalization inspiration — delivered to your inbox. No spam, ever.
        </p>

        {submitted ? (
          <div className="inline-flex items-center gap-3 bg-primary/40 text-on-primary px-8 py-4 rounded-xl">
            <span className="material-symbols-outlined text-secondary">
              check_circle
            </span>
            <p className="font-body text-sm">
              You're on the list. Thank you!
            </p>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit}
            className="flex flex-col sm:flex-row gap-3 max-w-md mx-auto"
          >
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="your@email.com"
              required
              className="flex-1 bg-primary/40 border-b-2 border-on-primary/20 focus:border-secondary text-on-primary placeholder:text-on-primary/30 px-4 py-3 font-body text-sm focus:outline-none transition-colors rounded-t-xl sm:rounded-l-xl sm:rounded-t-none"
            />
            <button
              type="submit"
              className="bg-secondary text-on-secondary px-8 py-3 rounded-b-xl sm:rounded-r-xl sm:rounded-b-none text-xs font-label uppercase tracking-widest hover:bg-secondary/90 transition-colors active:scale-95"
            >
              Subscribe
            </button>
          </form>
        )}

        <p className="mt-4 text-[10px] text-on-primary/30 font-label uppercase tracking-widest">
          By subscribing you agree to our Privacy Policy. Unsubscribe anytime.
        </p>
      </div>
    </section>
  );
}
