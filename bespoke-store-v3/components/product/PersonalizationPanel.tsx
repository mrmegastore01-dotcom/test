"use client";

import { useRef, useState } from "react";
import { Product } from "@/lib/mockData";
import { PersonalizationState, Template } from "@/lib/personalization";

interface PersonalizationPanelProps {
  product: Product;
  personalization: PersonalizationState;
  templates: Template[];
  onUpdate: (updates: Partial<PersonalizationState>) => void;
  onTemplateSelect: (template: Template) => void;
  onOpenPreview: () => void;
}

// ─── Slider control ─────────────────────────────────────────
function PositionSlider({
  label,
  value,
  onChange,
  icon,
}: {
  label: string;
  value: number;
  onChange: (v: number) => void;
  icon: string;
}) {
  return (
    <div className="flex items-center gap-3">
      <span className="material-symbols-outlined text-on-surface/40 text-sm w-4 shrink-0">{icon}</span>
      <span className="text-[10px] font-label uppercase tracking-wider text-on-surface/50 w-4 shrink-0">{label}</span>
      <input
        type="range"
        min={5}
        max={95}
        value={value}
        onChange={(e) => onChange(Number(e.target.value))}
        className="flex-1 h-1.5 appearance-none bg-surface-container-high rounded-full cursor-pointer accent-secondary"
        style={{
          background: `linear-gradient(to right, #735a3a ${value}%, #e8e8e8 ${value}%)`,
        }}
      />
      <span className="text-[10px] font-body text-on-surface/40 w-6 text-right tabular-nums">{value}</span>
    </div>
  );
}

// ─── Template Card ──────────────────────────────────────────
function TemplateCard({
  template,
  isSelected,
  onSelect,
}: {
  template: Template;
  isSelected: boolean;
  onSelect: () => void;
}) {
  return (
    <button
      onClick={onSelect}
      className={`relative flex flex-col items-center gap-2 p-0 rounded-xl overflow-hidden transition-all duration-200 group ${
        isSelected
          ? "ring-2 ring-secondary ring-offset-1 scale-[1.02]"
          : "hover:ring-1 hover:ring-secondary/40 hover:scale-[1.01]"
      }`}
    >
      {/* Swatch preview */}
      <div
        className="w-full h-16 flex items-end justify-center pb-2 relative overflow-hidden"
        style={{ background: template.preview }}
      >
        <span
          className="text-[11px] font-body truncate max-w-[90%] px-2 py-0.5 rounded leading-snug"
          style={{
            color: template.overlayStyle.textColor,
            fontFamily: template.overlayStyle.fontFamily,
            letterSpacing: template.overlayStyle.letterSpacing,
            textTransform: (template.overlayStyle.textTransform as any) || "none",
            fontSize: "10px",
          }}
        >
          Your Text
        </span>
      </div>
      {/* Label */}
      <div className="px-2 pb-2 text-center">
        <p className="text-[10px] font-label uppercase tracking-widest text-primary leading-tight">{template.name}</p>
      </div>

      {isSelected && (
        <div className="absolute top-1.5 right-1.5 w-4 h-4 bg-secondary rounded-full flex items-center justify-center">
          <span className="material-symbols-outlined text-on-secondary" style={{ fontSize: "10px" }}>
            check
          </span>
        </div>
      )}
    </button>
  );
}

