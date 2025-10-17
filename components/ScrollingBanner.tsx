export function ScrollingBanner() {
  const text = "Swift + Instant Online Debit + Digital Banking + Cash Back & Perks";
  
  return (
    <div className="w-full bg-black text-white py-6 overflow-hidden">
      <div className="flex animate-scroll whitespace-nowrap">
        {[...Array(3)].map((_, i) => (
          <div key={i} className="flex items-center text-2xl md:text-3xl lg:text-4xl">
            <span className="mx-8">{text}</span>
            <span className="mx-8">+</span>
          </div>
        ))}
      </div>
      <style>{`
        @keyframes scroll {
          0% { transform: translateX(0); }
          100% { transform: translateX(-33.333%); }
        }
        .animate-scroll {
          animation: scroll 20s linear infinite;
        }
      `}</style>
    </div>
  );
}
