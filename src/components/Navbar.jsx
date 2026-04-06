import React, { useState } from "react";
import { AnimatePresence, motion, useScroll, useTransform } from "framer-motion";
import {
  ChevronRight,
  Menu,
  Minus,
  Plus,
  Search,
  ShoppingBag,
  Sparkles,
  Trash2,
  X,
} from "lucide-react";
import { useLocation } from "react-router-dom";
import { cn } from "../lib/utils";
import { useCart } from "../context/CartContext";
import { usePageTransition } from "../context/TransitionContext";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "Shop", path: "/shop" },
  { name: "About", path: "/about" },
  { name: "Contact", path: "/contact" },
];

const mobileLinks = [...navLinks, { name: "Login", path: "/login" }];

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isSearchOpen, setIsSearchOpen] = useState(false);
  const location = useLocation();
  const { switchPage } = usePageTransition();
  const { scrollY } = useScroll();
  const {
    cart,
    removeFromCart,
    updateQuantity,
    cartCount,
    cartTotal,
    isCartOpen,
    setIsCartOpen,
  } = useCart();

  const navY = useTransform(scrollY, [0, 120], [18, 10]);
  const navScale = useTransform(scrollY, [0, 120], [1, 0.97]);

  const handleNavigation = (event, path) => {
    event.preventDefault();
    setIsMenuOpen(false);
    if (location.pathname !== path) {
      switchPage(path);
    }
  };

  return (
    <>
      <div className="fixed inset-x-0 top-0 z-[120] flex justify-center px-4 md:px-6 pointer-events-none">
        <motion.nav
          style={{ y: navY, scale: navScale }}
          className="pointer-events-auto mt-3 flex w-full max-w-7xl items-center justify-between rounded-full border border-white/70 bg-white/60 px-4 py-3 shadow-[0_18px_60px_rgba(94,58,48,0.12)] backdrop-blur-xl md:px-6"
        >
          <a
            href="/"
            onClick={(event) => handleNavigation(event, "/")}
            className="group flex items-center gap-3"
          >
            <div className="flex h-11 w-11 items-center justify-center rounded-full bg-gradient-to-br from-caramel via-[#f7b194] to-cookie text-lg font-black text-cream shadow-[0_10px_24px_rgba(237,132,104,0.28)]">
              D
            </div>
            <div className="hidden sm:block">
              <div className="font-serif text-3xl font-semibold leading-none tracking-tight text-chocolate transition-colors duration-300 group-hover:text-caramel">
                Dark Cookies
              </div>
              <div className="text-[10px] uppercase tracking-[0.28em] text-chocolate/55 transition-colors duration-300 group-hover:text-chocolate/80">
                Slow-baked studio
              </div>
            </div>
          </a>

          <div className="hidden items-center gap-2 rounded-full border border-chocolate/8 bg-white/50 p-1.5 md:flex">
            {navLinks.map((link) => {
              const isActive = location.pathname === link.path;
              return (
                <a
                  key={link.path}
                  href={link.path}
                  onClick={(event) => handleNavigation(event, link.path)}
                  className={cn(
                    "relative rounded-full px-4 py-2 text-sm font-medium transition-colors duration-300",
                    isActive ? "text-cream" : "text-chocolate/62 hover:text-caramel",
                  )}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-pill"
                      className="absolute inset-0 rounded-full bg-chocolate"
                      transition={{ type: "spring", stiffness: 320, damping: 30 }}
                    />
                  )}
                  <span className="relative z-10">{link.name}</span>
                </a>
              );
            })}
          </div>

          <div className="hidden items-center gap-3 md:flex">
            <a
              href="/login"
              onClick={(event) => handleNavigation(event, "/login")}
              className={cn(
                "rounded-full border px-4 py-2 text-sm font-medium transition-colors duration-300",
                location.pathname === "/login"
                  ? "border-chocolate bg-chocolate text-cream"
                  : "border-chocolate/10 bg-white/55 text-chocolate/75 hover:text-caramel"
              )}
            >
              Login
            </a>
            <button
              onClick={() => setIsSearchOpen(true)}
              className="flex h-11 items-center gap-2 rounded-full border border-chocolate/10 bg-white/55 px-4 text-sm font-medium text-chocolate/75 transition-colors hover:text-chocolate"
            >
              <Search size={16} />
              Search
            </button>
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex h-11 w-11 items-center justify-center rounded-full bg-chocolate text-cream shadow-[0_14px_30px_rgba(45,31,26,0.24)] transition-transform hover:scale-[1.03]"
            >
              <ShoppingBag size={18} />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-caramel px-1 text-[10px] font-bold text-cream">
                  {cartCount}
                </span>
              )}
            </button>
          </div>

          <div className="flex items-center gap-2 md:hidden">
            <button
              onClick={() => setIsCartOpen(true)}
              className="relative flex h-11 w-11 items-center justify-center rounded-full border border-chocolate/10 bg-white/60 text-chocolate"
            >
              <ShoppingBag size={18} />
              {cartCount > 0 && (
                <span className="absolute -right-1 -top-1 flex h-5 min-w-5 items-center justify-center rounded-full bg-caramel px-1 text-[10px] font-bold text-cream">
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={() => setIsMenuOpen(true)}
              className="flex h-11 w-11 items-center justify-center rounded-full bg-chocolate text-cream"
            >
              <Menu size={20} />
            </button>
          </div>
        </motion.nav>
      </div>

      <AnimatePresence>
        {isMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[160] bg-[#2d1f1ae8] px-6 py-8 text-cream backdrop-blur-xl md:hidden"
          >
            <div className="flex items-center justify-between">
              <div>
                <div className="font-serif text-3xl leading-none">Dark Cookies</div>
                <div className="mt-1 text-[10px] uppercase tracking-[0.3em] text-cream/45">
                  Menu
                </div>
              </div>
              <button
                onClick={() => setIsMenuOpen(false)}
                className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5"
              >
                <X size={20} />
              </button>
            </div>

            <div className="mt-16 flex flex-col gap-5">
              {mobileLinks.map((link, index) => (
                <motion.a
                  key={link.path}
                  href={link.path}
                  onClick={(event) => handleNavigation(event, link.path)}
                  initial={{ opacity: 0, y: 24 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 12 }}
                  transition={{ delay: index * 0.08 }}
                  className="rounded-[2rem] border border-white/8 bg-white/5 px-6 py-5 transition-colors duration-300 hover:border-caramel/40 hover:text-caramel"
                >
                  <div className="text-[11px] uppercase tracking-[0.25em] text-cream/40">
                    {location.pathname === link.path ? "Current page" : "Open page"}
                  </div>
                  <div className="mt-1 font-serif text-4xl leading-none">{link.name}</div>
                </motion.a>
              ))}
            </div>

            <div className="mt-10 grid grid-cols-2 gap-4">
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  setIsSearchOpen(true);
                }}
                className="rounded-[1.75rem] border border-white/8 bg-white/5 px-5 py-5 text-left"
              >
                <Search size={18} />
                <div className="mt-4 text-sm font-medium">Search flavors</div>
              </button>
              <button
                onClick={() => {
                  setIsMenuOpen(false);
                  setIsCartOpen(true);
                }}
                className="rounded-[1.75rem] border border-white/8 bg-white/5 px-5 py-5 text-left"
              >
                <ShoppingBag size={18} />
                <div className="mt-4 text-sm font-medium">Open your bag</div>
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isCartOpen && (
          <div className="fixed inset-0 z-[170] pointer-events-none">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsCartOpen(false)}
              className="absolute inset-0 bg-[#2d1f1a66] backdrop-blur-sm pointer-events-auto"
            />
            <motion.aside
              initial={{ x: "100%" }}
              animate={{ x: 0 }}
              exit={{ x: "100%" }}
              transition={{ type: "spring", damping: 28, stiffness: 260 }}
              className="dark-panel absolute right-0 top-0 flex h-full w-full max-w-xl flex-col rounded-none md:rounded-l-[2rem] pointer-events-auto"
            >
              <div className="flex items-center justify-between border-b border-white/8 px-6 py-6 md:px-8">
                <div>
                  <div className="text-[11px] uppercase tracking-[0.28em] text-cream/45">
                    Your order
                  </div>
                  <h2 className="mt-1 font-serif text-4xl leading-none">Cookie Bag</h2>
                </div>
                <button
                  onClick={() => setIsCartOpen(false)}
                  className="flex h-11 w-11 items-center justify-center rounded-full border border-white/10 bg-white/5 text-cream/70"
                >
                  <X size={18} />
                </button>
              </div>

              <div className="flex-1 overflow-y-auto px-6 py-6 md:px-8">
                {cart.length === 0 ? (
                  <div className="flex h-full flex-col items-center justify-center text-center">
                    <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/6 text-caramel">
                      <ShoppingBag size={30} />
                    </div>
                    <h3 className="mt-6 font-serif text-4xl">Bag is empty</h3>
                    <p className="mt-3 max-w-xs text-sm leading-6 text-cream/55">
                      Add a few fresh-baked favorites and they will appear here.
                    </p>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        className="rounded-[2rem] border border-white/8 bg-white/5 p-4"
                      >
                        <div className="flex gap-4">
                          <div className="flex h-[5.5rem] w-[5.5rem] items-center justify-center rounded-[1.5rem] bg-white/6 p-2">
                            <img
                              src={item.image}
                              alt={item.name}
                              className="h-full w-full object-contain"
                            />
                          </div>
                          <div className="flex flex-1 flex-col justify-between">
                            <div className="flex items-start justify-between gap-4">
                              <div>
                                <h4 className="font-serif text-3xl leading-none">{item.name}</h4>
                                <p className="mt-2 text-[11px] uppercase tracking-[0.24em] text-cream/45">
                                  {item.category}
                                </p>
                              </div>
                              <button
                                onClick={() => removeFromCart(item.id)}
                                className="text-cream/35 transition-colors hover:text-caramel"
                              >
                                <Trash2 size={16} />
                              </button>
                            </div>

                            <div className="mt-4 flex items-center justify-between">
                              <div className="flex items-center gap-3 rounded-full border border-white/10 bg-black/10 px-3 py-2">
                                <button
                                  onClick={() => updateQuantity(item.id, -1)}
                                  className="text-cream/60 transition-colors hover:text-caramel"
                                >
                                  <Minus size={14} />
                                </button>
                                <span className="min-w-5 text-center text-sm font-semibold">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => updateQuantity(item.id, 1)}
                                  className="text-cream/60 transition-colors hover:text-caramel"
                                >
                                  <Plus size={14} />
                                </button>
                              </div>
                              <span className="font-serif text-3xl text-caramel">
                                ${(item.price * item.quantity).toFixed(2)}
                              </span>
                            </div>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </div>
                )}
              </div>

              <div className="border-t border-white/8 bg-black/10 px-6 py-6 md:px-8">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="text-[11px] uppercase tracking-[0.28em] text-cream/45">
                      Estimated total
                    </div>
                    <div className="mt-2 font-serif text-4xl text-caramel">
                      ${cartTotal.toFixed(2)}
                    </div>
                  </div>
                  <div className="hidden rounded-full border border-white/10 bg-white/5 px-4 py-2 text-[11px] uppercase tracking-[0.24em] text-cream/50 md:flex md:items-center md:gap-2">
                    <Sparkles size={14} />
                    Freshly packed
                  </div>
                </div>
                <button
                  disabled={cart.length === 0}
                  className="mt-5 flex w-full items-center justify-center gap-2 rounded-full bg-caramel px-6 py-4 font-semibold text-cream transition-transform enabled:hover:scale-[1.01] disabled:cursor-not-allowed disabled:opacity-40"
                >
                  Checkout
                  <ChevronRight size={18} />
                </button>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isSearchOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-[180] flex items-center justify-center bg-[#fff8f1ee] p-6 backdrop-blur-xl"
          >
            <button
              onClick={() => setIsSearchOpen(false)}
              className="absolute right-6 top-6 flex h-12 w-12 items-center justify-center rounded-full border border-chocolate/10 bg-white/70 text-chocolate"
            >
              <X size={18} />
            </button>
            <div className="glass-card w-full max-w-4xl rounded-[2.5rem] p-6 md:p-10">
              <div className="text-[11px] uppercase tracking-[0.28em] text-chocolate/45">
                Search the collection
              </div>
              <div className="mt-6 flex items-center gap-4 border-b border-chocolate/10 pb-4">
                <Search size={22} className="text-caramel" />
                <input
                  type="text"
                  autoFocus
                  placeholder="Try 'dark chocolate' or 'gift box'"
                  className="w-full bg-transparent text-2xl text-chocolate placeholder:text-chocolate/25 focus:outline-none md:text-5xl"
                />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};

export default Navbar;
