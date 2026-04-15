"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import { Product } from "@/lib/mockData";
import { PersonalizationState } from "@/lib/personalization";

interface LivePreviewProps {
  product: Product;
  selectedImage: number;
  personalization: PersonalizationState;
  selectedColor: { name: string; hex: string };
}

export default function LivePreview({
  product,
  selectedImage,
  personalization,
  selectedColor,
}: LivePreviewProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState<"text" | "logo" | null>(null);
  const [hint, setHint] = useState(true);

  // Hide hint after first interaction
  useEffect(() => {
    const timer = setTimeout(() => setHint(false), 3500);
    return () => clearTimeout(timer);
  }, []);

  const template = personalization.selectedTemplate;
  const imageUrl = product.images[selectedImage] ?? product.images[0];

  // Convert percentage position to CSS values
  const toPct = (val: number) => `${val}%`;

  return (
    <div className="flex flex-col gap-3">
      {/* Canvas */}
      <div
        ref={containerRef}
        className="relative aspect-[4/5] bg-surface-container-low rounded-xl overflow-hidden select-none"
        style={{ cursor: isDragging ? "grabbing" : "default" }}
      >
        {/* Base product image */}
        <Image
          src={imageUrl}
          alt={product.name}
          fill
          className="object-cover"
          sizes="(max-width: 1024px) 100vw, 50vw"
          priority
          draggable={false}
        />

        {/* Template overlay tint (subtle) */}
        {template && (
          <div
            className="absolute inset-0 pointer-events-none transition-opacity duration-500"
            style={{ opacity: 0.06, background: template.preview }}
          />
        )}

        {/* Color tint overlay */}
        <div
          className="absolute inset-0 pointer-events-none transition-opacity duration-500"
          style={{
            opacity: 0.08,
            backgroundColor: selectedColor.hex,
          }}
        />

        {/* Logo overlay */}
        {personalization.logoUrl && (
          <div
            className="absolute pointer-events-none"
            style={{
              left: toPct(personalization.logoPosition.x),
              top: toPct(personalization.logoPosition.y),
              transform: "translate(-50%, -50%)",
              zIndex: 10,
            }}
          >
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={personalization.logoUrl}
              alt="Logo"
              className="max-w-[80px] max-h-[60px] object-contain drop-shadow-lg"
              draggable={false}
            />
          </div>
        )}

        {/* Text overlay */}
        {personalization.text && template && (
          <div
            className="absolute pointer-events-none"
            style={{
              left: toPct(personalization.textPosition.x),
              top: toPct(personalization.textPosition.y),
              transform: "translate(-50%, -50%)",
              textAlign: template.overlayStyle.textAlign,
              zIndex: 10,
              maxWidth: "70%",
            }}
          >
            <span
              className="inline-block leading-tight drop-shadow-md"
              style={{
                color: template.overlayStyle.textColor,
                fontFamily: template.overlayStyle.fontFamily,
                fontSize: template.overlayStyle.fontSize,
                letterSpacing: template.overlayStyle.letterSpacing,
                textTransform: (template.overlayStyle.textTransform as any) || "none",
                padding: template.overlayStyle.padding,
                borderRadius: template.overlayStyle.borderRadius,
                border: template.overlayStyle.border,
                background: template.overlayStyle.background,
                whiteSpace: "nowrap",
                textShadow: "0 1px 3px rgba(0,0,0,0.3)",
              }}
            >
              {personalization.text}
            </span>
          </div>
        )}

        {/* Hint overlay */}
        {hint && (
          <div className="absolute bottom-4 left-4 right-4 flex items-center justify-center pointer-events-none z-20">
            <div className="flex items-center gap-2 bg-primary/80 backdrop-blur-sm text-on-primary px-4 py-2 rounded-full">
              <span className="material-symbols-outlined text-sm">open_with</span>
              <span className="text-[10px] font-label uppercase tracking-widest">
                Adjust positions in Position tab
              </span>
            </div>
          </div>
        )}

        {/* Watermark */}
        <div className="absolute bottom-3 right-3 text-[8px] font-label uppercase tracking-[0.2em] text-white/40 pointer-events-none z-20">
          Preview
        </div>

        {/* Template name badge */}
        {template && (
          <div className="absolute top-3 left-3 z-20 pointer-events-none">
            <div className="flex items-center gap-1.5 bg-primary/70 backdrop-blur-sm text-on-primary px-3 py-1.5 rounded-full">
              <span className="material-symbols-outlined text-xs">style</span>
              <span className="text-[9px] font-label uppercase tracking-widest">{template.name}</span>
            </div>
          </div>
        )}
      </div>

      {/* Status / info row */}
      <div className="flex items-center gap-3 px-1">
        {/* Active elements */}
        <div className="flex items-center gap-2 flex-1 flex-wrap">
          {personalization.text && (
            <span className="flex items-center gap-1 text-[9px] font-label uppercase tracking-widest text-secondary bg-secondary/10 px-2.5 py-1 rounded-full">
              <span className="material-symbols-outlined text-xs">text_fields</span>
              Text
            </span>
          )}
          {personalization.logoUrl && (
            <span className="flex items-center gap-1 text-[9px] font-label uppercase tracking-widest text-secondary bg-secondary/10 px-2.5 py-1 rounded-full">
              <span className="material-symbols-outlined text-xs">image</span>
              Logo
            </span>
          )}
          {template && (
            <span className="flex items-center gap-1 text-[9px] font-label uppercase tracking-widest text-secondary bg-secondary/10 px-2.5 py-1 rounded-full">
              <span className="material-symbols-outlined text-xs">style</span>
              {template.name}
            </span>
          )}
        </div>

        {/* Color indicator */}
        <div className="flex items-center gap-1.5 shrink-0">
          <div
            className="w-3.5 h-3.5 rounded-full ring-1 ring-outline-variant/30"
            style={{ backgroundColor: selectedColor.hex }}
          />
          <span className="text-[9px] font-label uppercase tracking-widest text-on-surface/40">
            {selectedColor.name}
          </span>
        </div>
      </div>

      {/* Empty state */}
      {!personalization.text && !personalization.logoUrl && (
        <div className="text-center py-2">
          <p className="text-[10px] text-on-surface/35 font-body">
            Add text or a logo in the panel to see your design here.
          </p>
        </div>
      )}
    </div>
  );
}
