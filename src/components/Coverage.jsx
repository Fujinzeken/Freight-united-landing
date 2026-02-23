"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const lanes = [
  { from: "Chicago, IL", to: "New York, NY", distance: "790 mi" },
  { from: "Dallas, TX", to: "Atlanta, GA", distance: "780 mi" },
  { from: "Los Angeles, CA", to: "Phoenix, AZ", distance: "370 mi" },
  { from: "Naperville, IL", to: "Miami, FL", distance: "1,330 mi" },
  { from: "Seattle, WA", to: "Denver, CO", distance: "1,320 mi" },
  { from: "Boston, MA", to: "Charlotte, NC", distance: "840 mi" },
];

export default function Coverage() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="coverage"
      className="py-28 bg-white relative overflow-hidden"
      ref={ref}
    >
      <div className="absolute inset-0 bg-mesh pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-start">
          {/* Left: Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
          >
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              Coverage Area
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 mt-4 mb-6 leading-[1.05]">
              From Sea to
              <br />
              <span className="gradient-text">Shining Sea</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-10">
              Wherever your freight needs to be — we&apos;ve got the route
              covered. Our network spans every major corridor in the continental
              United States.
            </p>

            {/* Big numbers */}
            <div className="grid grid-cols-3 gap-6 mb-8">
              {[
                { val: "48", label: "States" },
                { val: "120+", label: "Trucks" },
                { val: "24/7", label: "Dispatch" },
              ].map((s, i) => (
                <motion.div
                  key={s.label}
                  initial={{ opacity: 0, y: 10 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ delay: 0.3 + i * 0.1 }}
                >
                  <div className="text-3xl sm:text-4xl font-black text-gray-900">
                    {s.val}
                  </div>
                  <div className="text-xs text-gray-400 font-medium uppercase tracking-wider mt-1">
                    {s.label}
                  </div>
                </motion.div>
              ))}
            </div>

            <div className="inline-flex items-center gap-2 bg-gray-50 border border-gray-100 rounded-full px-4 py-2">
              <span className="w-2 h-2 bg-primary rounded-full" />
              <span className="text-sm text-gray-500">HQ: Naperville, IL</span>
            </div>
          </motion.div>

          {/* Right: Active lanes table */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <div className="bg-gray-50 rounded-2xl border border-gray-100 overflow-hidden">
              {/* Table header */}
              <div className="px-6 py-4 border-b border-gray-200 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2 h-2 bg-green-500 rounded-full animate-pulse-subtle" />
                  <span className="text-sm font-bold text-gray-900">
                    Popular Lanes
                  </span>
                </div>
                <span className="text-xs text-gray-400 font-medium">LIVE</span>
              </div>

              {/* Lane rows */}
              {lanes.map((lane, i) => (
                <motion.div
                  key={lane.from + lane.to}
                  initial={{ opacity: 0, x: 10 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.07 }}
                  className="px-6 py-4 border-b border-gray-100 last:border-b-0 flex items-center justify-between hover:bg-white transition-colors group"
                >
                  <div className="flex items-center gap-3 min-w-0">
                    <div className="flex items-center gap-2.5 min-w-0">
                      <span className="text-sm font-medium text-gray-800 truncate">
                        {lane.from}
                      </span>
                      <svg
                        className="w-4 h-4 text-primary flex-shrink-0"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                        strokeWidth={2}
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          d="M13.5 4.5L21 12m0 0l-7.5 7.5M21 12H3"
                        />
                      </svg>
                      <span className="text-sm font-medium text-gray-800 truncate">
                        {lane.to}
                      </span>
                    </div>
                  </div>
                  <span className="text-xs font-semibold text-gray-400 flex-shrink-0 ml-4">
                    {lane.distance}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
