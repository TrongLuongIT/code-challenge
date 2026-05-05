const renderCurrencySkeleton = () => (
  <div className="flex h-16 items-center overflow-hidden rounded-lg border border-[#3c4043] bg-[#202124]">
    <div className="flex-1 border-r border-[#3c4043] px-4">
      <div className="h-6 w-24 animate-pulse rounded bg-[#3c4043]" />
    </div>
    <div className="min-w-40 px-4 py-2">
      <div className="h-5 w-20 animate-pulse rounded bg-[#3c4043]" />
    </div>
  </div>
);

export default renderCurrencySkeleton;
