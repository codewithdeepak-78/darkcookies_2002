import React, { useRef } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useScroll,
  useTransform,
} from 'framer-motion';
import { ArrowRight, Clock3, Sparkles, Star } from 'lucide-react';
import CookieJar from '../components/CookieJar';
import Footer from '../components/Footer';
import MagneticButton from '../components/MagneticButton';
import { usePageTransition } from '../context/TransitionContext';

const collectionCards = [
  {
    title: 'Midnight Noir',
    description: 'Dark cocoa, sea salt edges, and a long roasted finish.',
    price: '$4.50',
    accent: 'bg-[#2d1f1a] text-cream',
  },
  {
    title: 'Coral Butter',
    description: 'Soft caramel centers folded into a deep vanilla dough.',
    price: '$3.75',
    accent: 'bg-white/70 text-chocolate',
  },
  {
    title: 'Matcha Tide',
    description: 'A brighter batch with tea notes and white chocolate shards.',
    price: '$4.25',
    accent: 'bg-[#9ac8b7] text-chocolate',
  },
];

const ritualSteps = [
  ['01', 'Mixed in small batches', 'Every dough is weighed, folded, and rested with intention.'],
  ['02', 'Baked to order', 'We keep the crackle outside and the soft center where it belongs.'],
  ['03', 'Packed like a gift', 'From mailers to ribbons, the unboxing matters as much as the bite.'],
];

