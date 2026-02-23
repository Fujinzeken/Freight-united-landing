"use client";

import { motion, useInView } from "framer-motion";
import { useRef, useState } from "react";

const services = [
  {
    id: "dryvan",
    title: "Dry Van Shipping",
    description:
      "Standard 53' dry van trailers built for hauling general merchandise, retail goods, and packaged freight safely across all 48 contiguous states.",
    features: ["53' trailers", "Weatherproof", "Secure loads"],
    stat: "53'",
    statLabel: "Trailer Length",
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M20.25 7.5l-.625 10.632a2.25 2.25 0 01-2.247 2.118H6.622a2.25 2.25 0 01-2.247-2.118L3.75 7.5M10 11.25h4M3.375 7.5h17.25c.621 0 1.125-.504 1.125-1.125v-1.5c0-.621-.504-1.125-1.125-1.125H3.375c-.621 0-1.125.504-1.125 1.125v1.5c0 .621.504 1.125 1.125 1.125z"
        />
      </svg>
    ),
  },
  {
    id: "tracking",
    title: "Real-Time Tracking",
    description:
      "Every truck in our fleet carries live GPS. Get real-time location updates, accurate ETAs, and complete route visibility without picking up the phone.",
    features: ["Real-time GPS", "ETA updates", "Full visibility"],
    stat: "24/7",
    statLabel: "Live GPS",
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M15 10.5a3 3 0 11-6 0 3 3 0 016 0z"
        />
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M19.5 10.5c0 7.142-7.5 11.25-7.5 11.25S4.5 17.642 4.5 10.5a7.5 7.5 0 1115 0z"
        />
      </svg>
    ),
  },
  {
    id: "insurance",
    title: "Cargo Insurance",
    description:
      "$250K cargo coverage plus full liability and general insurance. Your shipments travel with comprehensive protection from pickup to final delivery.",
    features: ["$250K cargo", "Liability", "Fully covered"],
    stat: "$250K",
    statLabel: "Coverage",
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12.75L11.25 15 15 9.75m-3-7.036A11.959 11.959 0 013.598 6 11.99 11.99 0 003 9.749c0 5.592 3.824 10.29 9 11.623 5.176-1.332 9-6.03 9-11.622 0-1.31-.21-2.571-.598-3.751h-.152c-3.196 0-6.1-1.248-8.25-3.285z"
        />
      </svg>
    ),
  },
  {
    id: "dispatch",
    title: "24/7 Dispatch",
    description:
      "Our dispatch center never sleeps. Whether it's midnight or midday, our team is standing by to coordinate pickups, manage routes, and handle the unexpected.",
    features: ["Never closed", "Direct line", "Rapid response"],
    stat: "24/7",
    statLabel: "Always On",
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M2.25 6.75c0 8.284 6.716 15 15 15h2.25a2.25 2.25 0 002.25-2.25v-1.372c0-.516-.351-.966-.852-1.091l-4.423-1.106c-.44-.11-.902.055-1.173.417l-.97 1.293c-.282.376-.769.542-1.21.38a12.035 12.035 0 01-7.143-7.143c-.162-.441.004-.928.38-1.21l1.293-.97c.363-.271.527-.734.417-1.173L6.963 3.102a1.125 1.125 0 00-1.091-.852H4.5A2.25 2.25 0 002.25 4.5v2.25z"
        />
      </svg>
    ),
  },
  {
    id: "compliance",
    title: "DOT Compliance",
    description:
      "Operating under active USDOT and MC authority with a clean safety record. Every mile we drive meets federal standards — no shortcuts, no exceptions.",
    features: ["USDOT 2443160", "MC 842973", "Clean record"],
    stat: "100%",
    statLabel: "Compliant",
    icon: (
      <svg
        className="w-7 h-7"
        fill="none"
        viewBox="0 0 24 24"
        stroke="currentColor"
        strokeWidth={1.5}
      >
        <path
          strokeLinecap="round"
          strokeLinejoin="round"
          d="M9 12.75L11.25 15 15 9.75M21 12c0 1.268-.63 2.39-1.593 3.068a3.745 3.745 0 01-1.043 3.296 3.745 3.745 0 01-3.296 1.043A3.745 3.745 0 0112 21c-1.268 0-2.39-.63-3.068-1.593a3.746 3.746 0 01-3.296-1.043 3.745 3.745 0 01-1.043-3.296A3.745 3.745 0 013 12c0-1.268.63-2.39 1.593-3.068a3.745 3.745 0 011.043-3.296 3.746 3.746 0 013.296-1.043A3.746 3.746 0 0112 3c1.268 0 2.39.63 3.068 1.593a3.746 3.746 0 013.296 1.043 3.746 3.746 0 011.043 3.296A3.745 3.745 0 0121 12z"
        />
      </svg>
    ),
  },
];

