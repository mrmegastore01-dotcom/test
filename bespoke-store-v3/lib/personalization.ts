// ============================================================
// PERSONALIZATION SYSTEM — Types & Mock Data
// ============================================================

export type PersonalizationMode = "none" | "custom";

export type TextPosition = { x: number; y: number };
export type LogoPosition = { x: number; y: number };

export type Template = {
  id: string;
  name: string;
  description: string;
  preview: string; // CSS gradient or color used in preview swatch
  overlayStyle: {
    background?: string;
    border?: string;
    textColor: string;
    textAlign: "left" | "center" | "right";
    fontFamily: string;
    fontSize: string;
    letterSpacing: string;
    textTransform?: string;
    padding: string;
    borderRadius: string;
  };
  defaultTextPosition: TextPosition;
  defaultLogoPosition: LogoPosition;
  availableFor: string[]; // product categories
};

export const TEMPLATES: Template[] = [
  {
    id: "classic-serif",
    name: "Classic Serif",
    description: "Timeless elegance with centered serif typography",
    preview: "linear-gradient(135deg, #2c2c2e 0%, #171819 100%)",
    overlayStyle: {
      textColor: "#f5f0e8",
      textAlign: "center",
      fontFamily: "'Noto Serif', serif",
      fontSize: "18px",
      letterSpacing: "0.12em",
      padding: "12px 20px",
      borderRadius: "4px",
    },
    defaultTextPosition: { x: 50, y: 65 },
    defaultLogoPosition: { x: 50, y: 30 },
    availableFor: ["tumbler", "mug", "water-bottle", "t-shirt"],
  },
  {
    id: "minimal-gold",
    name: "Minimal Gold",
    description: "Refined gold text on a clean canvas",
    preview: "linear-gradient(135deg, #b8860b 0%, #d4a843 100%)",
    overlayStyle: {
      textColor: "#b8860b",
      textAlign: "center",
      fontFamily: "'Manrope', sans-serif",
      fontSize: "13px",
      letterSpacing: "0.3em",
      textTransform: "uppercase",
      padding: "10px 16px",
      borderRadius: "2px",
    },
    defaultTextPosition: { x: 50, y: 70 },
    defaultLogoPosition: { x: 50, y: 25 },
    availableFor: ["tumbler", "mug", "water-bottle"],
  },
  {
    id: "bold-impact",
    name: "Bold Impact",
    description: "High contrast block lettering for maximum presence",
    preview: "linear-gradient(135deg, #735a3a 0%, #8a6e48 100%)",
    overlayStyle: {
      textColor: "#ffffff",
      textAlign: "center",
      fontFamily: "'Manrope', sans-serif",
      fontSize: "22px",
      letterSpacing: "0.05em",
      padding: "14px 24px",
      borderRadius: "6px",
    },
    defaultTextPosition: { x: 50, y: 60 },
    defaultLogoPosition: { x: 50, y: 20 },
    availableFor: ["t-shirt", "tumbler"],
  },
  {
    id: "script-soft",
    name: "Script & Soft",
    description: "Flowing handwritten style, perfect for gifts",
    preview: "linear-gradient(135deg, #e8b4b0 0%, #d4a0a0 100%)",
    overlayStyle: {
      textColor: "#2c1810",
      textAlign: "center",
      fontFamily: "'Noto Serif', serif",
      fontSize: "20px",
      letterSpacing: "0.04em",
      padding: "10px 18px",
      borderRadius: "8px",
    },
    defaultTextPosition: { x: 50, y: 68 },
    defaultLogoPosition: { x: 50, y: 28 },
    availableFor: ["mug", "t-shirt", "tumbler", "water-bottle"],
  },
  {
    id: "editorial-mono",
    name: "Editorial Mono",
    description: "Modern monospace for a technical, editorial feel",
    preview: "linear-gradient(135deg, #1a1c1c 0%, #2f3131 100%)",
    overlayStyle: {
      border: "1px solid rgba(255,255,255,0.25)",
      textColor: "#f9f9f9",
      textAlign: "left",
      fontFamily: "'Courier New', monospace",
      fontSize: "12px",
      letterSpacing: "0.15em",
      textTransform: "uppercase",
      padding: "12px 16px",
      borderRadius: "2px",
    },
    defaultTextPosition: { x: 20, y: 72 },
    defaultLogoPosition: { x: 20, y: 20 },
    availableFor: ["tumbler", "water-bottle", "t-shirt"],
  },
  {
    id: "sage-whisper",
    name: "Sage Whisper",
    description: "Gentle, organic styling for nature-inspired gifts",
    preview: "linear-gradient(135deg, #8aab8e 0%, #6d9172 100%)",
    overlayStyle: {
      textColor: "#1e3420",
      textAlign: "center",
      fontFamily: "'Noto Serif', serif",
      fontSize: "15px",
      letterSpacing: "0.08em",
      padding: "10px 18px",
      borderRadius: "20px",
    },
    defaultTextPosition: { x: 50, y: 72 },
    defaultLogoPosition: { x: 50, y: 30 },
    availableFor: ["mug", "tumbler", "water-bottle"],
  },
];

export const getTemplatesForCategory = (category: string): Template[] =>
  TEMPLATES.filter((t) => t.availableFor.includes(category));

export type PersonalizationState = {
  mode: PersonalizationMode;
  text: string;
  logoUrl: string | null;
  textPosition: TextPosition;
  logoPosition: LogoPosition;
  selectedTemplate: Template | null;
};

export const DEFAULT_PERSONALIZATION: PersonalizationState = {
  mode: "none",
  text: "",
  logoUrl: null,
  textPosition: { x: 50, y: 65 },
  logoPosition: { x: 50, y: 30 },
  selectedTemplate: null,
};