// ─── Main Panel ─────────────────────────────────────────────
export default function PersonalizationPanel({
  product,
  personalization,
  templates,
  onUpdate,
  onTemplateSelect,
  onOpenPreview,
}: PersonalizationPanelProps) {
  const fileInputRef = useRef<HTMLInputElement>(null);
  const [activeSection, setActiveSection] = useState<"text" | "logo" | "position" | "templates">("text");

  const handleLogoUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const url = URL.createObjectURL(file);
    onUpdate({ logoUrl: url });
  };

  const removeLogo = () => {
    onUpdate({ logoUrl: null });
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  const sections = [
    { id: "text", label: "Text", icon: "text_fields" },
    { id: "logo", label: "Logo", icon: "image" },
    { id: "position", label: "Position", icon: "open_with" },
    { id: "templates", label: "Templates", icon: "style" },
  ] as const;

  return (
    <div className="border border-secondary/20 rounded-2xl overflow-hidden bg-surface-container-lowest shadow-ambient">
      {/* Panel header */}
      <div className="flex items-center justify-between px-5 py-4 bg-secondary/5 border-b border-secondary/15">
        <div className="flex items-center gap-2">
          <span className="material-symbols-outlined text-secondary text-base">auto_awesome</span>
          <p className="text-xs font-label uppercase tracking-widest text-secondary">Personalization Studio</p>
        </div>
        <button
          onClick={onOpenPreview}
          className="flex items-center gap-1.5 text-[10px] font-label uppercase tracking-widest text-secondary hover:text-primary transition-colors"
        >
          <span className="material-symbols-outlined text-sm">visibility</span>
          Live Preview
        </button>
      </div>

      {/* Section tabs */}
      <div className="flex border-b border-outline-variant/15">
        {sections.map((sec) => (
          <button
            key={sec.id}
            onClick={() => setActiveSection(sec.id)}
            className={`flex-1 flex flex-col items-center gap-1 py-3 text-[9px] font-label uppercase tracking-widest transition-all duration-200 ${
              activeSection === sec.id
                ? "text-secondary border-b-2 border-secondary bg-secondary/5"
                : "text-on-surface/40 hover:text-on-surface/70"
            }`}
          >
            <span className="material-symbols-outlined text-base">{sec.icon}</span>
            {sec.label}
          </button>
        ))}
      </div>

      {/* Section content */}
      <div className="p-5">
        {/* ── TEXT ── */}
        {activeSection === "text" && (
          <div className="space-y-5">
            <div>
              <label className="text-[10px] font-label uppercase tracking-widest text-on-surface/50 block mb-2">
                Your Text
                <span className="float-right text-on-surface/30 normal-case tracking-normal">
                  {personalization.text.length}/40
                </span>
              </label>
              <input
                type="text"
                value={personalization.text}
                onChange={(e) => onUpdate({ text: e.target.value.slice(0, 40) })}
                placeholder="e.g. Happy Birthday Sarah 🎂"
                className="w-full bg-surface-container-low border border-outline-variant/20 rounded-xl px-4 py-3 text-sm font-body text-primary placeholder:text-on-surface/30 focus:outline-none focus:border-secondary/50 transition-colors"
                style={{
                  fontFamily: personalization.selectedTemplate?.overlayStyle.fontFamily ?? "inherit",
                  letterSpacing: personalization.selectedTemplate?.overlayStyle.letterSpacing ?? "normal",
                }}
              />
              <p className="text-[10px] text-on-surface/35 font-body mt-2">
                Font style is determined by your chosen template below.
              </p>
            </div>

            {/* Font preview */}
            {personalization.selectedTemplate && (
              <div
                className="rounded-xl p-4 flex items-center justify-center min-h-[72px]"
                style={{ background: personalization.selectedTemplate.preview }}
              >
                <span
                  className="text-center leading-tight"
                  style={{
                    color: personalization.selectedTemplate.overlayStyle.textColor,
                    fontFamily: personalization.selectedTemplate.overlayStyle.fontFamily,
                    fontSize: personalization.selectedTemplate.overlayStyle.fontSize,
                    letterSpacing: personalization.selectedTemplate.overlayStyle.letterSpacing,
                    textTransform: (personalization.selectedTemplate.overlayStyle.textTransform as any) || "none",
                  }}
                >
                  {personalization.text || "Your Text Here"}
                </span>
              </div>
            )}

            {!personalization.text && (
              <div className="flex flex-wrap gap-2">
                {["Happy Birthday", "With Love", "Est. 2024", "My Name"].map((suggestion) => (
                  <button
                    key={suggestion}
                    onClick={() => onUpdate({ text: suggestion })}
                    className="text-[10px] font-body px-3 py-1.5 rounded-full border border-outline-variant/20 text-on-surface/50 hover:border-secondary/40 hover:text-secondary transition-colors"
                  >
                    {suggestion}
                  </button>
                ))}
              </div>
            )}
          </div>
        )}

        {/* ── LOGO ── */}
        {activeSection === "logo" && (
          <div className="space-y-4">
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleLogoUpload}
              className="hidden"
            />

            {personalization.logoUrl ? (
              <div className="space-y-4">
                {/* Logo preview */}
                <div className="relative bg-surface-container-low rounded-xl p-4 flex items-center justify-center min-h-[120px] border border-outline-variant/15">
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img
                    src={personalization.logoUrl}
                    alt="Your logo"
                    className="max-h-24 max-w-full object-contain rounded-lg"
                  />
                  <button
                    onClick={removeLogo}
                    className="absolute top-2 right-2 w-7 h-7 bg-error/10 rounded-full flex items-center justify-center hover:bg-error/20 transition-colors"
                    aria-label="Remove logo"
                  >
                    <span className="material-symbols-outlined text-error text-sm">close</span>
                  </button>
                </div>
                <button
                  onClick={() => fileInputRef.current?.click()}
                  className="w-full py-2.5 text-xs font-label uppercase tracking-widest border border-secondary/20 rounded-xl text-secondary hover:bg-secondary/5 transition-colors"
                >
                  Replace Logo
                </button>
              </div>
            ) : (
              <button
                onClick={() => fileInputRef.current?.click()}
                className="w-full flex flex-col items-center gap-3 py-10 border-2 border-dashed border-outline-variant/30 rounded-xl hover:border-secondary/40 hover:bg-secondary/5 transition-all duration-200 group"
              >
                <div className="w-12 h-12 rounded-xl bg-surface-container-high flex items-center justify-center group-hover:bg-secondary/10 transition-colors">
                  <span className="material-symbols-outlined text-on-surface/40 group-hover:text-secondary transition-colors text-2xl">upload</span>
                </div>
                <div className="text-center">
                  <p className="text-xs font-label uppercase tracking-widest text-on-surface/50 group-hover:text-secondary transition-colors">Upload Logo</p>
                  <p className="text-[10px] text-on-surface/30 font-body mt-1">PNG, JPG, SVG · Max 10MB</p>
                </div>
              </button>
            )}

            <div className="bg-surface-container-low rounded-xl p-4 flex items-start gap-3">
              <span className="material-symbols-outlined text-secondary text-sm shrink-0 mt-0.5">info</span>
              <p className="text-[10px] text-on-surface/50 font-body leading-relaxed">
                Use a PNG with transparent background for best results. Your logo will be positioned on the product using the Position controls.
              </p>
            </div>
          </div>
        )}

        {/* ── POSITION ── */}
        {activeSection === "position" && (
          <div className="space-y-6">
            {/* Text position */}
            <div>
              <div className="flex items-center gap-2 mb-4">
                <span className="material-symbols-outlined text-secondary text-sm">text_fields</span>
                <p className="text-[10px] font-label uppercase tracking-widest text-on-surface/50">Text Position</p>
              </div>
              <div className="space-y-3 pl-2">
                <PositionSlider
                  label="X"
                  icon="swap_horiz"
                  value={personalization.textPosition.x}
                  onChange={(v) =>
                    onUpdate({ textPosition: { ...personalization.textPosition, x: v } })
                  }
                />
                <PositionSlider
                  label="Y"
                  icon="swap_vert"
                  value={personalization.textPosition.y}
                  onChange={(v) =>
                    onUpdate({ textPosition: { ...personalization.textPosition, y: v } })
                  }
                />
              </div>
            </div>

            {/* Logo position (only if logo uploaded) */}
            {personalization.logoUrl && (
              <div className="border-t border-outline-variant/15 pt-6">
                <div className="flex items-center gap-2 mb-4">
                  <span className="material-symbols-outlined text-secondary text-sm">image</span>
                  <p className="text-[10px] font-label uppercase tracking-widest text-on-surface/50">Logo Position</p>
                </div>
                <div className="space-y-3 pl-2">
                  <PositionSlider
                    label="X"
                    icon="swap_horiz"
                    value={personalization.logoPosition.x}
                    onChange={(v) =>
                      onUpdate({ logoPosition: { ...personalization.logoPosition, x: v } })
                    }
                  />
                  <PositionSlider
                    label="Y"
                    icon="swap_vert"
                    value={personalization.logoPosition.y}
                    onChange={(v) =>
                      onUpdate({ logoPosition: { ...personalization.logoPosition, y: v } })
                    }
                  />
                </div>
              </div>
            )}

            {!personalization.logoUrl && (
              <p className="text-[10px] text-on-surface/30 font-body text-center py-2">
                Upload a logo in the Logo tab to unlock logo positioning.
              </p>
            )}

            <button
              onClick={onOpenPreview}
              className="w-full py-3 text-xs font-label uppercase tracking-widest bg-secondary/10 text-secondary rounded-xl hover:bg-secondary/20 transition-colors flex items-center justify-center gap-2"
            >
              <span className="material-symbols-outlined text-sm">visibility</span>
              See result in live preview
            </button>
          </div>
        )}

        {/* ── TEMPLATES ── */}
        {activeSection === "templates" && (
          <div className="space-y-4">
            <p className="text-[10px] text-on-surface/40 font-body">
              Choose a template to set the visual style of your personalization. Templates control font, color, and layout.
            </p>
            {templates.length === 0 ? (
              <p className="text-xs text-on-surface/40 font-body text-center py-6">No templates available for this product.</p>
            ) : (
              <div className="grid grid-cols-3 gap-3">
                {templates.map((template) => (
                  <TemplateCard
                    key={template.id}
                    template={template}
                    isSelected={personalization.selectedTemplate?.id === template.id}
                    onSelect={() => onTemplateSelect(template)}
                  />
                ))}
              </div>
            )}

            {personalization.selectedTemplate && (
              <div className="bg-surface-container-low rounded-xl p-4 border border-outline-variant/10">
                <div className="flex items-center gap-2 mb-1">
                  <span className="material-symbols-outlined text-secondary text-sm">style</span>
                  <p className="text-[10px] font-label uppercase tracking-widest text-secondary">{personalization.selectedTemplate.name}</p>
                </div>
                <p className="text-[10px] text-on-surface/50 font-body leading-relaxed">{personalization.selectedTemplate.description}</p>
              </div>
            )}
          </div>
        )}
      </div>

      {/* Panel footer */}
      <div className="px-5 pb-5">
        <button
          onClick={onOpenPreview}
          className="w-full py-3 text-xs font-label uppercase tracking-widest bg-secondary text-on-secondary rounded-xl hover:bg-secondary/90 transition-colors flex items-center justify-center gap-2 shadow-ambient"
        >
          <span className="material-symbols-outlined text-sm">auto_awesome</span>
          Open Live Preview
        </button>
      </div>
    </div>
  );
}
