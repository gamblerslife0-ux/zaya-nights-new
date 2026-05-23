export function ZayaSiteBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      <div className="absolute inset-0 bg-black" />
      <div className="absolute inset-0 flex items-center justify-center px-6">
        <div className="flex flex-col items-center text-center text-white/10">
          <p className="font-serif text-[4.5rem] leading-none tracking-[0.08em] sm:text-[7rem] lg:text-[12rem]">
            ZAYA
          </p>
          <p className="mt-4 text-[11px] uppercase tracking-[0.6em] text-white/20 sm:text-sm">
            Nights Reimagined
          </p>
        </div>
      </div>
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_12%,rgba(0,0,0,0.4)_45%,rgba(0,0,0,0.96)_100%)]" />
    </div>
  );
}
