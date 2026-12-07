import type { ReactNode } from "react";

type Variant = "primary" | "light" | "outline-light";

const styles: Record<Variant, string> = {
  primary: "bg-forest text-white hover:bg-[#0a2c21]",
  light: "bg-white text-forest hover:bg-mint",
  "outline-light": "border-[1.5px] border-white/80 text-white hover:bg-white/10",
};

export function ButtonLink({
  href,
  variant = "primary",
  children,
}: {
  href: string;
  variant?: Variant;
  children: ReactNode;
}) {
  return (
    <a
      href={href}
      className={`group inline-flex items-center gap-2 rounded-full px-7 py-3.5 text-[15px] font-semibold transition-colors duration-200 ${styles[variant]}`}
    >
      {children}
      <span
        aria-hidden="true"
        className="transition-transform duration-200 group-hover:translate-x-1 motion-reduce:transition-none"
      >
        →
      </span>
    </a>
  );
}
