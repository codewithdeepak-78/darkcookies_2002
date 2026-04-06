import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

const footerColumns = [
  {
    title: 'Shop',
    items: ['Signature cookies', 'Gift tins', 'Seasonal drops', 'Corporate orders'],
  },
  {
    title: 'Studio',
    items: ['Our story', 'Ingredients', 'Freshness promise', 'Journal'],
  },
  {
    title: 'Visit',
    items: ['City bakery', 'Private tastings', 'Events', 'Contact us'],
  },
];

const Footer = () => {
  const containerRef = useRef(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start end', 'end end'],
  });

  const titleY = useTransform(scrollYProgress, [0, 1], [60, 0]);
  const titleOpacity = useTransform(scrollYProgress, [0, 0.8], [0.1, 1]);

  return (
    <footer
      ref={containerRef}
      className="relative mt-20 overflow-hidden rounded-t-[3rem] bg-[#2d1f1a] px-6 pb-10 pt-16 text-cream md:px-8"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_left,rgba(237,132,104,0.24),transparent_28%),radial-gradient(circle_at_85%_15%,rgba(154,200,183,0.16),transparent_22%)]" />

      <div className="relative mx-auto max-w-7xl">
        <div className="grid gap-10 border-b border-white/8 pb-12 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="max-w-2xl">
            <span className="eyebrow border-white/10 bg-white/5 text-cream/80">
              Join the tasting list
            </span>
            <h2 className="mt-6 font-serif text-5xl leading-[0.92] md:text-7xl">
              Soft launch notes, fresh drops, and first-bite access.
            </h2>
            <p className="mt-5 max-w-xl text-sm leading-7 text-cream/60 md:text-base">
              Dark Cookies is part bakery, part design studio, part ritual. We send the
              good stuff only when there is something worth opening.
            </p>
          </div>

          <div className="dark-panel rounded-[2rem] p-6 md:p-8">
            <div className="text-[11px] uppercase tracking-[0.28em] text-cream/45">
              Newsletter
            </div>
            <div className="mt-5 flex flex-col gap-4 sm:flex-row">
              <input
                type="email"
                placeholder="you@example.com"
                className="min-w-0 flex-1 rounded-full border border-white/10 bg-white/6 px-5 py-4 text-cream placeholder:text-cream/25 focus:border-caramel focus:outline-none"
              />
              <button className="rounded-full bg-caramel px-6 py-4 font-semibold text-cream">
                Subscribe
              </button>
            </div>
            <p className="mt-4 text-xs leading-6 text-cream/45">
              Freshness emails only. No spam, no chaos, no endless promotions.
            </p>
          </div>
        </div>

        <div className="grid gap-12 py-12 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <div className="flex items-center gap-3">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-caramel font-black text-cream">
                C
              </div>
              <div>
                <div className="font-serif text-4xl leading-none">Dark Cookies</div>
                <div className="text-[11px] uppercase tracking-[0.28em] text-cream/45">
                  Designed to be devoured
                </div>
              </div>
            </div>

            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {[
                ['Studio Hours', 'Mon - Sat / 8am - 7pm'],
                ['Phone', '+44 20 7946 0123'],
                ['Email', 'hello@darkcookies.com'],
              ].map(([label, value]) => (
                <div key={label} className="rounded-[1.5rem] border border-white/8 bg-white/5 p-4">
                  <div className="text-[10px] uppercase tracking-[0.24em] text-cream/40">
                    {label}
                  </div>
                  <div className="mt-2 text-sm font-medium text-cream/80">{value}</div>
                </div>
              ))}
            </div>
          </div>

          <div className="grid gap-8 sm:grid-cols-3">
            {footerColumns.map((column) => (
              <div key={column.title}>
                <h3 className="text-[11px] uppercase tracking-[0.28em] text-caramel">
                  {column.title}
                </h3>
                <div className="mt-5 space-y-3 text-sm text-cream/65">
                  {column.items.map((item) => (
                    <a
                      key={item}
                      href="#"
                      className="block transition-colors hover:text-cream"
                    >
                      {item}
                    </a>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        <div className="relative overflow-hidden border-t border-white/8 pt-10">
          <motion.h2
            style={{ y: titleY, opacity: titleOpacity }}
            className="font-serif text-[20vw] leading-none tracking-[-0.08em] text-white/6"
          >
            CORAL
          </motion.h2>

          <div className="relative -mt-2 flex flex-col gap-4 text-[11px] uppercase tracking-[0.24em] text-cream/42 md:-mt-8 md:flex-row md:items-end md:justify-between">
            <span>© 2026 Dark Cookies</span>
            <span className="font-serif text-2xl normal-case tracking-normal text-caramel">
              Baked slowly, shipped beautifully.
            </span>
            <span>Privacy / Terms</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
