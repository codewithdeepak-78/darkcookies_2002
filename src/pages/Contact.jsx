import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Instagram,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
  Send,
  Sparkles,
  Twitter,
} from 'lucide-react';
import Footer from '../components/Footer';
import MagneticButton from '../components/MagneticButton';

const contactCards = [
  {
    icon: Mail,
    title: 'Email',
    content: 'hello@darkcookies.com',
    link: 'mailto:hello@darkcookies.com',
  },
  {
    icon: MapPin,
    title: 'Visit',
    content: '221B Sugar Street, London',
    link: 'https://maps.google.com',
  },
  {
    icon: Phone,
    title: 'Call',
    content: '+44 (0) 20 7946 0123',
    link: 'tel:+4402079460123',
  },
];

const socialLinks = [
  { icon: Instagram, label: 'Instagram' },
  { icon: Twitter, label: 'Twitter' },
  { icon: MessageCircle, label: 'Discord' },
];

const InputField = ({ label, type = 'text', placeholder }) => (
  <label className="block">
    <span className="text-[11px] uppercase tracking-[0.28em] text-cream/42">{label}</span>
    <input
      type={type}
      placeholder={placeholder}
      className="mt-3 w-full rounded-[1.4rem] border border-white/10 bg-white/6 px-5 py-4 text-cream placeholder:text-cream/24 focus:border-caramel focus:outline-none"
    />
  </label>
);

const Contact = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 3000);
  };

  return (
    <div className="px-6 pb-0 pt-32 text-chocolate md:px-8">
      <section className="mx-auto max-w-7xl">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-end">
          <div>
            <span className="eyebrow">Inquiries & custom work</span>
            <h1 className="mt-8 font-serif text-[4.2rem] leading-[0.86] tracking-[-0.05em] md:text-[7rem]">
              Let’s make your next box
              <span className="block italic text-caramel">feel unforgettable.</span>
            </h1>
            <p className="mt-6 max-w-xl text-base leading-8 text-chocolate/64 md:text-lg">
              Reach out for gifting, events, seasonal collaborations, or a custom batch that
              deserves better packaging and better cookies.
            </p>
          </div>

          <div className="glass-card rounded-[2.25rem] p-6 md:p-8">
            <div className="text-[11px] uppercase tracking-[0.28em] text-chocolate/42">
              Response time
            </div>
            <div className="mt-3 font-serif text-5xl leading-none md:text-6xl">Within 24 hours</div>
            <p className="mt-4 max-w-lg text-sm leading-7 text-chocolate/62">
              We answer studio bookings, custom packaging requests, and wholesale questions
              Monday through Saturday.
            </p>
            <div className="mt-6 flex flex-wrap gap-3">
              {['Corporate gifting', 'Events', 'Custom flavors'].map((item) => (
                <span
                  key={item}
                  className="rounded-full border border-chocolate/10 bg-white/60 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.22em] text-chocolate/62"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="mx-auto mt-14 grid max-w-7xl gap-8 lg:grid-cols-[0.82fr_1.18fr]">
        <div className="space-y-5">
          {contactCards.map((card, index) => (
            <motion.a
              key={card.title}
              href={card.link}
              initial={{ opacity: 0, y: 24 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-80px' }}
              transition={{ delay: index * 0.08 }}
              className="glass-card block rounded-[2rem] p-6"
            >
              <div className="flex items-start justify-between gap-4">
                <div>
                  <div className="flex h-12 w-12 items-center justify-center rounded-full bg-caramel/12 text-caramel">
                    <card.icon size={18} />
                  </div>
                  <div className="mt-5 text-[11px] uppercase tracking-[0.28em] text-chocolate/42">
                    {card.title}
                  </div>
                  <div className="mt-2 font-serif text-4xl leading-none text-chocolate">
                    {card.content}
                  </div>
                </div>
                <ArrowUpRight size={18} className="mt-1 text-chocolate/35" />
              </div>
            </motion.a>
          ))}

          <div className="dark-panel rounded-[2rem] p-6">
            <div className="text-[11px] uppercase tracking-[0.28em] text-caramel/80">
              Social
            </div>
            <div className="mt-5 flex gap-3">
              {socialLinks.map((social) => (
                <a
                  key={social.label}
                  href="#"
                  className="flex h-12 w-12 items-center justify-center rounded-full border border-white/10 bg-white/5 text-cream/70 transition-colors hover:text-caramel"
                >
                  <social.icon size={18} />
                </a>
              ))}
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="dark-panel rounded-[2.5rem] p-6 md:p-8"
        >
          <div className="flex flex-col gap-4 border-b border-white/8 pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="text-[11px] uppercase tracking-[0.28em] text-cream/42">
                Project brief
              </div>
              <h2 className="mt-2 font-serif text-5xl leading-none md:text-6xl">
                Tell us what you need.
              </h2>
            </div>
            <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-cream/52">
              Custom orders welcome
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <div className="grid gap-6 md:grid-cols-2">
              <InputField label="Your name" placeholder="Ava Thompson" />
              <InputField label="Email address" type="email" placeholder="ava@studio.com" />
            </div>
            <InputField label="Occasion" placeholder="Holiday gifting / launch event / custom batch" />

            <label className="block">
              <span className="text-[11px] uppercase tracking-[0.28em] text-cream/42">
                Your message
              </span>
              <textarea
                rows="5"
                placeholder="Share the event, quantity, flavors, delivery date, or anything else we should know."
                className="mt-3 w-full rounded-[1.6rem] border border-white/10 bg-white/6 px-5 py-4 text-cream placeholder:text-cream/24 focus:border-caramel focus:outline-none"
              />
            </label>

            <div className="flex flex-col gap-4 md:flex-row md:items-center md:justify-between">
              <p className="text-sm leading-7 text-cream/58">
                We usually come back with a proposal, timeline, and flavor suggestions on the
                first reply.
              </p>

              <MagneticButton className="primary-button w-full md:w-auto">
                <AnimatePresence mode="wait">
                  {!isSubmitted ? (
                    <motion.span
                      key="send"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -16 }}
                      className="flex items-center gap-3"
                    >
                      Send inquiry
                      <Send size={18} />
                    </motion.span>
                  ) : (
                    <motion.span
                      key="sent"
                      initial={{ opacity: 0, y: 16 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -16 }}
                      className="flex items-center gap-3"
                    >
                      Sent
                      <Sparkles size={18} />
                    </motion.span>
                  )}
                </AnimatePresence>
              </MagneticButton>
            </div>
          </form>
        </motion.div>
      </section>

      <section className="relative left-1/2 mt-16 w-screen -translate-x-1/2 rotate-[1deg] border-y border-chocolate/10 bg-[#9ac8b7] py-5 text-chocolate">
        <motion.div
          animate={{ x: '-50%' }}
          transition={{ duration: 28, repeat: Infinity, ease: 'linear' }}
          className="flex w-max gap-12 whitespace-nowrap font-mono text-sm uppercase tracking-[0.32em]"
        >
          {Array.from({ length: 16 }, (_, index) => (
            <span key={index}>Collaborations • gifting • custom drops •</span>
          ))}
        </motion.div>
      </section>

      <Footer />
    </div>
  );
};

export default Contact;
