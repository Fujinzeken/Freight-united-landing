"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const stats = [
  { value: "120+", label: "Active Trucks" },
  { value: "48", label: "States Covered" },
  { value: "24/7", label: "Dispatch & Tracking" },
  { value: "2018", label: "Established" },
];

export default function Hero() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true });

  return (
    <section
      ref={ref}
      className="relative min-h-screen flex flex-col overflow-hidden"
    >
      {/* Background layers */}
      <div className="absolute inset-0">
        <img
          src="/hero-truck.jpg"
          alt="Freight truck on highway"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-br from-navy via-navy/80 to-primary/20" />
        <div className="absolute inset-0 bg-gradient-to-t from-navy/90 via-transparent to-navy/30" />
      </div>

      {/* Decorative elements */}
      <div className="absolute top-20 right-20 w-72 h-72 bg-primary/10 rounded-full blur-[100px]" />
      <div className="absolute bottom-40 left-10 w-96 h-96 bg-primary/5 rounded-full blur-[120px]" />

      {/* Content */}
      <div className="relative z-10 flex-1 flex items-center">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 w-full">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            {/* Left: Text */}
            <div>
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5 }}
                className="inline-flex items-center gap-2 bg-white/10 border border-white/10 rounded-full px-4 py-1.5 mb-8 backdrop-blur-sm"
              >
                <span className="w-2 h-2 bg-primary rounded-full animate-pulse-subtle" />
                <span className="text-white/80 text-sm font-medium">
                  Nationwide Dry Van Specialists
                </span>
              </motion.div>

              <motion.h1
                initial={{ opacity: 0, y: 30 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: 0.1 }}
                className="text-5xl sm:text-6xl lg:text-7xl font-black text-white leading-[0.95] tracking-tight mb-6"
              >
                Powering
                <br />
                America&apos;s{" "}
                <span className="gradient-text">Supply Chain.</span>
              </motion.h1>

              <motion.p
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.3 }}
                className="text-lg text-white/50 mb-10 max-w-lg leading-relaxed"
              >
                From coast to coast, our 120+ truck fleet keeps your dry van
                shipments moving with precision and care.{" "}
                <span className="text-white font-medium">
                  On time. Every time.
                </span>
              </motion.p>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="flex flex-wrap gap-4"
              >
                <a href="#contact" className="btn-primary text-sm">
                  Request a Quote →
                </a>
                <a href="#services" className="btn-outline text-sm">
                  Our Services
                </a>
              </motion.div>
            </div>

            {/* Right: Floating stat cards */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={inView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.7, delay: 0.3 }}
              className="hidden lg:block relative"
            >
              <div className="relative w-full h-96">
                {/* Main card */}
                <div className="absolute top-4 right-0 w-72 card-glass p-6 animate-float-gentle">
                  <div className="text-xs text-primary-light font-semibold uppercase tracking-wider mb-3">
                    Fleet Status
                  </div>
                  <div className="space-y-3">
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-white/60">
                        Active Trucks
                      </span>
                      <span className="text-sm font-bold text-white">124</span>
                    </div>
                    <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: "92%" } : {}}
                        transition={{
                          delay: 1,
                          duration: 1.2,
                          ease: "easeOut",
                        }}
                        className="h-full bg-gradient-to-r from-primary to-primary-light rounded-full"
                      />
                    </div>
                    <div className="flex justify-between items-center">
                      <span className="text-sm text-white/60">
                        On-Time Rate
                      </span>
                      <span className="text-sm font-bold text-green-400">
                        98.7%
                      </span>
                    </div>
                    <div className="w-full h-1.5 bg-white/10 rounded-full overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={inView ? { width: "98.7%" } : {}}
                        transition={{
                          delay: 1.2,
                          duration: 1.2,
                          ease: "easeOut",
                        }}
                        className="h-full bg-gradient-to-r from-green-400 to-green-500 rounded-full"
                      />
                    </div>
                  </div>
                </div>

                {/* Secondary card */}
                <div
                  className="absolute bottom-4 left-0 w-56 card-glass p-5"
                  style={{
                    animationDelay: "3s",
                    animationName: "float-gentle",
                    animationDuration: "6s",
                    animationIterationCount: "infinite",
                    animationTimingFunction: "ease-in-out",
                  }}
                >
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-8 h-8 bg-primary/20 rounded-lg flex items-center justify-center">
                      <svg
                        className="w-4 h-4 text-primary-light"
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
                    </div>
                    <div>
                      <div className="text-xs text-white/40">Live Tracking</div>
                      <div className="text-sm font-bold text-white">
                        GPS Active
                      </div>
                    </div>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="w-1.5 h-1.5 bg-green-400 rounded-full" />
                    <span className="text-xs text-green-400 font-medium">
                      All systems operational
                    </span>
                  </div>
                </div>

                {/* Accent card */}
                <div
                  className="absolute top-32 left-8 w-40 card-glass p-4 text-center"
                  style={{
                    animationDelay: "1.5s",
                    animationName: "float-gentle",
                    animationDuration: "7s",
                    animationIterationCount: "infinite",
                    animationTimingFunction: "ease-in-out",
                  }}
                >
                  <div className="text-3xl font-black text-white mb-1">48</div>
                  <div className="text-xs text-white/50">States Covered</div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Stat Strip */}
      <div className="relative z-10 bg-navy/90 backdrop-blur-md border-t border-white/5">
        <div className="max-w-7xl mx-auto">
          <div className="stat-strip">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.7 + i * 0.1 }}
              >
                <div className="text-2xl sm:text-3xl font-black text-white">
                  {stat.value}
                </div>
                <div className="text-xs text-white/40 mt-1 font-medium tracking-wide">
                  {stat.label}
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
