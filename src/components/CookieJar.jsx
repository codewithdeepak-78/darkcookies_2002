import React from 'react';
import { motion } from 'framer-motion';

const COOKIE_IMAGE_URL = 'https://www.pngall.com/wp-content/uploads/2016/07/Cookie-Download-PNG.png';

const floatingCookies = [
    { id: 1, size: 220, top: '8%', left: '10%', rotate: -12, delay: 0 },
    { id: 2, size: 180, top: '18%', right: '12%', rotate: 10, delay: 0.15 },
    { id: 3, size: 210, bottom: '12%', left: '16%', rotate: 8, delay: 0.3 },
    { id: 4, size: 170, bottom: '18%', right: '18%', rotate: -10, delay: 0.45 },
];

const CookieJar = () => {
    return (
        <section className="relative flex min-h-[680px] items-center justify-center overflow-hidden py-10 md:min-h-[760px]">
            <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_50%_38%,rgba(237,132,104,0.20),transparent_24%),radial-gradient(circle_at_30%_82%,rgba(154,200,183,0.12),transparent_18%)]" />

            <div className="relative h-[540px] w-full max-w-[760px]">
                <div className="absolute left-1/2 top-1/2 h-[430px] w-[320px] -translate-x-1/2 -translate-y-1/2 rounded-[46%_46%_20%_20%/34%_34%_14%_14%] border border-white/18 bg-white/8 shadow-[inset_0_1px_0_rgba(255,255,255,0.35),0_30px_60px_rgba(0,0,0,0.24)] backdrop-blur-md" />
                <div className="absolute left-1/2 top-[14%] h-16 w-40 -translate-x-1/2 rounded-full border border-white/20 bg-white/10 backdrop-blur-md" />
                <div className="absolute left-1/2 top-[18%] h-4 w-52 -translate-x-1/2 rounded-full bg-white/10 blur-sm" />
                <div className="absolute left-1/2 top-[58%] h-32 w-60 -translate-x-1/2 rounded-full bg-caramel/10 blur-3xl" />

                {floatingCookies.map((cookie) => (
                    <motion.img
                        key={cookie.id}
                        src={COOKIE_IMAGE_URL}
                        alt="Cookie"
                        initial={{ opacity: 0, y: 24, rotate: cookie.rotate }}
                        whileInView={{ opacity: 1, y: 0, rotate: cookie.rotate }}
                        animate={{ y: [0, -12, 0], rotate: [cookie.rotate, cookie.rotate + 2, cookie.rotate] }}
                        transition={{
                            opacity: { duration: 0.45, delay: cookie.delay },
                            y: { duration: 5 + cookie.id, repeat: Infinity, ease: 'easeInOut' },
                            rotate: { duration: 6 + cookie.id, repeat: Infinity, ease: 'easeInOut' },
                        }}
                        className="absolute object-contain drop-shadow-[0_28px_40px_rgba(0,0,0,0.28)]"
                        style={{
                            width: `${cookie.size}px`,
                            height: `${cookie.size}px`,
                            top: cookie.top,
                            right: cookie.right,
                            bottom: cookie.bottom,
                            left: cookie.left,
                        }}
                    />
                ))}

                <div className="absolute bottom-5 left-1/2 w-full max-w-md -translate-x-1/2 px-4">
                    <div className="rounded-[1.8rem] border border-white/10 bg-black/18 px-5 py-4 text-center text-cream/80 backdrop-blur-md">
                        <p className="text-[11px] uppercase tracking-[0.28em] text-caramel/80">
                            Studio display
                        </p>
                        <p className="mt-3 text-sm leading-7 text-cream/62">
                            A lighter, no-physics showcase that keeps the atmosphere without the
                            extra animation engine.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CookieJar;
