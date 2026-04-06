import React, { useMemo, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ArrowRight, ShoppingBag, Sparkles, Star } from 'lucide-react';
import Footer from '../components/Footer';
import MagneticButton from '../components/MagneticButton';
import { useCart } from '../context/CartContext';

const COOKIES = [
    {
        id: 1,
        name: 'Midnight Noir',
        category: 'Dark Chocolate',
        price: 4.5,
        rating: 4.9,
        badge: 'Best seller',
        image: 'https://images.unsplash.com/photo-1499636136210-6f4ee915583e?auto=format&fit=crop&w=1200&q=80',
        description: 'Ultra-dark 74% Venezuelan cocoa with a whisper of espresso.',
    },
    {
        id: 2,
        name: 'Sea Salt Obsidian',
        category: 'Dark Chocolate',
        price: 4.25,
        rating: 4.8,
        badge: 'Bakery favorite',
        image: 'https://images.unsplash.com/photo-1558961363-fa8fdf82db35?auto=format&fit=crop&w=1200&q=80',
        description: 'Intense dark chocolate chunks finished with flaky Maldon salt.',
    },
    {
        id: 3,
        name: 'Amber Glow',
        category: 'Signature',
        price: 3.75,
        rating: 5,
        badge: 'Soft center',
        image: 'https://images.unsplash.com/photo-1519864600265-abb23847ef2c?auto=format&fit=crop&w=1200&q=80',
        description: 'Buttery dough infused with artisanal burnt sugar caramel.',
    },
    {
        id: 4,
        name: 'Velvet Rouge',
        category: 'Specialty',
        price: 4,
        rating: 4.7,
        badge: 'Seasonal',
        image: 'https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=1200&q=80',
        description: 'Velvety red cocoa dough with a silky white chocolate core.',
    },
    {
        id: 5,
        name: 'Matcha Zen',
        category: 'Artisan',
        price: 4.5,
        rating: 4.6,
        badge: 'Bright notes',
        image: 'https://images.unsplash.com/photo-1590080875515-8a3a8dc5735e?auto=format&fit=crop&w=1200&q=80',
        description: 'Ceremonial Uji matcha balanced with smooth white chocolate.',
    },
    {
        id: 6,
        name: 'Nutty Nirvana',
        category: 'Hazelnut',
        price: 4.25,
        rating: 4.9,
        badge: 'Rich roast',
        image: 'https://images.unsplash.com/photo-1574085733277-851d9d856a3a?auto=format&fit=crop&w=1200&q=80',
        description: 'Slow-roasted Piedmont hazelnuts paired with milk chocolate ganache.',
    },
];

const filters = ['All', ...new Set(COOKIES.map((cookie) => cookie.category))];

