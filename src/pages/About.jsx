import React from 'react';
import { motion } from 'framer-motion';
import { Heart, Leaf, Sparkles, Star } from 'lucide-react';
import Footer from '../components/Footer';
import MagneticButton from '../components/MagneticButton';
import { usePageTransition } from '../context/TransitionContext';

const principles = [
  {
    icon: Leaf,
    title: 'Thoughtful sourcing',
    description: 'We build each batch around ingredients that feel rich, honest, and worth slowing down for.',
  },
  {
    icon: Heart,
    title: 'Small-batch care',
    description: 'Nothing here is designed like a factory product. The brand and the bake both stay personal.',
  },
  {
    icon: Sparkles,
    title: 'Atmosphere matters',
    description: 'From packaging to page transitions, the feeling around the cookie should be memorable too.',
  },
];

const timeline = [
  ['2024', 'Started as a tiny concept bakery', 'A small experiment in combining strong visual identity with a better tasting box.'],
  ['2025', 'Built the signature dark range', 'We leaned into darker cocoa profiles, slower pacing, and a more distinct point of view.'],
  ['Now', 'Refining the studio experience', 'Dark Cookies is becoming a boutique bakery brand with clearer storytelling and calmer design.'],
];

const team = [
  {
    name: 'Midnight Noir',
    role: 'Dark chocolate',
    image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=1600&auto=format&fit=crop',
  },
  {
    name: 'Caramel Crumble',
    role: 'Butter caramel',
    image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?q=80&w=1600&auto=format&fit=crop',
  },
  {
    name: 'Golden Crunch',
    role: 'Signature bake',
    image: 'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?q=80&w=1600&auto=format&fit=crop',
  },
];

