import SectionHeader from "@/components/ui/SectionHeader";

const STEPS = [
  {
    icon: "inventory_2",
    step: "01",
    title: "Choose Product",
    description:
      "Select from our curated range of premium drinkware and apparel — tumblers, mugs, bottles, and more.",
  },
  {
    icon: "palette",
    step: "02",
    title: "Select Color & Size",
    description:
      "Pick your preferred finish and dimensions. Every product is available in multiple premium color options.",
  },
  {
    icon: "edit_note",
    step: "03",
    title: "Personalize Design",
    description:
      "Add your name, monogram, a special date, or upload your own artwork. Our editor makes it effortless.",
  },
  {
    icon: "check_circle",
    step: "04",
    title: "Place Your Order",
    description:
      "Review and confirm. Pay online or choose Cash on Delivery. We handle the rest with care.",
  },
];

export default function HowItWorksSection() {
  return (
    <section className="py-24 bg-surface px-6 md:px-10">
      <div className="max-w-screen-2xl mx-auto">
        <SectionHeader
          label="The Process"
          title="Your Vision,"
          titleItalic="Handcrafted"
          subtitle="Four simple steps from idea to doorstep."
          align="center"
        />

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 mt-12">
          {STEPS.map((step, i) => (
            <div key={i} className="group text-center relative">
              {/* Connector line */}
              {i < STEPS.length - 1 && (
                <div className="hidden lg:block absolute top-10 left-1/2 w-full h-px bg-outline-variant/20" />
              )}

              {/* Icon circle */}
              <div className="relative z-10 w-20 h-20 bg-surface-container-low rounded-full flex items-center justify-center mx-auto mb-6 group-hover:bg-secondary/10 transition-colors duration-500">
                <span className="material-symbols-outlined text-3xl text-secondary">
                  {step.icon}
                </span>
              </div>

              {/* Step number */}
              <p className="text-[9px] font-label uppercase tracking-[0.3em] text-secondary/60 mb-2">
                Step {step.step}
              </p>

              <h3 className="text-lg font-serif text-primary mb-3">
                {step.title}
              </h3>
              <p className="text-sm text-on-surface/55 leading-relaxed font-body px-2">
                {step.description}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
