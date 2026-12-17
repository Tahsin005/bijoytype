export function AmbientBackground() {
  return (
    <div
      aria-hidden="true"
      className="fixed inset-0 pointer-events-none z-[-1]"
      style={{
        background:
          'radial-gradient(ellipse 75% 45% at 50% -8%, rgba(255, 255, 255, 0.04), transparent 70%)',
      }}
    />
  );
}