const About = () => {
  const { switchPage } = usePageTransition();

  return (
    <div className="px-6 pt-32 md:px-8">
      <div className="relative overflow-hidden rounded-[3rem] bg-[#181211] text-cream shadow-[0_30px_90px_rgba(24,18,17,0.22)]">
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_16%_18%,rgba(240,163,131,0.18),transparent_20%),radial-gradient(circle_at_84%_16%,rgba(183,211,203,0.10),transparent_18%),linear-gradient(180deg,rgba(255,255,255,0.02),transparent_30%)]" />
        <div className="pointer-events-none absolute inset-0 opacity-[0.08] bg-[linear-gradient(rgba(255,255,255,0.9)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.9)_1px,transparent_1px)] bg-[size:48px_48px]" />

        <section className="relative mx-auto grid max-w-7xl gap-10 px-6 pb-14 pt-8 md:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
          <div>
            <span className="inline-flex items-center gap-3 rounded-full border border-white/10 bg-white/5 px-4 py-3 text-[11px] font-semibold uppercase tracking-[0.3em] text-cream/72">
              <span className="h-2 w-2 rounded-full bg-caramel shadow-[0_0_0_6px_rgba(240,163,131,0.12)]" />
              About Dark Cookies
            </span>

            <h1 className="mt-8 font-serif text-[4rem] leading-[0.84] tracking-[-0.05em] text-cream md:text-[7rem]">
              The story behind
              <span className="block text-[#b7d3cb] italic">the darker crumb.</span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-cream/62 md:text-lg">
              This page now leans into a moodier, late-night bakery theme: deeper tones,
              softer highlights, and a more cinematic presentation of the brand story.
            </p>

            <div className="mt-10 flex flex-col gap-4 sm:flex-row">
              <MagneticButton
                onClick={() => switchPage('/shop')}
                className="inline-flex w-full items-center justify-center rounded-full bg-caramel px-6 py-4 font-semibold text-cream shadow-[0_18px_40px_rgba(216,102,83,0.24)] sm:w-auto"
              >
                Explore the menu
              </MagneticButton>
              <MagneticButton
                onClick={() => switchPage('/contact')}
                className="inline-flex w-full items-center justify-center rounded-full border border-white/12 bg-white/6 px-6 py-4 font-semibold text-cream sm:w-auto"
              >
                Work with us
              </MagneticButton>
            </div>
          </div>

          <div className="grid gap-5">
            <div className="rounded-[2.4rem] border border-white/8 bg-white/5 p-6 backdrop-blur-xl md:p-8">
              <div className="text-[11px] uppercase tracking-[0.28em] text-cream/42">
                Studio note
              </div>
              <h2 className="mt-4 font-serif text-5xl leading-none text-cream md:text-6xl">
                Built for appetite and atmosphere.
              </h2>
              <p className="mt-5 text-sm leading-7 text-cream/58">
                Dark Cookies treats flavor, packaging, and interface as one system. The
                intention is simple: the brand should feel as rich as the bite.
              </p>
            </div>

            <div className="grid gap-5 md:grid-cols-[1.1fr_0.9fr]">
              <div className="rounded-[2rem] border border-[#b7d3cb]/12 bg-[#b7d3cb]/10 p-6 text-cream">
                <div className="flex items-center gap-2 text-[11px] uppercase tracking-[0.24em] text-[#b7d3cb]">
                  <Star size={14} />
                  House standard
                </div>
                <div className="mt-3 font-serif text-4xl leading-none">Never generic.</div>
                <p className="mt-4 text-sm leading-7 text-cream/62">
                  If it feels too safe, too flat, or too expected, we keep refining.
                </p>
              </div>

              <div className="rounded-[2rem] bg-[#f0a383] p-6 text-[#221816] shadow-[0_18px_48px_rgba(240,163,131,0.16)]">
                <div className="text-[11px] uppercase tracking-[0.24em] text-[#221816]/55">
                  Core belief
                </div>
                <p className="mt-3 font-serif text-3xl leading-tight">
                  Warmth matters more than polish.
                </p>
              </div>
            </div>
          </div>
        </section>

        <section className="relative left-1/2 w-screen -translate-x-1/2 border-y border-white/8 bg-[#120d0c] py-5 text-cream">
          <motion.div
            animate={{ x: '-50%' }}
            transition={{ duration: 26, repeat: Infinity, ease: 'linear' }}
            className="flex w-max gap-12 whitespace-nowrap font-mono text-sm uppercase tracking-[0.34em]"
          >
            {Array.from({ length: 16 }, (_, index) => (
              <span key={index}>dark cookies • after-hours bakery • cocoa studio •</span>
            ))}
          </motion.div>
        </section>

        <section className="relative mx-auto max-w-7xl px-6 py-16 md:px-8">
          <div className="grid gap-8 lg:grid-cols-[0.98fr_1.02fr] lg:items-center">
            <div>
              <div className="text-[11px] uppercase tracking-[0.28em] text-cream/42">
                Our manifesto
              </div>
              <h2 className="mt-4 font-serif text-5xl leading-[0.92] md:text-6xl">
                Comfort should feel deep,
                <span className="block text-caramel italic">not disposable.</span>
              </h2>
            </div>

            <div className="space-y-5 rounded-[2.2rem] border border-white/8 bg-white/4 p-6 text-base leading-8 text-cream/62 backdrop-blur-md md:p-8">
              <p>
                We believe a cookie can carry memory, mood, and identity all at once. That is
                why the tone of the brand matters just as much as the recipe.
              </p>
              <p>
                Dark Cookies is meant to feel intimate, rich, and a little cinematic. The
                visuals should pull you in the same way the first bite does.
              </p>
            </div>
          </div>
        </section>

        <section className="relative mx-auto grid max-w-7xl gap-6 px-6 pb-6 md:px-8 lg:grid-cols-3">
          {principles.map((item, index) => (
            <motion.div
              key={item.title}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: index * 0.08 }}
              className="rounded-[2rem] border border-white/8 bg-white/5 p-6 backdrop-blur-md"
            >
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-caramel/12 text-caramel">
                <item.icon size={18} />
              </div>
              <h3 className="mt-5 font-serif text-4xl leading-none text-cream">{item.title}</h3>
              <p className="mt-4 text-sm leading-7 text-cream/58">{item.description}</p>
            </motion.div>
          ))}
        </section>

        <section className="relative mx-auto grid max-w-7xl gap-8 px-6 py-10 md:px-8 lg:grid-cols-[0.92fr_1.08fr]">
          <div className="rounded-[2.5rem] border border-white/8 bg-[#120d0c] p-8 md:p-10">
            <div className="text-[11px] uppercase tracking-[0.28em] text-caramel/75">
              Timeline
            </div>
            <h2 className="mt-4 font-serif text-5xl leading-none md:text-6xl">
              How the studio sharpened its point of view.
            </h2>

            <div className="mt-8 space-y-6">
              {timeline.map(([year, title, copy]) => (
                <div key={year} className="border-t border-white/8 pt-6 first:border-t-0 first:pt-0">
                  <div className="text-[11px] uppercase tracking-[0.28em] text-[#b7d3cb]">{year}</div>
                  <h3 className="mt-3 font-serif text-4xl leading-none">{title}</h3>
                  <p className="mt-3 text-sm leading-7 text-cream/58">{copy}</p>
                </div>
              ))}
            </div>
          </div>

          <div className="overflow-hidden rounded-[2.5rem] border border-white/8 bg-[#120d0c]">
            <div className="relative h-full min-h-[460px]">
              <img
                src="https://images.unsplash.com/photo-1499636136210-6f4ee915583e?q=80&w=2400&auto=format&fit=crop"
                alt="Dark Cookies kitchen"
                className="h-full w-full object-cover opacity-88"
              />
              <div className="absolute inset-0 bg-[linear-gradient(180deg,rgba(17,12,11,0.10),rgba(17,12,11,0.78))]" />
              <div className="absolute left-0 right-0 top-0 h-28 bg-gradient-to-b from-black/20 to-transparent" />
              <div className="absolute bottom-0 left-0 right-0 p-6 md:p-8">
                <div className="rounded-[2rem] border border-white/10 bg-black/24 p-6 backdrop-blur-md">
                  <div className="text-[11px] uppercase tracking-[0.28em] text-caramel/75">
                    Kitchen philosophy
                  </div>
                  <p className="mt-4 font-serif text-3xl leading-tight text-cream">
                    “The mood of the brand should match the depth of the bake.”
                  </p>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="relative mx-auto max-w-7xl px-6 py-10 md:px-8">
          <div className="flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="text-[11px] uppercase tracking-[0.28em] text-cream/42">
                Signature cookies
              </div>
              <h2 className="mt-3 font-serif text-5xl leading-none md:text-6xl">
                Three bakes that define the house.
              </h2>
            </div>
            <p className="max-w-md text-sm leading-7 text-cream/58">
              Swapped the old portrait-style visuals for cookie imagery so this section feels
              closer to the actual bakery brand.
            </p>
          </div>

          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {team.map((person, index) => (
              <motion.div
                key={person.name}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: '-80px' }}
                transition={{ delay: index * 0.08 }}
                className="overflow-hidden rounded-[2rem] border border-white/8 bg-white/5 backdrop-blur-md"
              >
                <div className="h-[360px] overflow-hidden">
                  <img
                    src={person.image}
                    alt={person.name}
                    className="h-full w-full object-cover grayscale transition-all duration-700 hover:scale-105 hover:grayscale-0"
                  />
                </div>
                <div className="p-6">
                  <h3 className="font-serif text-4xl leading-none text-cream">{person.name}</h3>
                  <p className="mt-3 text-[11px] uppercase tracking-[0.24em] text-[#b7d3cb]">
                    {person.role}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </section>

        <section className="relative mx-auto max-w-7xl px-6 pb-14 pt-6 text-center md:px-8">
          <div className="rounded-[2.8rem] border border-white/8 bg-[linear-gradient(135deg,#1f1614,#32211c)] p-8 md:p-12">
            <div className="text-[11px] uppercase tracking-[0.28em] text-caramel/75">
              Next step
            </div>
            <h2 className="mt-4 font-serif text-5xl leading-[0.94] md:text-7xl">
              Ready to taste the point of view?
            </h2>
            <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-cream/58 md:text-base">
              The story lands best when it ends with a box in your hands.
            </p>

            <div className="mt-8 flex flex-col justify-center gap-4 sm:flex-row">
              <MagneticButton
                onClick={() => switchPage('/shop')}
                className="inline-flex w-full items-center justify-center rounded-full bg-caramel px-6 py-4 font-semibold text-cream shadow-[0_18px_40px_rgba(216,102,83,0.24)] sm:w-auto"
              >
                Shop Dark Cookies
              </MagneticButton>
              <MagneticButton
                onClick={() => switchPage('/contact')}
                className="inline-flex w-full items-center justify-center rounded-full border border-white/12 bg-white/6 px-6 py-4 font-semibold text-cream sm:w-auto"
              >
                Start a collaboration
              </MagneticButton>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default About;
