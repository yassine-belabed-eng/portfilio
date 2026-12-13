export default function Badge({ children, variant = 'default' }) {
  const styles =
    variant === 'accent'
      ? 'border-accent/40 bg-accent-soft text-accent'
      : 'border-line bg-surface-2 text-fg';
  return (
    <span className={`inline-flex items-center rounded-md border px-2.5 py-1 text-xs font-medium leading-none ${styles}`}>
      {children}
    </span>
  );
}
