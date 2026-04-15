// ============================================================
// ORDER SERVICE — Supabase order operations
// ============================================================
import { createClient } from "@/lib/supabase/client";
import type { OrderItem, OrderStatus } from "@/lib/supabase/types";
import { sanitizeOrderItems } from "@/lib/sanitize";
import type { CartItem } from "@/lib/cartContext";
import type { CheckoutFormData } from "@/lib/sanitize";

// ─── Convert cart items to order items ──────────────────────
export function cartItemsToOrderItems(cartItems: CartItem[]): OrderItem[] {
  return sanitizeOrderItems(
    cartItems.map((item) => ({
      productId: item.product.id,
      productSlug: item.product.slug,
      productName: item.product.name,
      productImage: item.product.images[0] ?? "",
      price: item.product.price,
      quantity: item.quantity,
      selectedColor: item.selectedColor,
      selectedSize: item.selectedSize,
      personalization: item.personalization
        ? {
            mode: "custom",
            text: item.personalization,
            templateId: item.personalizationTemplate ?? null,
            logoUrl: item.personalizationLogoUrl ?? null,
          }
        : { mode: "none" },
    }))
  );
}

// ─── Create an order ────────────────────────────────────────
export async function createOrder({
  cartItems,
  formData,
  total,
  userId,
}: {
  cartItems: CartItem[];
  formData: CheckoutFormData;
  total: number;
  userId: string | null;
}): Promise<{ orderId: string | null; error: string | null }> {
  const supabase = createClient();

  const orderItems = cartItemsToOrderItems(cartItems);

  const { data, error } = await supabase
    .from("orders")
    .insert({
      user_id: userId,
      items: orderItems as any,
      total_price: total,
      status: "pending",
      payment_method: "COD",
      shipping_name: formData.fullName,
      shipping_phone: formData.phone,
      shipping_address: formData.address,
      shipping_city: formData.city,
    })
    .select("id")
    .single();

  if (error) {
    console.error("Order creation error:", error);
    return { orderId: null, error: error.message };
  }

  return { orderId: data.id, error: null };
}

// ─── Fetch user orders ───────────────────────────────────────
export async function fetchUserOrders(userId: string) {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("user_id", userId)
    .order("created_at", { ascending: false });

  if (error) return { orders: [], error: error.message };
  return { orders: data ?? [], error: null };
}

// ─── Fetch single order (with ownership check) ──────────────
export async function fetchOrder(orderId: string, userId: string) {
  const supabase = createClient();

  const { data, error } = await supabase
    .from("orders")
    .select("*")
    .eq("id", orderId)
    .eq("user_id", userId)   // RLS + explicit check
    .single();

  if (error) return { order: null, error: error.message };
  return { order: data, error: null };
}

// ─── Status display helpers ──────────────────────────────────
export const ORDER_STATUS_CONFIG: Record<
  OrderStatus,
  { label: string; icon: string; color: string; bgColor: string; step: number }
> = {
  pending: {
    label: "Order Placed",
    icon: "pending",
    color: "text-secondary",
    bgColor: "bg-secondary/10",
    step: 1,
  },
  processing: {
    label: "Processing",
    icon: "build",
    color: "text-blue-600",
    bgColor: "bg-blue-50",
    step: 2,
  },
  shipped: {
    label: "Shipped",
    icon: "local_shipping",
    color: "text-purple-600",
    bgColor: "bg-purple-50",
    step: 3,
  },
  delivered: {
    label: "Delivered",
    icon: "check_circle",
    color: "text-green-600",
    bgColor: "bg-green-50",
    step: 4,
  },
  cancelled: {
    label: "Cancelled",
    icon: "cancel",
    color: "text-error",
    bgColor: "bg-error/10",
    step: 0,
  },
};

export function formatOrderDate(dateStr: string): string {
  return new Date(dateStr).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}

export function formatOrderId(id: string): string {
  return `#BSP-${id.slice(0, 8).toUpperCase()}`;
}