const Home = () => {
  const containerRef = useRef(null);
  const { switchPage } = usePageTransition();
  const { scrollYProgress } = useScroll({ target: containerRef });
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const heroY = useTransform(scrollYProgress, [0, 0.35], [0, 130]);
  const orbX = useTransform(mouseX, [-0.5, 0.5], ['32%', '68%']);
  const orbY = useTransform(mouseY, [-0.5, 0.5], ['18%', '60%']);
  const glowBackground = useMotionTemplate`radial-gradient(circle at ${orbX} ${orbY}, rgba(237, 132, 104, 0.26), transparent 32%)`;

  const handleMouseMove = ({ clientX, clientY }) => {
    mouseX.set(clientX / window.innerWidth - 0.5);
    mouseY.set(clientY / window.innerHeight - 0.5);
  };

  return (
    <div
      ref={containerRef}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden px-6 pb-0 pt-32 text-chocolate md:px-8"
    >
      <motion.div
        style={{ backgroundImage: glowBackground }}
        className="pointer-events-none absolute inset-0 opacity-90"
      />

      <section className="relative mx-auto grid min-h-[calc(100vh-8rem)] max-w-7xl items-center gap-8 pb-16 lg:grid-cols-[1.1fr_0.9fr]">
        <motion.div
          style={{ y: heroY }}
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="max-w-3xl"
        >
          <span className="eyebrow">Boutique cookie atelier</span>
          <h1 className="mt-8 font-serif text-[4.4rem] leading-[0.84] tracking-[-0.05em] text-chocolate md:text-[7.8rem]">
            Dark Cookies
            <span className="block text-caramel italic">for slow, beautiful cravings.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-8 text-chocolate/68 md:text-lg">
            A warmer bakery brand with softer surfaces, thoughtful motion, and hand-packed
            cookies that feel as designed as they taste.
          </p>

          <div className="mt-10 flex flex-col gap-4 sm:flex-row">
            <MagneticButton
              onClick={() => switchPage('/shop')}
              className="primary-button w-full sm:w-auto"
            >
              Browse the menu
              <ArrowRight size={18} />
            </MagneticButton>
            <MagneticButton
              onClick={() => switchPage('/about')}
              className="secondary-button w-full sm:w-auto"
            >
              Our story
            </MagneticButton>
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            {['Fresh daily', 'Small batch', 'Gift-ready'].map((label) => (
              <span
                key={label}
                className="rounded-full border border-chocolate/10 bg-white/55 px-4 py-2 text-xs font-semibold uppercase tracking-[0.22em] text-chocolate/65"
              >
                {label}
              </span>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, x: 30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ delay: 0.15, duration: 0.85 }}
          className="grid gap-5"
        >
          <div className="glass-card rounded-[2.25rem] p-6 md:p-8">
            <div className="flex items-start justify-between gap-4">
              <div>
                <p className="text-[11px] uppercase tracking-[0.28em] text-chocolate/42">
                  Today in the bakery
                </p>
                <h2 className="mt-3 font-serif text-5xl leading-none md:text-6xl">
                  Fresh from the oven.
                </h2>
              </div>
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-caramel/12 text-caramel">
                <Sparkles size={18} />
              </div>
            </div>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              <div className="rounded-[1.6rem] bg-[#2d1f1a] p-5 text-cream">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-caramel">
                  <Clock3 size={14} />
                  Next batch
                </div>
                <div className="mt-3 font-serif text-4xl leading-none">4:30 PM</div>
                <p className="mt-3 text-sm leading-6 text-cream/60">
                  Warm caramel butter, dark chocolate, and box sets for gifting.
                </p>
              </div>

              <div className="rounded-[1.6rem] border border-chocolate/8 bg-white/65 p-5">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.22em] text-chocolate/45">
                  <Star size={14} className="text-caramel" />
                  Studio rating
                </div>
                <div className="mt-3 font-serif text-4xl leading-none text-chocolate">4.9 / 5</div>
                <p className="mt-3 text-sm leading-6 text-chocolate/62">
                  Loved for soft centers, bold textures, and packaging that feels special.
                </p>
              </div>
            </div>
          </div>

          <div className="grid gap-5 md:grid-cols-[0.9fr_1.1fr]">
            <div className="rounded-[2rem] bg-[#9ac8b7] p-6 text-chocolate shadow-[0_18px_48px_rgba(154,200,183,0.22)]">
              <div className="text-[11px] uppercase tracking-[0.26em] text-chocolate/48">
                Signature promise
              </div>
              <div className="mt-3 font-serif text-4xl leading-none">No rushed batches.</div>
              <p className="mt-4 text-sm leading-6 text-chocolate/72">
                We keep production intentionally small so the texture stays rich and the menu
                stays thoughtful.
              </p>
            </div>

            <div className="dark-panel rounded-[2rem] p-6">
              <div className="text-[11px] uppercase tracking-[0.26em] text-caramel/75">
                Client note
              </div>
              <p className="mt-4 font-serif text-3xl leading-tight text-cream">
                “Feels like a bakery that hired an art director.”
              </p>
              <p className="mt-4 text-sm leading-6 text-cream/55">
                That is exactly the energy we wanted for this redesign.
              </p>
            </div>
          </div>
        </motion.div>
      </section>

      <section className="relative left-1/2 mt-4 w-screen -translate-x-1/2 rotate-[-1.5deg] border-y border-chocolate/10 bg-caramel py-5 text-cream shadow-[0_18px_48px_rgba(216,102,83,0.16)]">
        <motion.div
          animate={{ x: '-50%' }}
          transition={{ duration: 24, repeat: Infinity, ease: 'linear' }}
          className="flex w-max gap-12 whitespace-nowrap font-mono text-sm uppercase tracking-[0.34em]"
        >
          {Array.from({ length: 16 }, (_, index) => (
            <span key={index}>Freshly baked • dark cookies • slow studio •</span>
          ))}
        </motion.div>
      </section>

      <section className="relative mx-auto mt-16 max-w-7xl">
        <div className="grid gap-8 lg:grid-cols-[0.86fr_1.14fr]">
          <div className="glass-card rounded-[2.5rem] p-8 md:p-10">
            <span className="eyebrow">Interactive showcase</span>
            <h2 className="mt-6 font-serif text-5xl leading-none md:text-6xl">
              A cookie jar you can actually play with.
            </h2>
            <p className="mt-5 max-w-lg text-base leading-8 text-chocolate/64">
              We kept the playful physics experience, but framed it inside a calmer editorial
              layout so it feels intentional instead of noisy.
            </p>

            <div className="mt-8 grid gap-4 sm:grid-cols-2">
              {[
                ['15', 'Floating cookies'],
                ['360°', 'Motion-led interactions'],
              ].map(([value, label]) => (
                <div
                  key={label}
                  className="rounded-[1.6rem] border border-chocolate/8 bg-white/60 p-5"
                >
                  <div className="font-serif text-5xl leading-none text-caramel">{value}</div>
                  <div className="mt-2 text-[11px] uppercase tracking-[0.24em] text-chocolate/48">
                    {label}
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="dark-panel overflow-hidden rounded-[2.5rem] px-4 pt-6 md:px-8">
            <CookieJar />
          </div>
        </div>
      </section>

      <section className="mx-auto mt-24 max-w-7xl">
        <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
          <div>
            <span className="eyebrow">Curated collection</span>
            <h2 className="mt-6 font-serif text-5xl leading-none md:text-6xl">
              Three moods, one bakery.
            </h2>
          </div>
          <p className="max-w-md text-sm leading-7 text-chocolate/60 md:text-base">
            The new UI leans into editorial pacing: bigger type, fewer competing effects,
            and more confidence in the product itself.
          </p>
        </div>

        <div className="mt-10 grid gap-5 md:grid-cols-3">
          {collectionCards.map((card, index) => (
            <motion.div
              key={card.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: index * 0.08 }}
              className={`rounded-[2rem] p-6 shadow-[0_22px_60px_rgba(94,58,48,0.1)] ${card.accent}`}
            >
              <div className="text-[11px] uppercase tracking-[0.24em] opacity-60">Signature drop</div>
              <h3 className="mt-4 font-serif text-4xl leading-none">{card.title}</h3>
              <p className="mt-4 text-sm leading-7 opacity-75">{card.description}</p>
              <div className="mt-8 flex items-center justify-between">
                <span className="font-serif text-4xl leading-none">{card.price}</span>
                <button
                  onClick={() => switchPage('/shop')}
                  className="rounded-full border border-current/15 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em]"
                >
                  View menu
                </button>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      <section className="mx-auto mt-24 grid max-w-7xl gap-8 pb-10 lg:grid-cols-[0.94fr_1.06fr]">
        <div className="dark-panel rounded-[2.5rem] p-8 md:p-10">
          <span className="eyebrow border-white/10 bg-white/5 text-cream/80">The ritual</span>
          <h2 className="mt-6 font-serif text-5xl leading-none md:text-6xl">
            Design language that feels baked, not assembled.
          </h2>
          <div className="mt-8 space-y-6">
            {ritualSteps.map(([step, title, copy]) => (
              <div key={step} className="border-t border-white/8 pt-6 first:border-t-0 first:pt-0">
                <div className="text-[11px] uppercase tracking-[0.28em] text-caramel">{step}</div>
                <h3 className="mt-3 font-serif text-4xl leading-none">{title}</h3>
                <p className="mt-3 max-w-lg text-sm leading-7 text-cream/60">{copy}</p>
              </div>
            ))}
          </div>
        </div>

        <div className="glass-card rounded-[2.5rem] p-8 md:p-10">
          <div className="grid gap-5 sm:grid-cols-2">
            {[
              ['50k+', 'Happy crunchers'],
              ['12', 'Signature flavors'],
              ['24h', 'Fresh delivery'],
              ['4.9', 'Average rating'],
            ].map(([value, label]) => (
              <div
                key={label}
                className="rounded-[1.8rem] border border-chocolate/8 bg-white/55 p-6"
              >
                <div className="font-serif text-6xl leading-none text-caramel">{value}</div>
                <div className="mt-3 text-[11px] uppercase tracking-[0.24em] text-chocolate/48">
                  {label}
                </div>
              </div>
            ))}
          </div>

          <div className="mt-8 rounded-[2rem] bg-[#fff1df] p-6">
            <div className="text-[11px] uppercase tracking-[0.26em] text-chocolate/46">
              For gifting
            </div>
            <p className="mt-4 font-serif text-4xl leading-tight text-chocolate">
              Corporate boxes, celebration drops, and custom flavor stories.
            </p>
            <MagneticButton
              onClick={() => switchPage('/contact')}
              className="primary-button mt-6 w-full sm:w-auto"
            >
              Start an inquiry
              <ArrowRight size={18} />
            </MagneticButton>
          </div>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Home;
