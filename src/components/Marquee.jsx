"use client";

const badges = [
  "FMCSA Authorized",
  "USDOT 2443160",
  "MC 842973",
  "Fully Insured",
  "24/7 Dispatch",
  "GPS Tracked",
  "Coast to Coast",
  "120+ Trucks",
];

export default function TrustBar() {
  return (
    <div className="bg-white border-b border-gray-100 py-3 overflow-hidden">
      <div className="flex animate-marquee whitespace-nowrap">
        {[...badges, ...badges, ...badges, ...badges].map((badge, i) => (
          <span
            key={i}
            className="mx-6 text-xs font-semibold tracking-widest uppercase text-gray-400"
          >
            {badge}
          </span>
        ))}
      </div>
    </div>
  );
}
