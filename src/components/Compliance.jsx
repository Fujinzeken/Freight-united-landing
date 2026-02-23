"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const credentials = [
  { label: "USDOT", value: "2443160" },
  { label: "MC", value: "842973" },
  { label: "SCAC", value: "FUIB" },
  { label: "Cargo Coverage", value: "$250K" },
];

export default function Compliance() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-50px" });

  return (
    <section className="py-16 bg-navy relative overflow-hidden" ref={ref}>
      {/* Subtle glow */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[500px] h-[200px] bg-primary/5 rounded-full blur-[80px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.5 }}
          className="flex flex-col lg:flex-row items-center justify-between gap-8"
        >
          {/* Left: Label */}
          <div className="flex items-center gap-4 flex-shrink-0">
            <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
              <svg
                className="w-5 h-5 text-primary-light"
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
            </div>
            <div>
              <div className="text-white font-bold text-sm">
                Verified & Protected
              </div>
              <div className="text-gray-500 text-xs">
                Fully licensed, fully insured
              </div>
            </div>
          </div>

          {/* Right: Credentials inline */}
          <div className="flex flex-wrap items-center gap-3">
            {credentials.map((cred, i) => (
              <motion.div
                key={cred.label}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ delay: 0.2 + i * 0.08 }}
                className="flex items-center gap-2.5 bg-white/5 border border-white/10 rounded-full px-4 py-2.5 hover:border-primary/30 transition-colors"
              >
                <span className="text-xs text-gray-500 font-medium uppercase tracking-wider">
                  {cred.label}
                </span>
                <span className="text-sm font-bold text-white">
                  {cred.value}
                </span>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
