"use client";

export default function Footer() {
  return (
    <footer className="bg-dark-gradient text-white relative overflow-hidden">
      {/* Decorative glow */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-primary/5 rounded-full blur-[150px]" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Main Footer */}
        <div className="py-16 grid md:grid-cols-4 gap-10">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 bg-gradient-to-br from-primary to-primary-dark rounded-lg flex items-center justify-center shadow-lg shadow-primary/20">
                <span className="text-white font-black text-sm">FU</span>
              </div>
              <div>
                <span className="text-lg font-bold">Freight </span>
                <span className="text-lg font-bold text-primary-light">
                  United
                </span>
              </div>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-md">
              Delivering America&apos;s freight — united. 120+ trucks,
              coast-to-coast dry van coverage since 2018. Built on trust,
              powered by precision.
            </p>
            <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 rounded-full px-4 py-2">
              <span className="w-2 h-2 bg-green-400 rounded-full animate-pulse-subtle" />
              <span className="text-xs text-gray-400 font-medium">
                Dispatch is online now
              </span>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-5">
              Navigation
            </h4>
            <div className="space-y-3">
              {["About", "Services", "Fleet", "Coverage", "Contact"].map(
                (link) => (
                  <a
                    key={link}
                    href={`#${link.toLowerCase()}`}
                    className="block text-sm text-gray-400 hover:text-primary-light transition-colors"
                  >
                    {link}
                  </a>
                ),
              )}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-sm font-semibold uppercase tracking-wider text-gray-500 mb-5">
              Contact
            </h4>
            <div className="space-y-3 text-sm text-gray-400">
              <p>1601 Bond St</p>
              <p>Naperville, IL 60563</p>
              <a
                href="tel:+13312058496"
                className="block hover:text-primary-light transition-colors"
              >
                (331) 205-8496
              </a>
              <a
                href="mailto:dispatch@freightunitedinc.com"
                className="block hover:text-primary-light transition-colors"
              >
                dispatch@freightunitedinc.com
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="py-6 border-t border-white/5 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-xs text-gray-600">
            &copy; {new Date().getFullYear()} Freight United INC. All rights
            reserved.
          </p>
          <div className="flex items-center gap-4 text-xs text-gray-600">
            <span>USDOT 2443160</span>
            <span className="w-1 h-1 bg-primary/30 rounded-full" />
            <span>MC 842973</span>
            <span className="w-1 h-1 bg-primary/30 rounded-full" />
            <span>SCAC FUIB</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
