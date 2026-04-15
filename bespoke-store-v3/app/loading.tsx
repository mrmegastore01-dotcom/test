export default function Loading() {
  return (
    <div className="flex items-center justify-center min-h-[50vh]">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-2 border-surface-container-high border-t-secondary rounded-full animate-spin" />
        <p className="text-xs font-label uppercase tracking-widest text-on-surface/40">
          Loading…
        </p>
      </div>
    </div>
  );
}
