import { profile } from '../../data/portfolio';

export default function Footer() {
  return (
    <footer className="border-t border-violet/10 dark:border-lavender/10 mt-20">
      <div className="container-page py-8 flex flex-col sm:flex-row items-center justify-between gap-3">
        <p className="font-mono text-xs text-violet/70 dark:text-slate/70">
          © {new Date().getFullYear()} {profile.name}. Designed, developed, and continuously improving.
        </p>
        <p className="font-mono text-xs text-violet/50 dark:text-slate/50">
          Designed and engineered end-to-end.
        </p>
      </div>
    </footer>
  );
}
