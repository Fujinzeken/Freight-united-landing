"use client";

import {
  motion,
  useInView,
  useMotionValue,
  useTransform,
  animate,
} from "framer-motion";
import { useRef, useEffect, useState } from "react";

function AnimatedCounter({ target, suffix = "", inView }) {
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(0, target, {
      duration: 2,
      ease: "easeOut",
      onUpdate: (v) => setDisplay(Math.round(v)),
    });
    return () => controls.stop();
  }, [inView, target]);

  return (
    <span>
      {display}
      {suffix}
    </span>
  );
}

export default function Fleet() {
  const ref = useRef(null);
  const inView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="fleet" className="relative overflow-hidden" ref={ref}>
      {/* Full-bleed split layout */}
      <div className="grid lg:grid-cols-2 min-h-[600px]">
        {/* Left: Image */}
        <div className="relative">
          <img
            src="/hero-truck.jpg"
            alt="Freight United fleet"
            className="w-full h-full object-cover min-h-[300px]"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-transparent to-navy/20 lg:to-navy" />
          <div className="absolute inset-0 bg-gradient-to-t from-navy/60 via-transparent to-transparent lg:hidden" />

          {/* Floating badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ delay: 0.5 }}
            className="absolute bottom-6 left-6 bg-white/10 backdrop-blur-md border border-white/20 rounded-2xl p-4 lg:p-5"
          >
            <div className="text-3xl font-black text-white">
              <AnimatedCounter target={120} suffix="+" inView={inView} />
            </div>
            <div className="text-xs text-white/60 font-medium tracking-wide">
              Active Fleet Units
            </div>
          </motion.div>
        </div>

        {/* Right: Content on dark bg */}
        <div className="bg-dark-gradient flex items-center relative">
          <div className="absolute top-20 right-20 w-64 h-64 bg-primary/5 rounded-full blur-[100px]" />

          <div className="relative z-10 p-10 lg:p-16">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5 }}
            >
              <span className="text-primary-light font-semibold text-sm uppercase tracking-wider">
                Our Fleet
              </span>
              <h2 className="text-4xl sm:text-5xl font-black text-white mt-4 mb-6 leading-tight">
                Engineered for
                <br />
                <span className="gradient-text">the Open Road</span>
              </h2>
              <p className="text-gray-400 leading-relaxed mb-10 max-w-md">
                Every truck maintained to the highest standards. Every trailer
                GPS-equipped. Every mile tracked in real time.
              </p>
            </motion.div>

            {/* Stacked stats - not cards, just clean rows */}
            <div className="space-y-6">
              {[
                {
                  val: 53,
                  suffix: "'",
                  label: "Dry van trailers — industry standard length",
                  pct: 100,
                },
                {
                  val: 24,
                  suffix: "/7",
                  label: "GPS tracking on every unit",
                  pct: 100,
                },
                {
                  val: 6,
                  suffix: "+",
                  label: "Years of road-tested operations",
                  pct: 85,
                },
              ].map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, x: 20 }}
                  animate={inView ? { opacity: 1, x: 0 } : {}}
                  transition={{ delay: 0.4 + i * 0.12 }}
                >
                  <div className="flex items-baseline gap-3 mb-1.5">
                    <span className="text-2xl font-black text-white">
                      <AnimatedCounter
                        target={stat.val}
                        suffix={stat.suffix}
                        inView={inView}
                      />
                    </span>
                    <span className="text-sm text-gray-500">{stat.label}</span>
                  </div>
                  <div className="w-full h-1 bg-white/5 rounded-full overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={inView ? { width: `${stat.pct}%` } : {}}
                      transition={{
                        delay: 0.6 + i * 0.15,
                        duration: 1,
                        ease: "easeOut",
                      }}
                      className="h-full bg-gradient-to-r from-primary to-primary-light rounded-full"
                    />
                  </div>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
