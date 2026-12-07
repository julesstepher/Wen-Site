"use client";

import { MotionConfig } from "motion/react";
import type { ReactNode } from "react";

// "user": com prefers-reduced-motion ativo, o Motion desliga movimentos
// de posição e escala e mantém só transições de opacidade.
export function Providers({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}
