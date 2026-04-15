// ============================================================
// SANITIZATION — Prevent XSS in user-generated personalization
// ============================================================
import { z } from "zod";

// ─── Strip dangerous characters from personalization text ───
export function sanitizeText(input: string): string {
  return input
    .trim()
    .replace(/<[^>]*>/g, "")           // strip HTML tags
    .replace(/[<>&"'`]/g, (c) =>       // escape special chars
      ({ "<": "", ">": "", "&": "&", '"': "", "'": "", "`": "" }[c] ?? c)
    )
    .slice(0, 40);                     // hard cap at 40 chars
}

// ─── Validate logo URL (must be a blob: or data: URL for uploads) ─
export function sanitizeLogoUrl(url: string | null): string | null {
  if (!url) return null;
  // Only allow blob URLs (from FileReader) or relative paths
  if (url.startsWith("blob:") || url.startsWith("data:image/")) return url;
  return null;
}

// ─── Zod schemas for checkout form ──────────────────────────
export const checkoutSchema = z.object({
  fullName: z
    .string()
    .min(2, "Name must be at least 2 characters")
    .max(80, "Name too long")
    .regex(/^[a-zA-Z\s\u0600-\u06FF]+$/, "Name contains invalid characters"),

  phone: z
    .string()
    .min(7, "Invalid phone number")
    .max(20, "Phone number too long")
    .regex(/^[+\d\s\-()]+$/, "Invalid phone format"),

  address: z
    .string()
    .min(5, "Address too short")
    .max(200, "Address too long"),

  city: z
    .string()
    .min(2, "City name too short")
    .max(60, "City name too long")
    .regex(/^[a-zA-Z\s\u0600-\u06FF\-]+$/, "Invalid city name"),
});

export type CheckoutFormData = z.infer<typeof checkoutSchema>;

// ─── Sanitize order items before DB insert ──────────────────
export function sanitizeOrderItems(items: any[]): any[] {
  return items.map((item) => ({
    ...item,
    personalization: item.personalization
      ? {
          ...item.personalization,
          text: item.personalization.text
            ? sanitizeText(item.personalization.text)
            : undefined,
          logoUrl: sanitizeLogoUrl(item.personalization.logoUrl),
        }
      : null,
  }));
}
