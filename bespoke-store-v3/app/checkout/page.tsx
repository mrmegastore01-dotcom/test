"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/lib/cartContext";
import { useAuth } from "@/lib/authContext";
import { formatPrice } from "@/lib/utils";
import { checkoutSchema, type CheckoutFormData } from "@/lib/sanitize";
import { createOrder } from "@/lib/orderService";

function Step({ num, label }: { num: string; label: string }) {
  return (
    <div className="flex items-center gap-3 mb-8">
      <span className="text-[10px] font-label uppercase tracking-[0.2em] bg-secondary text-on-secondary px-3 py-1.5 rounded-full">{num}</span>
      <h2 className="text-xl font-serif italic text-primary">{label}</h2>
    </div>
  );
}

function Field({ label, error, children, className = "" }: { label: string; error?: string; children: React.ReactNode; className?: string }) {
  return (
    <div className={className}>
      <label className="block text-[10px] uppercase tracking-widest text-on-surface/50 mb-2">{label}</label>
      {children}
      {error && (
        <p className="text-[10px] text-error font-body mt-1.5 flex items-center gap-1">
          <span className="material-symbols-outlined text-xs">error</span>{error}
        </p>
      )}
    </div>
  );
}

function OrderSuccess({ orderId }: { orderId: string }) {
  const shortId = `#BSP-${orderId.slice(0, 8).toUpperCase()}`;
  return (
    <div className="max-w-screen-2xl mx-auto px-6 md:px-10 py-32 text-center">
      <div className="max-w-md mx-auto animate-fade-in-up">
        <div className="w-24 h-24 bg-secondary/10 rounded-full flex items-center justify-center mx-auto mb-8">
          <span className="material-symbols-outlined text-5xl text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>check_circle</span>
        </div>
        <span className="section-label">Order Confirmed</span>
        <h1 className="text-4xl md:text-5xl font-serif text-primary tracking-tight mb-3">Thank You!</h1>
        <p className="text-sm font-body text-on-surface/60 mb-2">Your order {shortId} has been placed.</p>
        <p className="text-sm font-body text-on-surface/50 mb-10 max-w-xs mx-auto leading-relaxed">
          Our team will contact you to arrange Cash on Delivery. Track your order status in your account.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 justify-center">
          <Link href="/account" className="btn-primary inline-flex items-center justify-center gap-2">
            <span className="material-symbols-outlined text-base">person</span>Track Order
          </Link>
          <Link href="/" className="btn-secondary inline-flex items-center justify-center gap-2">Continue Shopping</Link>
        </div>
        <div className="mt-12 bg-secondary/5 border border-secondary/15 rounded-xl p-6">
          <div className="flex items-center gap-3 justify-center">
            <span className="material-symbols-outlined text-secondary">payments</span>
            <p className="text-sm font-body text-on-surface/70"><strong className="text-primary">Cash on Delivery</strong> — Pay when your order arrives.</p>
          </div>
        </div>
      </div>
    </div>
  );
}

