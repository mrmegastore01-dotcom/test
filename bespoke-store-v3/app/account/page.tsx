"use client";

import { useState, useEffect, useCallback } from "react";
import Link from "next/link";
import Image from "next/image";
import { useAuth } from "@/lib/authContext";
import { formatPrice } from "@/lib/utils";
import { fetchUserOrders, ORDER_STATUS_CONFIG, formatOrderDate, formatOrderId } from "@/lib/orderService";
import type { OrderStatus } from "@/lib/supabase/types";
import type { Database } from "@/lib/supabase/types";

type Order = Database["public"]["Tables"]["orders"]["Row"];

// ─── Auth Panel (login / signup) ─────────────────────────────
function AuthPanel() {
  const { signIn, signUp, resetPassword } = useAuth();
  const [mode, setMode] = useState<"login" | "signup" | "reset">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [fullName, setFullName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const handleSubmit = async () => {
    setError(null); setSuccess(null); setLoading(true);
    try {
      if (mode === "login") {
        const { error } = await signIn(email, password);
        if (error) setError(error);
      } else if (mode === "signup") {
        const { error } = await signUp(email, password, fullName);
        if (error) setError(error);
        else setSuccess("Account created! Check your email to confirm.");
      } else {
        const { error } = await resetPassword(email);
        if (error) setError(error);
        else setSuccess("Password reset email sent.");
      }
    } finally { setLoading(false); }
  };

  return (
    <div className="max-w-screen-2xl mx-auto px-6 md:px-10 py-20">
      <div className="max-w-md mx-auto">
        {/* Header */}
        <span className="section-label">My Account</span>
        <h1 className="text-4xl md:text-5xl font-serif text-primary tracking-tight mb-2">
          {mode === "login" ? "Welcome Back" : mode === "signup" ? "Create Account" : "Reset Password"}
        </h1>
        <p className="text-on-surface/50 font-body text-sm mb-10">
          {mode === "login" ? "Sign in to track your orders and manage your account." : mode === "signup" ? "Join The Bespoke Editorial for a personalised experience." : "Enter your email to receive a password reset link."}
        </p>

        {/* Mode toggle */}
        {mode !== "reset" && (
          <div className="flex bg-surface-container-high rounded-xl p-1 mb-8 w-fit">
            {(["login", "signup"] as const).map((m) => (
              <button key={m} onClick={() => { setMode(m); setError(null); setSuccess(null); }}
                className={`px-6 py-2.5 rounded-lg text-xs font-label uppercase tracking-widest transition-all duration-200 ${mode === m ? "bg-surface-container-lowest text-primary shadow-ambient" : "text-on-surface/50 hover:text-primary"}`}>
                {m === "login" ? "Sign In" : "Sign Up"}
              </button>
            ))}
          </div>
        )}

        <div className="space-y-6">
          {mode === "signup" && (
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-on-surface/50 mb-2">Full Name</label>
              <input type="text" value={fullName} onChange={(e) => setFullName(e.target.value)} placeholder="Amara Osei" className="input-underline" autoComplete="name" />
            </div>
          )}
          <div>
            <label className="block text-[10px] uppercase tracking-widest text-on-surface/50 mb-2">Email</label>
            <input type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="your@email.com" className="input-underline" autoComplete="email" />
          </div>
          {mode !== "reset" && (
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-on-surface/50 mb-2">Password</label>
              <input type="password" value={password} onChange={(e) => setPassword(e.target.value)} placeholder="••••••••" className="input-underline" autoComplete={mode === "login" ? "current-password" : "new-password"} />
            </div>
          )}
          {mode === "login" && (
            <div className="flex justify-end">
              <button onClick={() => { setMode("reset"); setError(null); }} className="text-xs text-secondary hover:underline font-body">Forgot password?</button>
            </div>
          )}
        </div>

        {error && (
          <div className="flex items-center gap-2 bg-error/5 border border-error/20 rounded-xl px-4 py-3 mt-6 text-sm text-error font-body">
            <span className="material-symbols-outlined text-sm">error</span>{error}
          </div>
        )}
        {success && (
          <div className="flex items-center gap-2 bg-secondary/5 border border-secondary/20 rounded-xl px-4 py-3 mt-6 text-sm text-secondary font-body">
            <span className="material-symbols-outlined text-sm">check_circle</span>{success}
          </div>
        )}

        <div className="space-y-3 mt-8">
          <button onClick={handleSubmit} disabled={loading}
            className="btn-primary w-full flex items-center justify-center gap-2 disabled:opacity-60">
            {loading ? <div className="w-4 h-4 border-2 border-on-primary/30 border-t-on-primary rounded-full animate-spin" /> : null}
            {mode === "login" ? "Sign In" : mode === "signup" ? "Create Account" : "Send Reset Link"}
          </button>
          {mode === "reset" && (
            <button onClick={() => { setMode("login"); setError(null); setSuccess(null); }} className="btn-secondary w-full">← Back to Sign In</button>
          )}
        </div>

        <p className="text-center text-xs text-on-surface/40 font-body mt-8">
          By signing in you agree to our{" "}
          <Link href="/terms" className="text-secondary hover:underline">Terms</Link> and{" "}
          <Link href="/privacy-policy" className="text-secondary hover:underline">Privacy Policy</Link>.
        </p>
      </div>
    </div>
  );
}

// ─── Order status tracker ────────────────────────────────────
function OrderStatusTracker({ status }: { status: OrderStatus }) {
  if (status === "cancelled") {
    return (
      <div className="flex items-center gap-2 px-3 py-1.5 bg-error/10 rounded-full w-fit">
        <span className="material-symbols-outlined text-error text-sm">cancel</span>
        <span className="text-xs font-label uppercase tracking-widest text-error">Cancelled</span>
      </div>
    );
  }

  const steps: OrderStatus[] = ["pending", "processing", "shipped", "delivered"];
  const currentStep = ORDER_STATUS_CONFIG[status]?.step ?? 1;

  return (
    <div className="mt-4">
      <div className="flex items-center gap-0">
        {steps.map((step, i) => {
          const cfg = ORDER_STATUS_CONFIG[step];
          const stepNum = cfg.step;
          const isCompleted = currentStep > stepNum;
          const isActive = currentStep === stepNum;
          const isLast = i === steps.length - 1;
          return (
            <div key={step} className="flex items-center flex-1 last:flex-none">
              <div className="flex flex-col items-center gap-1.5">
                <div className={`w-7 h-7 rounded-full flex items-center justify-center transition-all ${isCompleted ? "bg-secondary" : isActive ? "bg-secondary/20 ring-2 ring-secondary ring-offset-1" : "bg-surface-container-high"}`}>
                  <span className={`material-symbols-outlined text-sm ${isCompleted ? "text-on-secondary" : isActive ? "text-secondary" : "text-on-surface/30"}`}
                    style={{ fontVariationSettings: isCompleted ? "'FILL' 1" : "'FILL' 0" }}>
                    {isCompleted ? "check" : cfg.icon}
                  </span>
                </div>
                <p className={`text-[8px] font-label uppercase tracking-wider whitespace-nowrap ${isActive ? "text-secondary font-bold" : isCompleted ? "text-on-surface/60" : "text-on-surface/30"}`}>
                  {cfg.label}
                </p>
              </div>
              {!isLast && (
                <div className={`flex-1 h-0.5 mx-1 mb-5 rounded-full transition-all ${currentStep > stepNum ? "bg-secondary" : "bg-surface-container-high"}`} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}

// ─── Order card ──────────────────────────────────────────────
function OrderCard({ order }: { order: Order }) {
  const [expanded, setExpanded] = useState(false);
  const cfg = ORDER_STATUS_CONFIG[order.status];
  const items = order.items as any[];

  return (
    <div className="bg-surface-container-lowest rounded-2xl border border-outline-variant/15 overflow-hidden editorial-shadow">
      {/* Header */}
      <div className="px-6 py-5 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-outline-variant/15">
        <div className="flex items-center gap-4">
          <div>
            <p className="text-xs font-label uppercase tracking-widest text-on-surface/40 mb-0.5">Order</p>
            <p className="font-body font-semibold text-primary">{formatOrderId(order.id)}</p>
          </div>
          <div className="w-px h-8 bg-outline-variant/20" />
          <div>
            <p className="text-xs font-label uppercase tracking-widest text-on-surface/40 mb-0.5">Date</p>
            <p className="text-sm font-body text-on-surface/70">{formatOrderDate(order.created_at)}</p>
          </div>
          <div className="w-px h-8 bg-outline-variant/20" />
          <div>
            <p className="text-xs font-label uppercase tracking-widest text-on-surface/40 mb-0.5">Total</p>
            <p className="font-serif font-semibold text-primary">{formatPrice(order.total_price)}</p>
          </div>
        </div>
        <div className="flex items-center gap-3">
          <div className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full ${cfg.bgColor}`}>
            <span className={`material-symbols-outlined text-sm ${cfg.color}`}>{cfg.icon}</span>
            <span className={`text-[10px] font-label uppercase tracking-widest ${cfg.color}`}>{cfg.label}</span>
          </div>
          <button onClick={() => setExpanded(!expanded)}
            className="w-8 h-8 rounded-lg bg-surface-container-high flex items-center justify-center hover:bg-secondary/10 transition-colors">
            <span className={`material-symbols-outlined text-sm transition-transform duration-200 ${expanded ? "rotate-180" : ""}`}>expand_more</span>
          </button>
        </div>
      </div>

      {/* Status tracker */}
      <div className="px-6 py-5 border-b border-outline-variant/10">
        <OrderStatusTracker status={order.status} />
      </div>

      {/* Product thumbnails (always visible) */}
      <div className="px-6 py-4 flex items-center gap-3 flex-wrap">
        {items.slice(0, 4).map((item: any, i: number) => (
          <div key={i} className="relative w-12 h-14 rounded-lg overflow-hidden bg-surface-container-low shrink-0">
            {item.productImage && (
              <Image src={item.productImage} alt={item.productName} fill className="object-cover" sizes="48px" />
            )}
          </div>
        ))}
        {items.length > 4 && (
          <span className="text-xs text-on-surface/50 font-body">+{items.length - 4} more</span>
        )}
        <button onClick={() => setExpanded(!expanded)} className="ml-auto text-xs font-label uppercase tracking-widest text-secondary hover:underline">
          {expanded ? "Hide" : "View"} Details
        </button>
      </div>

      {/* Expanded details */}
      {expanded && (
        <div className="border-t border-outline-variant/15 animate-fade-in">
          <div className="px-6 py-6 space-y-5">
            {items.map((item: any, i: number) => (
              <div key={i} className="flex gap-4">
                <div className="relative w-16 h-20 shrink-0 rounded-xl overflow-hidden bg-surface-container-low">
                  {item.productImage && <Image src={item.productImage} alt={item.productName} fill className="object-cover" sizes="64px" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <p className="text-sm font-body font-medium text-primary">{item.productName}</p>
                      <div className="flex flex-wrap gap-1 mt-1">
                        {item.selectedColor && <span className="text-[9px] bg-surface-container text-on-surface/50 px-2 py-0.5 rounded-full">{item.selectedColor}</span>}
                        {item.selectedSize && <span className="text-[9px] bg-surface-container text-on-surface/50 px-2 py-0.5 rounded-full">Size {item.selectedSize}</span>}
                        <span className="text-[9px] bg-surface-container text-on-surface/50 px-2 py-0.5 rounded-full">Qty {item.quantity}</span>
                      </div>
                      {item.personalization?.mode === "custom" && (
                        <div className="mt-2 bg-secondary/5 border border-secondary/15 rounded-lg px-3 py-2">
                          <p className="text-[9px] font-label uppercase tracking-widest text-secondary mb-0.5">Personalized</p>
                          {item.personalization.text && (
                            <p className="text-xs font-body text-primary italic">"{item.personalization.text}"</p>
                          )}
                          {item.personalization.templateName && (
                            <p className="text-[9px] text-on-surface/50 font-body mt-0.5">Template: {item.personalization.templateName}</p>
                          )}
                        </div>
                      )}
                    </div>
                    <p className="text-sm font-body font-medium text-primary shrink-0">{formatPrice(item.price * item.quantity)}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Shipping info */}
          <div className="px-6 pb-6 pt-2 border-t border-outline-variant/10 mt-2">
            <p className="text-[10px] font-label uppercase tracking-widest text-on-surface/40 mb-3">Delivery Address</p>
            <div className="flex items-start gap-2">
              <span className="material-symbols-outlined text-secondary text-sm shrink-0 mt-0.5">location_on</span>
              <p className="text-sm font-body text-on-surface/70">
                {order.shipping_name} · {order.shipping_phone}<br />
                {order.shipping_address}, {order.shipping_city}
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Authenticated Account View ──────────────────────────────
function AccountView() {
  const { user, signOut } = useAuth();
  const [activeTab, setActiveTab] = useState<"orders" | "profile">("orders");
  const [orders, setOrders] = useState<Order[]>([]);
  const [loadingOrders, setLoadingOrders] = useState(true);

  const loadOrders = useCallback(async () => {
    if (!user) return;
    setLoadingOrders(true);
    const { orders } = await fetchUserOrders(user.id);
    setOrders(orders as Order[]);
    setLoadingOrders(false);
  }, [user]);

  useEffect(() => { loadOrders(); }, [loadOrders]);

  return (
    <div className="max-w-screen-2xl mx-auto px-6 md:px-10 py-16">
      {/* Header */}
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
        <div>
          <span className="section-label">My Account</span>
          <h1 className="text-4xl md:text-5xl font-serif text-primary tracking-tight">
            {user?.user_metadata?.full_name ? `Hello, ${user.user_metadata.full_name.split(" ")[0]}` : "My Account"}
          </h1>
          <p className="text-on-surface/50 font-body text-sm mt-1">{user?.email}</p>
        </div>
        <button onClick={signOut}
          className="flex items-center gap-2 text-xs font-label uppercase tracking-widest text-error hover:bg-error/5 px-4 py-2.5 rounded-xl transition-colors border border-error/20 w-fit">
          <span className="material-symbols-outlined text-sm">logout</span>Sign Out
        </button>
      </div>

      {/* Tabs */}
      <div className="flex bg-surface-container-high rounded-xl p-1 mb-10 w-fit">
        {([["orders", "Orders", "receipt_long"], ["profile", "Profile", "person"]] as const).map(([id, label, icon]) => (
          <button key={id} onClick={() => setActiveTab(id)}
            className={`flex items-center gap-2 px-6 py-2.5 rounded-lg text-xs font-label uppercase tracking-widest transition-all duration-200 ${activeTab === id ? "bg-surface-container-lowest text-primary shadow-ambient" : "text-on-surface/50 hover:text-primary"}`}>
            <span className="material-symbols-outlined text-sm">{icon}</span>{label}
          </button>
        ))}
      </div>

      {/* Orders tab */}
      {activeTab === "orders" && (
        <div>
          {loadingOrders ? (
            <div className="space-y-4">
              {[1, 2].map((i) => (
                <div key={i} className="h-40 bg-surface-container-low rounded-2xl animate-pulse" />
              ))}
            </div>
          ) : orders.length === 0 ? (
            <div className="flex flex-col items-center justify-center py-24 text-center bg-surface-container-low rounded-2xl">
              <span className="material-symbols-outlined text-6xl text-outline-variant mb-5">receipt_long</span>
              <h3 className="font-serif text-2xl text-primary mb-2">No orders yet</h3>
              <p className="text-sm text-on-surface/50 font-body mb-8 max-w-xs">When you place your first order, it will appear here.</p>
              <Link href="/collection/birthday-gifts" className="btn-primary inline-block">Shop Now</Link>
            </div>
          ) : (
            <div className="space-y-6">
              <p className="text-sm font-body text-on-surface/50">
                {orders.length} {orders.length === 1 ? "order" : "orders"} found
              </p>
              {orders.map((order) => (
                <OrderCard key={order.id} order={order} />
              ))}
            </div>
          )}
        </div>
      )}

      {/* Profile tab */}
      {activeTab === "profile" && (
        <div className="max-w-xl">
          <div className="bg-surface-container-lowest rounded-2xl p-8 editorial-shadow space-y-6">
            <h2 className="font-serif text-2xl text-primary mb-2">Profile Details</h2>
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-on-surface/50 mb-2">Email</label>
              <p className="text-sm font-body text-primary">{user?.email}</p>
            </div>
            <div>
              <label className="block text-[10px] uppercase tracking-widest text-on-surface/50 mb-2">Member Since</label>
              <p className="text-sm font-body text-primary">
                {user?.created_at ? new Date(user.created_at).toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" }) : "—"}
              </p>
            </div>
            <div className="pt-4 border-t border-outline-variant/20">
              <p className="text-xs text-on-surface/40 font-body">
                To update your name, phone, or delivery address, contact us at{" "}
                <a href="mailto:hello@thebespoke.com" className="text-secondary hover:underline">hello@thebespoke.com</a>
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

// ─── Page ─────────────────────────────────────────────────────
export default function AccountPage() {
  const { user, loading } = useAuth();

  if (loading) {
    return (
      <div className="max-w-screen-2xl mx-auto px-6 md:px-10 py-32 flex items-center justify-center">
        <div className="spinner" />
      </div>
    );
  }

  if (!user) return <AuthPanel />;
  return <AccountView />;
}
