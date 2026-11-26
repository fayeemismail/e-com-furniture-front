const STATUS_STYLES: Record<string, { bg: string; dot: string; label: string }> = {
  pending: {
    bg: "border-[#e4cfa6] bg-[#f6ecd9] text-[#8a5a19]",
    dot: "bg-[#b97a24]",
    label: "Pending",
  },
  paid: {
    bg: "border-[#c4d5e6] bg-[#e4ecf4] text-[#2c5278]",
    dot: "bg-[#3b6e9c]",
    label: "Paid",
  },
  shipped: {
    bg: "border-[#c5d7c6] bg-[#e7efe7] text-[#3a5c40]",
    dot: "bg-[#4d7c55]",
    label: "Shipped",
  },
  delivered: {
    bg: "border-[#29281f] bg-[#29281f] text-white",
    dot: "bg-[#a3c4a8]",
    label: "Delivered",
  },
  cancelled: {
    bg: "border-[#e5c2bd] bg-[#f7e6e4] text-[#9b3b2e]",
    dot: "bg-[#b54839]",
    label: "Cancelled",
  },
};

export function OrderStatusBadge({ status }: { status: string }) {
  const key = status.toLowerCase();
  const style = STATUS_STYLES[key] ?? {
    bg: "border-[#d9d4c9] bg-[#eeece4] text-[#29281f]",
    dot: "bg-[#77736b]",
    label: status,
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 border px-2.5 py-1 text-[10px] font-medium uppercase tracking-[0.9px] ${style.bg}`}
    >
      <span className={`size-1.5 rounded-full ${style.dot}`} aria-hidden="true" />
      {style.label}
    </span>
  );
}

const STEPS = [
  { key: "pending", label: "Order placed" },
  { key: "paid", label: "Payment confirmed" },
  { key: "shipped", label: "In transit" },
  { key: "delivered", label: "Delivered" },
] as const;

export function OrderStatusTracker({ status }: { status: string }) {
  const key = status.toLowerCase();

  if (key === "cancelled") {
    return (
      <div className="border border-[#e5c2bd] bg-[#f7e6e4]/60 px-4 py-3 text-xs text-[#9b3b2e]">
        This order was cancelled and any reserved items were returned to stock.
      </div>
    );
  }

  const activeIndex = Math.max(
    0,
    STEPS.findIndex((s) => s.key === key)
  );

  return (
    <div className="grid grid-cols-2 gap-3 border border-[#e6e2d9] bg-[#eeece4]/40 p-4 sm:grid-cols-4">
      {STEPS.map((step, index) => {
        const completed = index <= activeIndex;
        const current = index === activeIndex;
        return (
          <div key={step.key} className="flex items-center gap-2.5">
            <span
              className={`grid size-5 shrink-0 place-items-center rounded-full border text-[10px] ${
                completed
                  ? "border-[#29281f] bg-[#29281f] text-white"
                  : "border-[#d4cfc5] bg-[#f7f5ef] text-[#89857c]"
              }`}
            >
              {completed ? "✓" : index + 1}
            </span>
            <span
              className={`text-[11px] ${
                current ? "font-medium text-[#29281f]" : completed ? "text-[#29281f]" : "text-[#89857c]"
              }`}
            >
              {step.label}
            </span>
          </div>
        );
      })}
    </div>
  );
}
