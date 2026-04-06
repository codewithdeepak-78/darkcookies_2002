import React, { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, Lock, Mail, ShieldCheck, Sparkles } from 'lucide-react';
import Footer from '../components/Footer';
import MagneticButton from '../components/MagneticButton';

const LoginInput = ({ label, type = 'text', placeholder, icon: Icon }) => (
  <label className="block">
    <span className="text-[11px] uppercase tracking-[0.28em] text-cream/42">{label}</span>
    <div className="mt-3 flex items-center gap-3 rounded-[1.5rem] border border-white/10 bg-white/6 px-5 py-4">
      <Icon size={18} className="text-caramel" />
      <input
        type={type}
        placeholder={placeholder}
        className="w-full bg-transparent text-cream placeholder:text-cream/24 focus:outline-none"
      />
    </div>
  </label>
);

const Login = () => {
  const [isSubmitted, setIsSubmitted] = useState(false);

  const handleSubmit = (event) => {
    event.preventDefault();
    setIsSubmitted(true);
    setTimeout(() => setIsSubmitted(false), 2500);
  };

  return (
    <div className="px-6 pb-0 pt-32 text-chocolate md:px-8">
      <section className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.92fr_1.08fr] lg:items-center">
        <div>
          <span className="eyebrow">Member access</span>
          <h1 className="mt-8 font-serif text-[4rem] leading-[0.86] tracking-[-0.05em] md:text-[7rem]">
            Sign in to your
            <span className="block italic text-caramel">Dark Cookies account.</span>
          </h1>
          <p className="mt-6 max-w-2xl text-base leading-8 text-chocolate/64 md:text-lg">
            Access saved orders, revisit your favorites, and manage future bakery drops
            with the same softer Dark Cookies interface as the rest of the site.
          </p>

          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            <div className="glass-card rounded-[1.8rem] p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-caramel/12 text-caramel">
                <Sparkles size={18} />
              </div>
              <h2 className="mt-4 font-serif text-4xl leading-none">Faster reorders</h2>
              <p className="mt-3 text-sm leading-7 text-chocolate/62">
                Jump back into your last order without searching the whole menu again.
              </p>
            </div>

            <div className="dark-panel rounded-[1.8rem] p-5">
              <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/8 text-caramel">
                <ShieldCheck size={18} />
              </div>
              <h2 className="mt-4 font-serif text-4xl leading-none">Private account space</h2>
              <p className="mt-3 text-sm leading-7 text-cream/58">
                Keep order details, addresses, and preferred drops in one place.
              </p>
            </div>
          </div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          className="dark-panel rounded-[2.8rem] p-6 md:p-8"
        >
          <div className="flex flex-col gap-4 border-b border-white/8 pb-6 md:flex-row md:items-end md:justify-between">
            <div>
              <div className="text-[11px] uppercase tracking-[0.28em] text-cream/42">
                Login
              </div>
              <h2 className="mt-2 font-serif text-5xl leading-none md:text-6xl">
                Welcome back.
              </h2>
            </div>
            <div className="rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] uppercase tracking-[0.22em] text-cream/52">
              UI demo form
            </div>
          </div>

          <form onSubmit={handleSubmit} className="mt-8 space-y-6">
            <LoginInput
              label="Email address"
              type="email"
              placeholder="you@darkcookies.com"
              icon={Mail}
            />

            <LoginInput
              label="Password"
              type="password"
              placeholder="Enter your password"
              icon={Lock}
            />

            <div className="flex items-center justify-between gap-4 text-sm text-cream/56">
              <label className="flex items-center gap-3">
                <input type="checkbox" className="h-4 w-4 rounded border-white/15 bg-white/10" />
                Remember me
              </label>
              <a href="#" className="text-caramel transition-colors hover:text-cream">
                Forgot password?
              </a>
            </div>

            <MagneticButton className="primary-button w-full">
              <AnimatePresence mode="wait">
                {!isSubmitted ? (
                  <motion.span
                    key="login"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    className="flex items-center gap-3"
                  >
                    Sign in
                    <ArrowRight size={18} />
                  </motion.span>
                ) : (
                  <motion.span
                    key="success"
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -14 }}
                    className="flex items-center gap-3"
                  >
                    Signed in
                    <Sparkles size={18} />
                  </motion.span>
                )}
              </AnimatePresence>
            </MagneticButton>

            <div className="rounded-[1.8rem] border border-white/8 bg-white/5 p-5 text-sm leading-7 text-cream/56">
              New here? <a href="#" className="text-caramel hover:text-cream">Create an account</a> to save favorites and track your bakery orders.
            </div>
          </form>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
};

export default Login;
