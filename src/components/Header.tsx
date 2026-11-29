export function Header() {
  return (
    <header className="w-full bg-[#FFFFFF] border-b border-[#E0E2E7]">
      <div className="max-w-[1080px] w-full mx-auto px-4 sm:px-6 lg:px-8 py-4 sm:py-5 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-1 sm:gap-6">
        <h1 className="font-display text-[20px] sm:text-[22px] font-semibold tracking-[-0.02em] text-[#202124] leading-tight">
          Legacy Margin Audit
        </h1>
        <p className="text-xs sm:text-sm font-normal text-[#5F6368]">
          Instant Enterprise AI Savings Calculator
        </p>
      </div>
    </header>
  );
}
