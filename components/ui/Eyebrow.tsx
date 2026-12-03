export function Eyebrow({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return (
    <p className={`eyebrow ${className}`} data-reveal="label">
      {children}
    </p>
  );
}
