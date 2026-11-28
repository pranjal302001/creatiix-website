import React, { useEffect, useState } from 'react';
import { Check, RotateCcw } from 'lucide-react';

// Step-by-step automation simulation for the industry demos. Same look as the
// property demo's AutomationDemo, but the form, steps and sheet come from `config`.
// Runs in the browser only: nothing is saved and no message is sent.
export default function IndustryAutomation({ config }) {
    const initial = Object.fromEntries(config.fields.map((f) => [f.key, f.options[0]]));
    const [form, setForm] = useState({ name: '', ...initial });
    const [lead, setLead] = useState(null);
    const [done, setDone] = useState(0);

    const steps = lead ? config.buildSteps(lead) : [];

    useEffect(() => {
        if (!lead || done >= steps.length) return;
        const id = setTimeout(() => setDone((d) => d + 1), 1100);
        return () => clearTimeout(id);
    }, [lead, done, steps.length]);

    const start = (e) => {
        e.preventDefault();
        const time = new Date().toLocaleTimeString('en-IN', { hour: 'numeric', minute: '2-digit' });
        setLead({ ...form, name: form.name.trim() || config.defaultName, time });
        setDone(0);
    };
    const restart = () => { setLead(null); setDone(0); };

    const field = "w-full bg-ink/10 border border-ink/15 rounded-2xl px-4 py-2.5 text-ink focus:outline-none focus:border-accent";
    const label = "block font-mono text-xs uppercase tracking-wider text-ink/50 mb-2";
    const chats = steps.slice(0, done).filter((s) => s.chat).map((s) => s.chat);
    const full = config.fields.filter((f) => !f.half);
    const halves = config.fields.filter((f) => f.half);
    // A plain function (not a component) so the select keeps focus while the form updates
    const select = (f) => (
        <div key={f.key}>
            <label className={label} htmlFor={`ia-${f.key}`}>{f.label}</label>
            <select id={`ia-${f.key}`} className={field} value={form[f.key]} onChange={(e) => setForm({ ...form, [f.key]: e.target.value })}>
                {f.options.map((o) => <option key={o}>{o}</option>)}
            </select>
        </div>
    );

    return (
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
            <form onSubmit={start} className="glass p-6 lg:col-span-4 flex flex-col gap-4">
                <p className="font-mono text-[13px] uppercase tracking-[0.16em] text-accent">1 · Send a request</p>
                <div><label className={label} htmlFor="ia-name">Your name</label><input id="ia-name" className={field} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} placeholder={config.defaultName} maxLength={30} /></div>
                {full.map(select)}
                {halves.length > 0 && <div className="grid grid-cols-2 gap-3">{halves.map(select)}</div>}
                {lead
                    ? <button type="button" onClick={restart} className="mt-auto inline-flex items-center justify-center gap-2 py-3.5 rounded-2xl glass text-ink font-bold uppercase tracking-widest text-xs hover:text-accent transition-colors"><RotateCcw className="w-4 h-4" /> Try again</button>
                    : <button className="mt-auto py-3.5 rounded-2xl bg-brand text-onaccent font-bold uppercase tracking-widest text-xs hover:brightness-110 transition">Send request</button>}
                <p className="text-ink/40 text-sm">Simulation only. Nothing is saved or sent.</p>
            </form>

            <div className="glass p-6 lg:col-span-4">
                <p className="font-mono text-[13px] uppercase tracking-[0.16em] text-accent mb-5">2 · What happens by itself</p>
                {!lead && <p className="text-ink/50 font-light">Send the request to watch each step run.</p>}
                <ol className="flex flex-col">
                    {steps.map((s, i) => {
                        const Icon = s.icon;
                        const on = i < done;
                        return (
                            <li key={s.title} className={`flex gap-3 pb-5 transition-opacity duration-500 ${on ? 'opacity-100' : 'opacity-25'}`}>
                                <span className="flex flex-col items-center">
                                    <span className={`w-9 h-9 shrink-0 rounded-2xl flex items-center justify-center ${on ? 'bg-brand text-onaccent' : 'bg-ink/10 text-ink/50'}`}>
                                        {on ? <Icon className="w-4 h-4" /> : <span className="w-1.5 h-1.5 rounded-full bg-ink/40" />}
                                    </span>
                                    {i < steps.length - 1 && <span className={`w-px flex-1 mt-2 ${on ? 'bg-accent' : 'bg-ink/15'}`} />}
                                </span>
                                <span className="flex-1 pt-1">
                                    <span className="flex items-baseline justify-between gap-2">
                                        <span className="font-display font-bold text-ink leading-tight">{s.title}</span>
                                        <span className="font-mono text-xs text-ink/40 shrink-0">{s.after}</span>
                                    </span>
                                    <span className="block text-ink/60 text-sm font-light mt-0.5">{s.detail}</span>
                                </span>
                            </li>
                        );
                    })}
                </ol>
            </div>

            <div className="lg:col-span-4 flex flex-col gap-5">
                <div className="glass p-5 flex-1">
                    <p className="font-mono text-[13px] uppercase tracking-[0.16em] text-accent mb-4">3 · The customer's WhatsApp</p>
                    <div className="rounded-2xl bg-[#0b141a] p-3 min-h-[230px] flex flex-col gap-2 justify-end">
                        {chats.length === 0 && <p className="text-white/30 text-sm text-center my-auto">Messages will appear here</p>}
                        {chats.map((c) => (
                            <div key={c.text} className="max-w-[92%] self-start bg-[#202c33] text-white/90 text-sm leading-snug rounded-2xl rounded-tl-sm px-3 py-2">
                                {c.text}
                                <span className="flex items-center justify-end gap-1 text-[11px] text-white/40 mt-1">{c.time} <Check className="w-3 h-3" /></span>
                            </div>
                        ))}
                    </div>
                </div>
                <div className="glass p-5">
                    <p className="font-mono text-[13px] uppercase tracking-[0.16em] text-accent mb-3">{config.sheetTitle}</p>
                    <div className="grid grid-cols-4 gap-px text-sm rounded-2xl overflow-hidden bg-ink/10">
                        {config.sheetCols.map((h) => <span key={h} className="bg-background/60 px-2.5 py-2 font-mono text-xs uppercase tracking-wider text-ink/50">{h}</span>)}
                        {lead && done >= config.sheetAt
                            ? config.sheetRow(lead).map((v, i) => <span key={i} className={`bg-background/60 px-2.5 py-2 truncate ${i === 3 ? 'text-accent font-bold' : 'text-ink'}`} title={v}>{v}</span>)
                            : config.sheetCols.map((_, i) => <span key={i} className="bg-background/60 px-2.5 py-2 text-ink/25">—</span>)}
                    </div>
                </div>
            </div>
        </div>
    );
}
