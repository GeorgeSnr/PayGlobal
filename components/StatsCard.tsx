export function StatsCard() {
  return (
    <div className="bg-white border-2 border-gray-200 rounded-3xl p-6 md:p-8 shadow-sm min-w-[280px] max-w-[320px]">
      {/* Icon */}
      <div className="mb-4">
        <div className="w-12 h-12 border-2 border-black rounded-2xl flex items-center justify-center">
          <div className="grid grid-cols-2 gap-1">
            <div className="w-2 h-2 bg-black rounded-sm" />
            <div className="w-2 h-2 bg-black rounded-sm" />
            <div className="w-2 h-2 bg-black rounded-sm" />
            <div className="w-2 h-2 bg-black rounded-sm" />
          </div>
        </div>
      </div>

      {/* Label */}
      <p className="text-xs tracking-widest text-gray-600 mb-6">
        SPLIT IT IN NUMBERS
      </p>

      {/* Stats */}
      <div className="space-y-6">
        <div>
          <div className="text-4xl md:text-5xl mb-1">7.5M</div>
          <p className="text-xs text-gray-600">Total daily transactions</p>
        </div>

        <div>
          <div className="text-4xl md:text-5xl mb-1">2.4%</div>
          <p className="text-xs text-gray-600">Total daily transactions</p>
        </div>
      </div>
    </div>
  );
}
