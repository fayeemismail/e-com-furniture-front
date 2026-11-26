export function PageLoader({ label = "Loading..." }: { label?: string }) {
  return (
    <div className="flex min-h-[45vh] flex-col items-center justify-center gap-3 bg-[#f7f5ef] text-[#77736b]">
      <span
        className="size-6 animate-spin rounded-full border-2 border-[#d9d4c9] border-t-[#29281f]"
        aria-hidden="true"
      />
      <p className="m-0 text-[10px] tracking-[1.2px] uppercase">{label}</p>
    </div>
  );
}
