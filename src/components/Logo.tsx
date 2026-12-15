import { Link } from "react-router-dom";
import { cn } from "@/lib/utils";
import { company } from "@/data/site";

/** Centre-mark monogram — the crosshair drawn on every turned part's drawing. */
export const LogoMark = ({ className }: { className?: string }) => (
  <svg viewBox="0 0 32 32" aria-hidden="true" className={cn("h-8 w-8 shrink-0", className)}>
    <rect width="32" height="32" fill="currentColor" />
    <circle cx="16" cy="16" r="8.5" fill="none" stroke="hsl(var(--paper))" strokeWidth="1.6" />
    <path d="M16 4.5v23M4.5 16h23" stroke="hsl(var(--paper))" strokeWidth="1" strokeDasharray="3 1.6 1 1.6" />
    <circle cx="16" cy="16" r="1.6" fill="hsl(var(--signal))" />
  </svg>
);

type LogoProps = { inverted?: boolean; className?: string; onClick?: () => void };

const Logo = ({ inverted, className, onClick }: LogoProps) => (
  <Link
    to="/"
    onClick={onClick}
    className={cn("group flex items-center gap-3", className)}
    aria-label="Sharda Engineering Works — home"
  >
    <LogoMark className={inverted ? "text-navy-2" : "text-navy"} />
    <span className="leading-none">
      <span
        className={cn(
          "block font-display text-[1.05rem] font-bold tracking-[-0.01em]",
          inverted ? "text-paper" : "text-ink",
        )}
        style={{ fontStretch: "88%" }}
      >
        Sharda Engineering Works
      </span>
      <span className={cn("mt-1 block font-mono text-[0.66rem] uppercase tracking-[0.1em]", inverted ? "text-steel-2" : "text-steel")}>
        Machine shop · Est. {company.founded}
      </span>
    </span>
  </Link>
);

export default Logo;
