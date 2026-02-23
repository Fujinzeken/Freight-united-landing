"use client";

import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const milestones = [
  { year: "2018", event: "Founded in Naperville, IL with 15 trucks" },
  { year: "2020", event: "Expanded fleet to 60+ units across the Midwest" },
  { year: "2022", event: "Full 48-state coverage established" },
  { year: "2024", event: "120+ trucks & growing, coast to coast" },
];

export default function About() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section
      id="about"
      className="py-28 bg-white relative overflow-hidden"
      ref={ref}
    >
      <div className="absolute inset-0 bg-mesh pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          {/* Left: Visual timeline */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6 }}
            className="relative"
          >
            {/* Big accent number */}
            <div className="absolute -top-8 -left-4 text-[12rem] font-black text-gray-50 leading-none select-none pointer-events-none z-0">
              6+
            </div>

            <div className="relative z-10">
              <div className="space-y-0">
                {milestones.map((m, i) => (
                  <motion.div
                    key={m.year}
                    initial={{ opacity: 0, x: -20 }}
                    animate={inView ? { opacity: 1, x: 0 } : {}}
                    transition={{ delay: 0.3 + i * 0.12 }}
                    className="flex gap-6 group"
                  >
                    {/* Timeline line + dot */}
                    <div className="flex flex-col items-center">
                      <div className="w-3 h-3 rounded-full bg-primary ring-4 ring-primary/10 flex-shrink-0 mt-1.5 group-hover:ring-primary/20 transition-all" />
                      {i < milestones.length - 1 && (
                        <div className="w-px h-full bg-gradient-to-b from-primary/30 to-transparent min-h-[60px]" />
                      )}
                    </div>

                    {/* Content */}
                    <div className="pb-8">
                      <div className="text-xs font-bold text-primary uppercase tracking-widest mb-1">
                        {m.year}
                      </div>
                      <p className="text-gray-700 text-sm leading-relaxed">
                        {m.event}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>

              {/* Bottom stat bar */}
              <motion.div
                initial={{ opacity: 0, y: 10 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ delay: 0.8 }}
                className="flex gap-8 mt-4 pt-6 border-t border-gray-100"
              >
                {[
                  { val: "120+", label: "Trucks" },
                  { val: "48", label: "States" },
                  { val: "24/7", label: "Dispatch" },
                ].map((s) => (
                  <div key={s.label}>
                    <div className="text-2xl font-black text-gray-900">
                      {s.val}
                    </div>
                    <div className="text-xs text-gray-400 font-medium">
                      {s.label}
                    </div>
                  </div>
                ))}
              </motion.div>
            </div>
          </motion.div>

          {/* Right: Text content */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.15 }}
          >
            <span className="text-primary font-semibold text-sm uppercase tracking-wider">
              About Us
            </span>
            <h2 className="text-4xl sm:text-5xl lg:text-6xl font-black text-gray-900 mt-4 mb-8 leading-[1.05]">
              Your Freight,
              <br />
              Our <span className="gradient-text">Priority</span>
            </h2>
            <div className="space-y-5">
              <p className="text-gray-500 text-lg leading-relaxed">
                Since 2018, Freight United INC has built a reputation for
                dependable dry van shipping across the continental United
                States. With 120+ trucks on the road daily, we bring scale and
                consistency to every haul.
              </p>
              <p className="text-gray-400 leading-relaxed">
                We believe great logistics is built on trust, transparency, and
                relentless execution —{" "}
                <span className="text-gray-700 font-semibold">
                  that&apos;s the Freight United standard.
                </span>
              </p>
            </div>

            <a
              href="#services"
              className="inline-flex items-center gap-2 mt-8 text-primary font-semibold text-sm hover:gap-3 transition-all"
            >
              See what we offer
              <svg
                className="w-4 h-4"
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
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
