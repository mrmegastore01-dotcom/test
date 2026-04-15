interface PolicyPageProps {
  title: string;
  lastUpdated: string;
  sections: { heading: string; content: string }[];
}

export default function PolicyPage({ title, lastUpdated, sections }: PolicyPageProps) {
  return (
    <div className="max-w-3xl mx-auto px-6 md:px-10 py-20">
      <p className="section-label">Legal</p>
      <h1 className="text-4xl md:text-5xl font-serif text-primary tracking-tight mb-3">
        {title}
      </h1>
      <p className="text-xs text-on-surface/40 font-body mb-14">
        Last updated: {lastUpdated}
      </p>
      <div className="space-y-10">
        {sections.map((s, i) => (
          <div key={i}>
            <h2 className="font-serif text-xl text-primary mb-3">{s.heading}</h2>
            <p className="text-sm text-on-surface/65 font-body leading-relaxed">{s.content}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
