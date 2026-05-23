import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

interface ZayaLogoBackdropProps {
  children: ReactNode;
  className?: string;
  contentClassName?: string;
}

export function ZayaLogoBackdrop({
  children,
  className,
  contentClassName,
}: ZayaLogoBackdropProps) {
  return (
    <section
      className={cn(
        "relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-black p-6 shadow-2xl shadow-fuchsia-950/10 sm:p-8 lg:p-10",
        className,
      )}
    >
      <div className="absolute inset-0 bg-black" />
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center px-6">
        <div className="flex flex-col items-center text-center text-white">
          <p className="font-serif text-[4rem] leading-none tracking-[0.08em] sm:text-[6rem] lg:text-[9rem]">
            ZAYA
          </p>
          <p className="mt-4 text-[11px] uppercase tracking-[0.5em] text-white/90 sm:text-sm">
            Nights Reimagined
          </p>
        </div>
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_15%,rgba(0,0,0,0.2)_45%,rgba(0,0,0,0.82)_100%)]" />
      <div className={cn("relative z-10", contentClassName)}>{children}</div>
    </section>
  );
}
