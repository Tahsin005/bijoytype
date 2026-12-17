export function KeyChip({ label }) {
  return (
    <kbd className="inline-flex items-center px-2 py-0.5 rounded-md bg-white/[0.05] border border-white/[0.1] text-xs font-mono text-zinc-200 tracking-tight">
      {label}
    </kbd>
  );
}
