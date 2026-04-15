// ============================================================
// SUPABASE DATABASE TYPES
// Auto-generate from: npx supabase gen types typescript --linked
// ============================================================

export type Json =
  | string
  | number
  | boolean
  | null
  | { [key: string]: Json | undefined }
  | Json[];

// ─── Personalization data stored in orders / cart ──────────
export type PersonalizationData = {
  mode: "none" | "custom";
  text?: string;
  logoUrl?: string | null;
  templateId?: string | null;
  templateName?: string | null;
  textPosition?: { x: number; y: number };
  logoPosition?: { x: number; y: number };
};

// ─── Order item stored as JSON in orders.items ─────────────
export type OrderItem = {
  productId: string;
  productSlug: string;
  productName: string;
  productImage: string;
  price: number;
  quantity: number;
  selectedColor?: string;
  selectedSize?: string;
  personalization?: PersonalizationData;
};

export type OrderStatus = "pending" | "processing" | "shipped" | "delivered" | "cancelled";

export interface Database {
  public: {
    Tables: {
      // ── profiles ──────────────────────────────────────────
      profiles: {
        Row: {
          id: string;               // references auth.users(id)
          email: string;
          full_name: string | null;
          phone: string | null;
          default_address: string | null;
          default_city: string | null;
          created_at: string;
          updated_at: string;
        };
        Insert: {
          id: string;
          email: string;
          full_name?: string | null;
          phone?: string | null;
          default_address?: string | null;
          default_city?: string | null;
        };
        Update: {
          full_name?: string | null;
          phone?: string | null;
          default_address?: string | null;
          default_city?: string | null;
          updated_at?: string;
        };
      };

      // ── orders ────────────────────────────────────────────
      orders: {
        Row: {
          id: string;
          user_id: string | null;   // null for guest orders
          items: OrderItem[];       // JSON array
          total_price: number;
          status: OrderStatus;
          payment_method: "COD";
          // Shipping info
          shipping_name: string;
          shipping_phone: string;
          shipping_address: string;
          shipping_city: string;
          // Timestamps
          created_at: string;
          updated_at: string;
          notes: string | null;
        };
        Insert: {
          id?: string;
          user_id?: string | null;
          items: OrderItem[];
          total_price: number;
          status?: OrderStatus;
          payment_method: "COD";
          shipping_name: string;
          shipping_phone: string;
          shipping_address: string;
          shipping_city: string;
          notes?: string | null;
        };
        Update: {
          status?: OrderStatus;
          notes?: string | null;
          updated_at?: string;
        };
      };

      // ── cart_items ────────────────────────────────────────
      cart_items: {
        Row: {
          id: string;
          user_id: string;
          product_id: string;
          product_slug: string;
          product_name: string;
          product_image: string;
          price: number;
          quantity: number;
          selected_color: string | null;
          selected_size: string | null;
          personalization: PersonalizationData | null;
          created_at: string;
        };
        Insert: {
          id?: string;
          user_id: string;
          product_id: string;
          product_slug: string;
          product_name: string;
          product_image: string;
          price: number;
          quantity: number;
          selected_color?: string | null;
          selected_size?: string | null;
          personalization?: PersonalizationData | null;
        };
        Update: {
          quantity?: number;
          personalization?: PersonalizationData | null;
        };
      };
    };
    Views: Record<string, never>;
    Functions: Record<string, never>;
    Enums: {
      order_status: OrderStatus;
    };
  };
}