export default function Services() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });
  const [active, setActive] = useState(0);

  return (
    <section id="services" className="py-28 bg-gray-50 relative" ref={ref}>
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="max-w-2xl mb-16"
        >
          <span className="text-primary font-semibold text-sm uppercase tracking-wider">
            What We Offer
          </span>
          <h2 className="text-4xl sm:text-5xl font-black text-gray-900 mt-4 mb-4 leading-tight">
            Built for <span className="gradient-text">Your Business</span>
          </h2>
          <p className="text-gray-500 text-lg">
            Full-service dry van trucking built around your schedule, your
            routes, and your peace of mind.
          </p>
        </motion.div>

        {/* Interactive service tabs */}
        <div className="grid lg:grid-cols-5 gap-0 lg:gap-0 rounded-2xl overflow-hidden border border-gray-200 bg-white shadow-sm">
          {/* Tab list - left side */}
          <div className="lg:col-span-2 bg-gray-50 border-r border-gray-200">
            {services.map((service, i) => (
              <motion.button
                key={service.id}
                initial={{ opacity: 0, x: -10 }}
                animate={inView ? { opacity: 1, x: 0 } : {}}
                transition={{ delay: 0.2 + i * 0.05 }}
                onClick={() => setActive(i)}
                className={`w-full text-left px-6 py-5 flex items-center gap-4 transition-all border-b border-gray-100 last:border-b-0 group ${
                  active === i
                    ? "bg-white border-l-4 !border-l-primary"
                    : "hover:bg-gray-100/50 border-l-4 border-l-transparent"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-xl flex items-center justify-center flex-shrink-0 transition-all ${
                    active === i
                      ? "bg-primary text-white"
                      : "bg-gray-200/60 text-gray-400 group-hover:text-gray-600"
                  }`}
                >
                  {service.icon}
                </div>
                <div className="min-w-0">
                  <div
                    className={`text-sm font-bold transition-colors ${
                      active === i ? "text-gray-900" : "text-gray-600"
                    }`}
                  >
                    {service.title}
                  </div>
                  <div className="text-xs text-gray-400 truncate">
                    {service.features.join(" · ")}
                  </div>
                </div>
              </motion.button>
            ))}
          </div>

          {/* Content panel - right side */}
          <div className="lg:col-span-3 p-8 lg:p-10 flex flex-col justify-center min-h-[350px]">
            <motion.div
              key={active}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3 }}
            >
              {/* Big stat */}
              <div className="flex items-baseline gap-3 mb-6">
                <span className="text-6xl font-black gradient-text">
                  {services[active].stat}
                </span>
                <span className="text-sm font-medium text-gray-400 uppercase tracking-wider">
                  {services[active].statLabel}
                </span>
              </div>

              <h3 className="text-2xl font-bold text-gray-900 mb-4">
                {services[active].title}
              </h3>
              <p className="text-gray-500 leading-relaxed mb-6">
                {services[active].description}
              </p>

              <div className="flex flex-wrap gap-2">
                {services[active].features.map((f) => (
                  <span
                    key={f}
                    className="text-xs font-semibold px-3 py-1.5 rounded-full bg-primary/5 text-primary border border-primary/10"
                  >
                    {f}
                  </span>
                ))}
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    </section>
  );
}
