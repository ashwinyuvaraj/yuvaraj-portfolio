export default function Skeleton({ className = '' }) {
  return (
    <div
      className={`animate-pulse rounded-xl bg-violet/10 dark:bg-lavender/10 ${className}`}
      aria-hidden="true"
    />
  );
}