export default function CheckoutPage() {
  const { state, subtotal, itemCount, clearCart } = useCart();
  const { user } = useAuth();

  const [form, setForm] = useState<CheckoutFormData>({ fullName: "", phone: "", address: "", city: "" });
  const [errors, setErrors] = useState<Partial<Record<keyof CheckoutFormData, string>>>({});
  const [submitting, setSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [placedOrderId, setPlacedOrderId] = useState<string | null>(null);

  const shippingFee = subtotal >= 100 ? 0 : 9.99;
  const total = subtotal + shippingFee;

  const handleChange = (field: keyof CheckoutFormData) => (e: React.ChangeEvent<HTMLInputElement>) => {
    setForm((prev) => ({ ...prev, [field]: e.target.value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: undefined }));
  };

  const handleSubmit = async () => {
    setSubmitError(null);
    const result = checkoutSchema.safeParse(form);
    if (!result.success) {
      const fieldErrors: Partial<Record<keyof CheckoutFormData, string>> = {};
      result.error.errors.forEach((err) => {
        const field = err.path[0] as keyof CheckoutFormData;
        if (field) fieldErrors[field] = err.message;
      });
      setErrors(fieldErrors);
      return;
    }
    if (state.items.length === 0) { setSubmitError("Your cart is empty."); return; }
    setSubmitting(true);
    try {
      const { orderId, error } = await createOrder({ cartItems: state.items, formData: result.data, total, userId: user?.id ?? null });
      if (error || !orderId) { setSubmitError(error ?? "Failed to place order. Please try again."); return; }
      clearCart();
      setPlacedOrderId(orderId);
    } catch { setSubmitError("Something went wrong. Please try again."); }
    finally { setSubmitting(false); }
  };

  if (placedOrderId) return <OrderSuccess orderId={placedOrderId} />;

  if (state.items.length === 0) {
    return (
      <div className="max-w-screen-2xl mx-auto px-6 md:px-10 py-32 text-center">
        <h1 className="text-4xl font-serif text-primary mb-4">Nothing to check out</h1>
        <p className="text-on-surface/50 font-body mb-8">Add some products to your cart first.</p>
        <Link href="/collection/birthday-gifts" className="btn-primary inline-block">Browse Products</Link>
      </div>
    );
  }

  return (
    <div className="max-w-screen-2xl mx-auto px-6 md:px-10 py-16">
      <nav className="flex items-center gap-2 text-xs text-on-surface/40 font-body mb-12">
        <Link href="/" className="hover:text-secondary transition-colors">Home</Link>
        <span className="material-symbols-outlined text-sm">chevron_right</span>
        <Link href="/cart" className="hover:text-secondary transition-colors">Cart</Link>
        <span className="material-symbols-outlined text-sm">chevron_right</span>
        <span className="text-on-surface/70">Checkout</span>
      </nav>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-start">
        {/* LEFT: Form */}
        <div className="lg:col-span-7 space-y-14">
          <header>
            <span className="section-label">Secure Checkout</span>
            <h1 className="text-4xl md:text-5xl font-serif tracking-tight text-primary">Almost There</h1>
            <p className="text-on-surface/50 font-body text-sm mt-2">Fill in your delivery details below.</p>
          </header>

          {!user && (
            <div className="flex items-center justify-between bg-surface-container-low border border-outline-variant/20 rounded-xl px-5 py-4">
              <div className="flex items-center gap-3">
                <span className="material-symbols-outlined text-secondary text-lg">person</span>
                <p className="text-sm font-body text-on-surface/60">Have an account? Sign in to save your order history.</p>
              </div>
              <Link href="/account?redirect=/checkout" className="text-xs font-label uppercase tracking-widest text-secondary hover:underline shrink-0 ml-4">Sign In</Link>
            </div>
          )}

          <section>
            <Step num="01" label="Delivery Details" />
            <div className="grid grid-cols-1 md:grid-cols-2 gap-x-8 gap-y-7">
              <Field label="Full Name" error={errors.fullName} className="md:col-span-2">
                <input type="text" value={form.fullName} onChange={handleChange("fullName")} placeholder="Amara Osei" className={`input-underline ${errors.fullName ? "border-error" : ""}`} autoComplete="name" />
              </Field>
              <Field label="Phone Number" error={errors.phone} className="md:col-span-2">
                <input type="tel" value={form.phone} onChange={handleChange("phone")} placeholder="+92 300 0000000" className={`input-underline ${errors.phone ? "border-error" : ""}`} autoComplete="tel" />
              </Field>
              <Field label="Delivery Address" error={errors.address} className="md:col-span-2">
                <input type="text" value={form.address} onChange={handleChange("address")} placeholder="House 12, Street 5, Block B, DHA Phase 2" className={`input-underline ${errors.address ? "border-error" : ""}`} autoComplete="street-address" />
              </Field>
              <Field label="City" error={errors.city}>
                <input type="text" value={form.city} onChange={handleChange("city")} placeholder="Karachi" className={`input-underline ${errors.city ? "border-error" : ""}`} autoComplete="address-level2" />
              </Field>
            </div>
          </section>

          <section>
            <Step num="02" label="Payment Method" />
            <div className="bg-secondary/5 border border-secondary/20 rounded-xl p-6">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-secondary/15 rounded-xl flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-2xl text-secondary">payments</span>
                </div>
                <div className="flex-1">
                  <h3 className="font-serif text-lg text-primary mb-1">Cash on Delivery</h3>
                  <p className="text-sm text-on-surface/60 font-body leading-relaxed">Pay in cash when your order arrives. No upfront payment required.</p>
                </div>
                <div className="shrink-0 w-5 h-5 rounded-full border-2 border-secondary flex items-center justify-center">
                  <div className="w-2.5 h-2.5 rounded-full bg-secondary" />
                </div>
              </div>
            </div>
          </section>

          {submitError && (
            <div className="flex items-center gap-3 bg-error/5 border border-error/20 rounded-xl px-5 py-4 text-sm text-error font-body">
              <span className="material-symbols-outlined text-base shrink-0">error</span>{submitError}
            </div>
          )}

          <button onClick={handleSubmit} disabled={submitting}
            className="btn-primary w-full flex items-center justify-center gap-3 py-5 text-base disabled:opacity-60 disabled:cursor-not-allowed">
            {submitting ? (
              <><div className="w-4 h-4 border-2 border-on-primary/30 border-t-on-primary rounded-full animate-spin" />Placing Order…</>
            ) : (
              <><span className="material-symbols-outlined text-lg">lock</span>Place Order — {formatPrice(total)}</>
            )}
          </button>
          <p className="text-center text-[10px] text-on-surface/30 font-body -mt-8">
            By placing your order you agree to our{" "}
            <Link href="/terms" className="underline hover:text-secondary transition-colors">Terms & Conditions</Link>.
          </p>
        </div>

        {/* RIGHT: Summary */}
        <aside className="lg:col-span-5">
          <div className="sticky top-32 bg-surface-container-lowest rounded-xl p-8 editorial-shadow">
            <h2 className="font-serif text-2xl text-primary mb-8">Order Summary</h2>
            <div className="space-y-5 mb-8 max-h-80 overflow-y-auto pr-1">
              {state.items.map((item) => (
                <div key={item.product.id} className="flex gap-4">
                  <div className="relative w-16 h-20 shrink-0 rounded-lg overflow-hidden bg-surface-container-low">
                    <Image src={item.product.images[0]} alt={item.product.name} fill className="object-cover" sizes="64px" />
                    <span className="absolute top-0.5 right-0.5 w-5 h-5 bg-secondary text-on-secondary text-[8px] font-bold rounded-full flex items-center justify-center">{item.quantity}</span>
                  </div>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-body font-medium text-primary leading-tight truncate">{item.product.name}</p>
                    <div className="flex flex-wrap gap-1 mt-1">
                      {item.selectedColor && <span className="text-[9px] bg-surface-container text-on-surface/50 px-2 py-0.5 rounded-full">{item.selectedColor}</span>}
                      {item.selectedSize && <span className="text-[9px] bg-surface-container text-on-surface/50 px-2 py-0.5 rounded-full">Size {item.selectedSize}</span>}
                    </div>
                    {item.personalization && (
                      <div className="flex items-center gap-1 mt-1.5">
                        <span className="material-symbols-outlined text-secondary text-xs">auto_awesome</span>
                        <p className="text-[10px] text-secondary italic font-body truncate">"{item.personalization}"</p>
                      </div>
                    )}
                    <p className="text-sm font-body text-on-surface/60 mt-1.5">{formatPrice(item.product.price * item.quantity)}</p>
                  </div>
                </div>
              ))}
            </div>
            <div className="space-y-3 py-5 border-t border-outline-variant/20">
              <div className="flex justify-between text-sm font-body">
                <span className="text-on-surface/60">Subtotal ({itemCount} {itemCount === 1 ? "item" : "items"})</span>
                <span className="text-primary">{formatPrice(subtotal)}</span>
              </div>
              <div className="flex justify-between text-sm font-body">
                <span className="text-on-surface/60">Delivery</span>
                <span className={shippingFee === 0 ? "text-secondary font-medium" : "text-primary"}>{shippingFee === 0 ? "Free" : formatPrice(shippingFee)}</span>
              </div>
            </div>
            <div className="flex justify-between items-center py-5 border-t border-outline-variant/20">
              <span className="font-serif text-lg text-primary">Total</span>
              <span className="font-serif text-2xl text-primary">{formatPrice(total)}</span>
            </div>
            <div className="grid grid-cols-3 gap-3 mt-2">
              {[{ icon: "lock", label: "SSL Secure" },{ icon: "verified_user", label: "Safe Order" },{ icon: "payments", label: "COD Only" }].map((t) => (
                <div key={t.label} className="text-center py-3 bg-surface-container-low rounded-xl">
                  <span className="material-symbols-outlined text-secondary text-base block mb-1">{t.icon}</span>
                  <p className="text-[9px] font-label uppercase tracking-wide text-on-surface/40">{t.label}</p>
                </div>
              ))}
            </div>
          </div>
        </aside>
      </div>
    </div>
  );
}
