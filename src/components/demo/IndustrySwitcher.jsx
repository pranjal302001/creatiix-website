import React from 'react';
import { Link } from 'react-router-dom';
import { Building2, Stethoscope, ShoppingBag, GraduationCap } from 'lucide-react';

// The four demo businesses. Each opens its own page; `ready: false` shows the
// button as "Soon" until that demo is built.
export const INDUSTRIES = [
    { key: 'property', label: 'Real Estate', icon: Building2, to: '/demo', ready: true },
    { key: 'clinic', label: 'Clinic', icon: Stethoscope, to: '/demo/clinic', ready: true },
    { key: 'd2c', label: 'D2C Brand', icon: ShoppingBag, to: '/demo/d2c', ready: true },
    { key: 'coaching', label: 'Coaching', icon: GraduationCap, to: '/demo/coaching', ready: true },
];

// Row of buttons at the top of every demo page: pick the kind of business to see.
export default function IndustrySwitcher({ active }) {
    return (
        <nav aria-label="Choose a demo business" className="relative max-w-7xl mx-auto mb-16">
            <p className="font-mono text-[13px] uppercase tracking-[0.16em] text-ink/50 mb-4">Pick a business to see the demo</p>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                {INDUSTRIES.map(({ key, label, icon: Icon, to, ready }) => {
                    const on = key === active;
                    const body = (
                        <>
                            <span className={`w-10 h-10 shrink-0 rounded-2xl flex items-center justify-center ${on ? 'bg-onaccent/15' : 'bg-ink/10'}`}>
                                <Icon className="w-5 h-5" />
                            </span>
                            <span className="font-display font-bold text-base md:text-lg tracking-tight leading-tight">{label}</span>
                            {!ready && <span className="absolute top-2 right-2 font-mono text-[10px] uppercase tracking-wider border border-ink/20 rounded-2xl px-1.5 py-0.5 text-ink/60">Soon</span>}
                        </>
                    );
                    const cls = 'relative flex items-center gap-3 p-3 md:p-4 rounded-2xl transition-all duration-300';
                    if (!ready) return <div key={key} className={`${cls} glass opacity-50`} aria-disabled="true">{body}</div>;
                    return (
                        <Link
                            key={key}
                            to={to}
                            aria-current={on ? 'page' : undefined}
                            className={`${cls} ${on ? 'bg-brand text-onaccent' : 'glass text-ink hover:-translate-y-1 hover:text-accent'}`}
                        >
                            {body}
                        </Link>
                    );
                })}
            </div>
        </nav>
    );
}
