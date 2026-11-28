import React, { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { finishIntro, markIntroSeen } from '../lib/site';

const reducedMotion = typeof window !== 'undefined'
    && window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
const isPhone = () => window.matchMedia?.('(max-width: 767px)').matches;

// Site loader: the logo animation, shown once per browser session (about
// 4 seconds, 2 on phones). A tap skips it. If the video cannot start quickly
// (slow network, autoplay blocked) or the visitor prefers reduced motion, a
// short still-logo reveal runs instead, so the site is never held back.
//
// Normally the video is already playing before this component loads: a small
// script in index.html adds it as #intro-shell, so it starts with the page.
// This component then takes that element over. Without it (for example when
// it could not be added), the component shows its own video as before.
export default function Intro({ onFinish }) {
    const own = useRef(null);
    const ownVideo = useRef(null);
    const leaving = useRef(false);
    const [shell] = useState(() => (typeof document !== 'undefined' ? document.getElementById('intro-shell') : null));
    const [fallback, setFallback] = useState(reducedMotion && !shell);

    const root = () => shell || own.current;

    const leave = () => {
        if (leaving.current) return;
        leaving.current = true;
        finishIntro();
        gsap.to(root(), {
            yPercent: -100, duration: 0.7, ease: 'power4.inOut',
            onComplete: () => { shell?.remove(); onFinish(); },
        });
    };

    useEffect(() => { markIntroSeen(); }, []);

    // Video path (the page's own loader video, or this component's)
    useEffect(() => {
        if (fallback) return;
        const v = shell ? shell.querySelector('video') : ownVideo.current;
        if (!v) { setFallback(true); return; }
        if (isPhone()) { v.defaultPlaybackRate = 2; v.playbackRate = 2; }
        if (v.ended) { leave(); return; }

        let started = !v.paused && v.currentTime > 0;
        const onPlaying = () => { started = true; };
        const onEnded = () => leave();
        const onError = () => setFallback(true);
        v.addEventListener('playing', onPlaying);
        v.addEventListener('ended', onEnded);
        v.addEventListener('error', onError);
        shell?.addEventListener('click', leave);
        v.play?.()?.catch?.(() => setFallback(true));
        const slow = setTimeout(() => { if (!started) setFallback(true); }, 1800);
        const hardStop = setTimeout(leave, 7000); // never trap the visitor
        return () => {
            v.removeEventListener('playing', onPlaying);
            v.removeEventListener('ended', onEnded);
            v.removeEventListener('error', onError);
            shell?.removeEventListener('click', leave);
            clearTimeout(slow);
            clearTimeout(hardStop);
        };
    }, [fallback]);

    // Fallback path: still logo, about a second and a half
    useEffect(() => {
        if (!fallback) return;
        shell?.remove(); // the still logo below takes its place
        const ctx = gsap.context(() => {
            gsap.timeline({ onComplete: leave })
                .from('.intro-mark', { scale: 0.6, opacity: 0, rotate: -12, duration: 0.6, ease: 'back.out(1.6)' })
                .from('.intro-word', { y: 20, opacity: 0, duration: 0.45, ease: 'power3.out' }, '-=0.2')
                .to({}, { duration: 0.25 });
        }, own);
        return () => ctx.revert();
    }, [fallback]);

    // The page's loader is on screen: nothing more to draw here.
    if (shell && !fallback) return null;

    return (
        <div
            ref={own}
            onClick={leave}
            className="fixed inset-0 z-[200] bg-[#0a1013] flex flex-col items-center justify-center gap-6 overflow-hidden cursor-pointer"
        >
            {fallback ? (
                <>
                    <img src="/brand/mark.webp" width="308" height="284" alt="" className="intro-mark w-32 md:w-40 h-auto" />
                    <img src="/brand/wordmark-ivory.webp" width="513" height="93" alt="CREATIIX" className="intro-word w-56 md:w-72 h-auto" />
                </>
            ) : (
                <>
                    <video
                        ref={ownVideo}
                        src="/brand/intro.mp4"
                        muted
                        playsInline
                        autoPlay
                        preload="auto"
                        aria-label="CREATIIX logo animation"
                        className="intro-video absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 max-w-none portrait:w-[170vw] landscape:w-full landscape:h-full landscape:object-cover"
                    />
                    <p className="absolute bottom-8 inset-x-0 text-center font-mono text-[13px] uppercase tracking-widest text-[#FFF4E6]/60">Skip intro</p>
                </>
            )}
        </div>
    );
}
