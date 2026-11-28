import React, { useEffect, useState } from 'react';
import { Check, Loader2, Play, RotateCcw } from 'lucide-react';

// AI agent simulation for the industry demos: reads an inbox, sorts it, and drafts
// the first reply for approval. Messages, sorting and draft come from `config`.
export default function IndustryAgent({ config }) {
    const [step, setStep] = useState(-1); // -1 idle, 0..n working, n done
    const [approved, setApproved] = useState(false);
    const ranked = [...config.leads].sort((a, b) => config.order[a.tier] - config.order[b.tier]);
    const done = step >= config.steps.length;
    const first = config.order[ranked[0].tier];

    useEffect(() => {
        if (step < 0 || done) return;
        const id = setTimeout(() => setStep((s) => s + 1), 1000);
        return () => clearTimeout(id);
    }, [step, done]);

    const run = () => { setApproved(false); setStep(0); };
    const badge = (tier) => config.order[tier] === first
        ? 'bg-brand text-onaccent font-bold'
        : config.order[tier] === first + 1 ? 'border border-accent/50 text-accent' : 'border border-ink/15 text-ink/50';

    return (
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
            <div className="glass p-6">
                <div className="flex items-center justify-between mb-5">
                    <p className="font-mono text-[13px] uppercase tracking-[0.16em] text-accent">{config.inboxTitle}</p>
                    <span className="font-mono text-xs text-ink/40">{config.leads.length} unread</span>
                </div>
                <ul className="flex flex-col gap-2.5">
                    {config.leads.map((l) => (
                        <li key={l.name} className="rounded-2xl bg-ink/5 border border-ink/10 px-4 py-3">
                            <span className="flex items-baseline justify-between gap-3">
                                <span className="font-display font-bold text-ink">{l.name}</span>
                                <span className="font-mono text-xs text-ink/40 shrink-0">{l.via}</span>
                            </span>
                            <span className="block text-ink/60 text-sm font-light leading-snug mt-1">{l.msg}</span>
                        </li>
                    ))}
                </ul>
            </div>

            <div className="glass p-6 flex flex-col">
                <div className="flex items-center justify-between mb-5">
                    <p className="font-mono text-[13px] uppercase tracking-[0.16em] text-accent">{config.agentTitle}</p>
                    {done && <button onClick={run} className="inline-flex items-center gap-2 font-mono text-xs uppercase tracking-wider text-ink/60 hover:text-accent transition-colors"><RotateCcw className="w-3.5 h-3.5" /> Run again</button>}
                </div>

                {step < 0 && (
                    <div className="flex-1 flex flex-col items-start justify-center gap-5">
                        <p className="font-display font-bold text-2xl tracking-tight leading-tight">Goal: {config.goal}</p>
                        <p className="text-ink/60 font-light">{config.intro}</p>
                        <button onClick={run} className="inline-flex items-center gap-3 px-7 py-4 rounded-2xl bg-brand text-onaccent font-bold uppercase tracking-widest text-sm hover:brightness-110 transition"><Play className="w-4 h-4" fill="currentColor" /> Run the agent</button>
                    </div>
                )}

                {step >= 0 && (
                    <ul className="flex flex-col gap-2 mb-5">
                        {config.steps.map((s, i) => (
                            <li key={s} className={`flex items-center gap-3 text-sm transition-opacity ${i > step ? 'opacity-30' : ''}`}>
                                <span className={`w-5 h-5 shrink-0 rounded-full flex items-center justify-center ${i < step ? 'bg-brand text-onaccent' : 'border border-ink/25 text-accent'}`}>
                                    {i < step ? <Check className="w-3 h-3" strokeWidth={3} /> : i === step ? <Loader2 className="w-3 h-3 animate-spin" /> : null}
                                </span>
                                <span className="text-ink">{s}</span>
                            </li>
                        ))}
                    </ul>
                )}

                {done && (
                    <>
                        <p className="font-mono text-xs uppercase tracking-wider text-ink/50 mb-3">{config.listTitle}</p>
                        <ol className="flex flex-col gap-2 mb-5">
                            {ranked.map((l, i) => (
                                <li key={l.name} className="flex items-start gap-3 rounded-2xl bg-ink/5 border border-ink/10 px-3.5 py-2.5">
                                    <span className="font-mono text-accent text-[13px] font-bold pt-0.5 w-5 shrink-0">{i + 1}</span>
                                    <span className="flex-1 min-w-0">
                                        <span className="flex items-center gap-2">
                                            <span className="font-display font-bold text-ink">{l.name}</span>
                                            <span className={`font-mono text-xs uppercase tracking-wider rounded-2xl px-2 py-0.5 ${badge(l.tier)}`}>{l.tier}</span>
                                        </span>
                                        <span className="block text-ink text-sm mt-0.5">{l.action}</span>
                                        <span className="block text-ink/45 text-xs mt-0.5">Why: {l.why}</span>
                                    </span>
                                </li>
                            ))}
                        </ol>

                        <div className="rounded-2xl border border-accent/40 bg-accent/10 p-4">
                            <p className="font-mono text-xs uppercase tracking-wider text-accent mb-2">Draft reply to {config.draftTo} · waiting for your approval</p>
                            <p className="text-ink text-sm leading-relaxed mb-3">{config.draft}</p>
                            {approved
                                ? <p className="inline-flex items-center gap-2 text-sm text-ink"><Check className="w-4 h-4 text-accent" /> Approved. In a real setup this goes out on WhatsApp now.</p>
                                : <button onClick={() => setApproved(true)} className="px-5 py-2.5 rounded-2xl bg-brand text-onaccent font-bold uppercase tracking-widest text-xs hover:brightness-110 transition">Approve and send</button>}
                        </div>
                    </>
                )}

                <p className="text-ink/40 text-sm mt-auto pt-5">{config.footer}</p>
            </div>
        </div>
    );
}
