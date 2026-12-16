export default function SectionLabel({ index, children }: { index: string; children: React.ReactNode }) {
  return (
    <p className="font-mono text-xs uppercase tracking-[0.14em] text-ink-muted">
      <span className="text-brand">{index}</span> / {children}
    </p>
  );
}
