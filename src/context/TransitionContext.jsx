import React, { createContext, useContext, useRef, useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { useGSAP } from '@gsap/react';

const TransitionContext = createContext();

export const usePageTransition = () => useContext(TransitionContext);

export const TransitionProvider = ({ children }) => {
    const navigate = useNavigate();
    const location = useLocation();
    const overlayRef = useRef(null);
    const veilRef = useRef(null);
    const topPanelRef = useRef(null);
    const bottomPanelRef = useRef(null);
    const brandRef = useRef(null);
    const sublineRef = useRef(null);
    const accentRef = useRef(null);
    const [isAnimating, setIsAnimating] = useState(false);

    const resetOverlay = () => {
        gsap.set(overlayRef.current, { display: 'none', autoAlpha: 0 });
        gsap.set(veilRef.current, { autoAlpha: 0 });
        gsap.set(topPanelRef.current, { yPercent: -115 });
        gsap.set(bottomPanelRef.current, { yPercent: 115 });
        gsap.set(brandRef.current, { autoAlpha: 0, y: 24, scale: 0.96 });
        gsap.set(sublineRef.current, { autoAlpha: 0, y: 14 });
        gsap.set(accentRef.current, { scaleX: 0, transformOrigin: 'left center', autoAlpha: 0.75 });
    };

    const switchPage = (to) => {
        if (location.pathname === to || isAnimating) return;

        setIsAnimating(true);
        gsap.set(overlayRef.current, { display: 'block', autoAlpha: 1 });

        const tl = gsap.timeline({
            onComplete: () => {
                navigate(to);
            }
        });

        tl.to(veilRef.current, {
            autoAlpha: 1,
            duration: 0.18,
            ease: 'power2.out',
        }).to(
            [topPanelRef.current, bottomPanelRef.current],
            {
                yPercent: 0,
                duration: 0.72,
                ease: 'power4.inOut',
                stagger: 0.02,
            },
            0,
        ).to(
            brandRef.current,
            {
                autoAlpha: 1,
                y: 0,
                scale: 1,
                duration: 0.42,
                ease: 'power3.out',
            },
            0.24,
        ).to(
            sublineRef.current,
            {
                autoAlpha: 1,
                y: 0,
                duration: 0.34,
                ease: 'power2.out',
            },
            0.32,
        ).to(
            accentRef.current,
            {
                scaleX: 1,
                duration: 0.48,
                ease: 'power3.out',
            },
            0.36,
        );
    };

    useGSAP(() => {
        resetOverlay();
    }, []);

    useGSAP(() => {
        if (!isAnimating) return;

        const tl = gsap.timeline({
            onComplete: () => {
                setIsAnimating(false);
                resetOverlay();
            }
        });

        tl.to(brandRef.current, {
            autoAlpha: 0,
            y: -18,
            duration: 0.2,
            ease: 'power2.in',
        }).to(
            sublineRef.current,
            {
                autoAlpha: 0,
                y: -8,
                duration: 0.16,
                ease: 'power2.in',
            },
            0,
        ).to(
            accentRef.current,
            {
                autoAlpha: 0,
                scaleX: 0,
                transformOrigin: 'right center',
                duration: 0.2,
                ease: 'power2.inOut',
            },
            0,
        ).to(
            topPanelRef.current,
            {
                yPercent: -115,
                duration: 0.74,
                ease: 'power4.inOut',
            },
            0.08,
        ).to(
            bottomPanelRef.current,
            {
                yPercent: 115,
                duration: 0.74,
                ease: 'power4.inOut',
            },
            0.08,
        ).to(
            veilRef.current,
            {
                autoAlpha: 0,
                duration: 0.2,
                ease: 'power2.out',
            },
            0.52,
        );
    }, [location.pathname]);

    return (
        <TransitionContext.Provider value={{ switchPage, isAnimating }}>
            {children}

            <div
                ref={overlayRef}
                className="fixed inset-0 z-[140] hidden pointer-events-none"
            >
                <div
                    ref={veilRef}
                    className="absolute inset-0 bg-[#2d1f1a]/22 backdrop-blur-sm"
                />

                <div
                    ref={topPanelRef}
                    className="absolute left-0 top-0 h-[52vh] w-full overflow-hidden rounded-b-[3.5rem] bg-[linear-gradient(180deg,#201612_0%,#2d1f1a_70%,#5f3d32_100%)] shadow-[0_22px_60px_rgba(32,22,18,0.26)]"
                >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_18%_24%,rgba(255,255,255,0.08),transparent_18%),radial-gradient(circle_at_82%_18%,rgba(237,132,104,0.20),transparent_24%)]" />
                </div>

                <div
                    ref={bottomPanelRef}
                    className="absolute bottom-0 left-0 h-[52vh] w-full overflow-hidden rounded-t-[3.5rem] bg-[linear-gradient(180deg,#3b2721_0%,#2d1f1a_48%,#18100d_100%)] shadow-[0_-22px_60px_rgba(32,22,18,0.26)]"
                >
                    <div className="absolute inset-0 bg-[radial-gradient(circle_at_24%_84%,rgba(154,200,183,0.14),transparent_18%),radial-gradient(circle_at_76%_78%,rgba(255,255,255,0.06),transparent_18%)]" />
                </div>

                <div className="absolute inset-0 flex items-center justify-center px-6">
                    <div className="text-center text-cream">
                        <div
                            ref={brandRef}
                            className="font-serif text-[3.2rem] leading-none tracking-tight md:text-[5.5rem]"
                        >
                            Dark Cookies
                        </div>
                        <div
                            ref={accentRef}
                            className="mx-auto mt-4 h-px w-32 bg-gradient-to-r from-transparent via-caramel to-transparent"
                        />
                        <div
                            ref={sublineRef}
                            className="mt-4 text-[11px] uppercase tracking-[0.38em] text-cream/60"
                        >
                            Slow baked pages
                        </div>
                    </div>
                </div>
            </div>
        </TransitionContext.Provider>
    );
};