const Shop = () => {
    const { addToCart } = useCart();
    const [activeFilter, setActiveFilter] = useState('All');
    const [selectedCookie, setSelectedCookie] = useState(null);

    const visibleCookies = useMemo(() => {
        if (activeFilter === 'All') return COOKIES;
        return COOKIES.filter((cookie) => cookie.category === activeFilter);
    }, [activeFilter]);

    return (
        <div className="px-6 pt-32 text-chocolate md:px-8">
            <section className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[1.05fr_0.95fr] lg:items-end">
                <div>
                    <span className="eyebrow">Dark Cookies shop</span>
                    <h1 className="mt-8 font-serif text-[4rem] leading-[0.86] tracking-[-0.05em] md:text-[7rem]">
                        Curated for late-night cravings
                        <span className="block italic text-caramel">and slow bites.</span>
                    </h1>
                    <p className="mt-6 max-w-2xl text-base leading-8 text-chocolate/64 md:text-lg">
                        The new shop trades the old physics shelf experiment for a clearer
                        storefront: stronger product focus, better spacing, and a more premium
                        browsing rhythm.
                    </p>

                    <div className="mt-10 flex flex-wrap gap-3">
                        {[
                            ['06', 'Daily flavors'],
                            ['24h', 'Fresh-baked dispatch'],
                            ['4.9', 'Average rating'],
                        ].map(([value, label]) => (
                            <div
                                key={label}
                                className="glass-card rounded-[1.6rem] px-5 py-4"
                            >
                                <div className="font-serif text-4xl leading-none text-caramel">{value}</div>
                                <div className="mt-2 text-[11px] uppercase tracking-[0.22em] text-chocolate/48">
                                    {label}
                                </div>
                            </div>
                        ))}
                    </div>
                </div>

                <div className="grid gap-5">
                    <div className="glass-card rounded-[2.25rem] p-6 md:p-8">
                        <div className="flex items-start justify-between gap-4">
                            <div>
                                <div className="text-[11px] uppercase tracking-[0.28em] text-chocolate/42">
                                    Featured drop
                                </div>
                                <h2 className="mt-3 font-serif text-5xl leading-none md:text-6xl">
                                    The Dark Box
                                </h2>
                            </div>
                            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-caramel/12 text-caramel">
                                <Sparkles size={18} />
                            </div>
                        </div>

                        <p className="mt-5 max-w-lg text-sm leading-7 text-chocolate/64">
                            A six-cookie tasting set with our deepest chocolate profiles, wrapped
                            for gifting and built for first-time customers.
                        </p>

                        <div className="mt-8 flex items-end justify-between gap-5">
                            <div>
                                <div className="text-[11px] uppercase tracking-[0.22em] text-chocolate/42">
                                    Box price
                                </div>
                                <div className="mt-2 font-serif text-5xl leading-none">$24</div>
                            </div>
                            <MagneticButton
                                onClick={() => addToCart({
                                    id: 100,
                                    name: 'The Dark Box',
                                    category: 'Gift Box',
                                    price: 24,
                                    image: COOKIES[0].image,
                                })}
                                className="primary-button"
                            >
                                Add box
                                <ArrowRight size={18} />
                            </MagneticButton>
                        </div>
                    </div>

                    <div className="dark-panel rounded-[2rem] p-6">
                        <div className="text-[11px] uppercase tracking-[0.28em] text-caramel/75">
                            Shop note
                        </div>
                        <p className="mt-4 font-serif text-3xl leading-tight text-cream">
                            Less motion chaos, more product confidence.
                        </p>
                        <p className="mt-4 text-sm leading-7 text-cream/58">
                            Every card now reads faster, the hierarchy is clearer, and customers
                            can get to checkout without hunting around the interface.
                        </p>
                    </div>
                </div>
            </section>

            <section className="mx-auto mt-14 max-w-7xl">
                <div className="flex flex-col gap-5 md:flex-row md:items-center md:justify-between">
                    <div>
                        <div className="text-[11px] uppercase tracking-[0.28em] text-chocolate/42">
                            Browse flavors
                        </div>
                        <h2 className="mt-3 font-serif text-5xl leading-none md:text-6xl">
                            Shop the current menu.
                        </h2>
                    </div>
                    <div className="flex flex-wrap gap-3">
                        {filters.map((filter) => {
                            const isActive = filter === activeFilter;
                            return (
                                <button
                                    key={filter}
                                    onClick={() => setActiveFilter(filter)}
                                    className={`rounded-full px-5 py-3 text-[11px] font-semibold uppercase tracking-[0.22em] transition-all ${
                                        isActive
                                            ? 'bg-chocolate text-cream shadow-[0_14px_28px_rgba(45,31,26,0.16)]'
                                            : 'glass-card text-chocolate/62 hover:text-chocolate'
                                    }`}
                                >
                                    {filter}
                                </button>
                            );
                        })}
                    </div>
                </div>

                <div className="mt-10 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {visibleCookies.map((cookie, index) => (
                        <motion.article
                            key={cookie.id}
                            initial={{ opacity: 0, y: 24 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: index * 0.06 }}
                            className="glass-card group overflow-hidden rounded-[2.2rem] p-6"
                        >
                            <div className="flex items-start justify-between gap-4">
                                <span className="rounded-full bg-caramel/12 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-caramel">
                                    {cookie.badge}
                                </span>
                                <div className="flex items-center gap-1 rounded-full bg-white/65 px-3 py-2 text-sm text-chocolate/70">
                                    <Star size={14} className="fill-caramel text-caramel" />
                                    {cookie.rating}
                                </div>
                            </div>

                            <div className="relative my-8 flex aspect-[1.05] items-center justify-center overflow-hidden rounded-[1.8rem] bg-[#fff4e7]">
                                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(237,132,104,0.12),transparent_56%)]" />
                                <img
                                    src={cookie.image}
                                    alt={cookie.name}
                                    className="relative h-full w-full object-cover transition-transform duration-500 group-hover:scale-110"
                                />
                            </div>

                            <div className="flex items-start justify-between gap-4">
                                <div>
                                    <div className="text-[11px] uppercase tracking-[0.24em] text-chocolate/42">
                                        {cookie.category}
                                    </div>
                                    <h3 className="mt-2 font-serif text-4xl leading-none">
                                        {cookie.name}
                                    </h3>
                                </div>
                                <div className="font-serif text-4xl leading-none text-caramel">
                                    ${cookie.price.toFixed(2)}
                                </div>
                            </div>

                            <p className="mt-5 text-sm leading-7 text-chocolate/64">
                                {cookie.description}
                            </p>

                            <div className="mt-8 flex gap-3">
                                <button
                                    onClick={() => addToCart(cookie)}
                                    className="primary-button flex-1"
                                >
                                    <ShoppingBag size={18} />
                                    Add to bag
                                </button>
                                <button
                                    onClick={() => setSelectedCookie(cookie)}
                                    className="secondary-button px-5"
                                >
                                    Details
                                </button>
                            </div>
                        </motion.article>
                    ))}
                </div>
            </section>

            <section className="mx-auto mt-16 grid max-w-7xl gap-6 pb-10 lg:grid-cols-[1.15fr_0.85fr]">
                <div className="dark-panel rounded-[2.5rem] p-8 md:p-10">
                    <div className="text-[11px] uppercase tracking-[0.28em] text-caramel/75">
                        Tasting philosophy
                    </div>
                    <h2 className="mt-4 font-serif text-5xl leading-none md:text-6xl">
                        Bold textures, softer pacing.
                    </h2>
                    <p className="mt-5 max-w-2xl text-sm leading-7 text-cream/58">
                        This shop page now behaves more like a boutique product catalog than an
                        experiment. The products lead, the actions are obvious, and the styling
                        still feels expressive without getting in the way.
                    </p>
                </div>

                <div className="glass-card rounded-[2.5rem] p-8 md:p-10">
                    <div className="text-[11px] uppercase tracking-[0.28em] text-chocolate/42">
                        Need something custom?
                    </div>
                    <p className="mt-4 font-serif text-4xl leading-tight">
                        Build a gift set or a branded batch for your next event.
                    </p>
                    <p className="mt-5 text-sm leading-7 text-chocolate/64">
                        We can package small-batch cookies for launches, celebrations, and
                        client gifting with a more tailored presentation.
                    </p>
                </div>
            </section>

            <AnimatePresence>
                {selectedCookie && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[120] flex items-center justify-center bg-[#2d1f1a99] p-6 backdrop-blur-sm"
                        onClick={() => setSelectedCookie(null)}
                    >
                        <motion.div
                            initial={{ opacity: 0, y: 28, scale: 0.96 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 18, scale: 0.96 }}
                            onClick={(event) => event.stopPropagation()}
                            className="glass-card w-full max-w-4xl rounded-[2.5rem] p-6 md:p-10"
                        >
                            <div className="grid gap-8 md:grid-cols-[0.88fr_1.12fr] md:items-center">
                                <div className="flex items-center justify-center overflow-hidden rounded-[2rem] bg-[#fff4e7] p-0">
                                    <img
                                        src={selectedCookie.image}
                                        alt={selectedCookie.name}
                                        className="h-full min-h-[20rem] w-full object-cover"
                                    />
                                </div>

                                <div>
                                    <div className="flex flex-wrap items-center gap-3">
                                        <span className="rounded-full bg-caramel/12 px-3 py-2 text-[10px] font-semibold uppercase tracking-[0.22em] text-caramel">
                                            {selectedCookie.category}
                                        </span>
                                        <div className="flex items-center gap-1 rounded-full bg-white/65 px-3 py-2 text-sm text-chocolate/70">
                                            <Star size={14} className="fill-caramel text-caramel" />
                                            {selectedCookie.rating}
                                        </div>
                                    </div>

                                    <h3 className="mt-5 font-serif text-5xl leading-none md:text-6xl">
                                        {selectedCookie.name}
                                    </h3>
                                    <p className="mt-5 text-base leading-8 text-chocolate/66">
                                        {selectedCookie.description}
                                    </p>

                                    <div className="mt-8 flex items-end gap-6">
                                        <div className="font-serif text-5xl leading-none text-caramel">
                                            ${selectedCookie.price.toFixed(2)}
                                        </div>
                                        <div className="text-[11px] uppercase tracking-[0.24em] text-chocolate/44">
                                            Handmade to order
                                        </div>
                                    </div>

                                    <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                                        <button
                                            onClick={() => {
                                                addToCart(selectedCookie);
                                                setSelectedCookie(null);
                                            }}
                                            className="primary-button"
                                        >
                                            <ShoppingBag size={18} />
                                            Add to bag
                                        </button>
                                        <button
                                            onClick={() => setSelectedCookie(null)}
                                            className="secondary-button"
                                        >
                                            Close
                                        </button>
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            <Footer />
        </div>
    );
};

export default Shop;
