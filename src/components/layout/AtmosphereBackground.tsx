export function AtmosphereBackground() {
  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden print:hidden" aria-hidden="true">
      <div className="bg-dot-matrix absolute inset-0" />
      <div className="absolute -top-36 -left-32 h-[520px] w-[520px] rounded-full bg-indigo-500/[0.08] blur-[110px] dark:bg-indigo-600/[0.12]" />
      <div className="absolute -right-32 -bottom-40 h-[560px] w-[560px] rounded-full bg-violet-500/[0.06] blur-[110px] dark:bg-violet-600/[0.09]" />
    </div>
  );
}
