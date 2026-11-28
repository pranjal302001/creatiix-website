import { usePageMeta } from '../lib/usePageMeta';
import React, { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ArrowRight, ArrowUpRight, Monitor, Smartphone } from 'lucide-react';
import PageHeader, { FilterChip } from '../components/PageHeader';
import { whatsappLink } from '../lib/site';
import IndustrySwitcher from '../components/demo/IndustrySwitcher';
import IndustryChat from '../components/demo/IndustryChat';
import IndustryAutomation from '../components/demo/IndustryAutomation';
import IndustryAgent from '../components/demo/IndustryAgent';

// One page template for the industry demos (clinic, D2C, coaching). Each demo passes
// its own `demo` object from src/data/*Demo.js and its own clickable app prototype.

const SectionHead = ({ label, title, highlight, children }) => (
    <div className="mb-10">
        <p className="font-mono text-[13px] uppercase tracking-[0.16em] text-accent mb-4">{label}</p>
        <h2 className="font-display font-bold text-4xl md:text-5xl tracking-tight leading-[1.04] text-ink mb-4">
            {title} <span className="font-drama italic font-normal text-grad">{highlight}</span>
        </h2>
        <p className="text-ink/60 text-lg font-light max-w-2xl leading-relaxed">{children}</p>
    </div>
);

const Points = ({ items, cols = 3 }) => (
    <div className={`grid grid-cols-1 ${cols === 2 ? 'sm:grid-cols-2' : 'md:grid-cols-3'} gap-5`}>
        {items.map(([t, d]) => (
            <div key={t} className="glass p-6">
                <h3 className="font-display font-bold text-xl tracking-tight mb-2">{t}</h3>
                <p className="text-ink/60 font-light leading-relaxed">{d}</p>
            </div>
        ))}
    </div>
);

export default function IndustryDemoPage({ demo, App }) {
    const { key, meta, header, problems, items, chat, automation, agent, site, app, useCases, cta, sections } = demo;
    usePageMeta(meta.title, meta.description);
    const pageRef = useRef(null);
    const [phone, setPhone] = useState(false);

    useEffect(() => {
        const ctx = gsap.context(() => {
            gsap.fromTo('.fade-up', { opacity: 0, y: 30 }, { opacity: 1, y: 0, duration: 0.8, stagger: 0.1, ease: 'power3.out' });
        }, pageRef);
        return () => ctx.revert();
    }, []);

    return (
        <div ref={pageRef} className="relative min-h-screen bg-background text-ink pt-36 pb-24 px-6 md:px-16 overflow-hidden">
            <PageHeader label={header.label} title={header.title} highlight={header.highlight} intro={header.intro}>
                <span className="glass px-4 py-2 font-mono text-xs uppercase tracking-wider text-ink/70">{header.badge}</span>
            </PageHeader>

            <IndustrySwitcher active={key} />

            <i className="glow glow-orange w-[34rem] h-[34rem] -right-60 top-[30%]" />
            <i className="glow glow-flame w-[40rem] h-[30rem] -left-72 top-[62%]" />

            {/* The problems */}
            <section className="relative max-w-7xl mx-auto mb-24">
                <p className="font-mono text-[13px] uppercase tracking-[0.16em] text-accent mb-5">The problems we set out to solve</p>
                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
                    {problems.map((p, i) => (
                        <div key={p.title} className="glass p-6">
                            <span className="font-mono text-accent text-[13px] font-bold">0{i + 1}</span>
                            <h3 className="font-display font-bold text-xl tracking-tight mt-3 mb-2">{p.title}</h3>
                            <p className="text-ink/60 font-light leading-relaxed">{p.text}</p>
                        </div>
                    ))}
                </div>
            </section>

            {/* The five services */}
            <section className="relative max-w-7xl mx-auto mb-28">
                <p className="font-mono text-[13px] uppercase tracking-[0.16em] text-accent mb-5">{sections.listTitle}</p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                    {items.map((d) => (
                        <Link key={d.slug} to={`${meta.path}#${d.slug}`} className="glass p-5 flex items-start gap-4 hover:-translate-y-1 transition-transform duration-300">
                            <span className="font-mono text-accent text-[13px] font-bold w-7 shrink-0 pt-1">{d.id}</span>
                            <span className="flex-1">
                                <span className="block font-display font-bold text-lg tracking-tight">{d.title}</span>
                                <span className="block text-ink/60 font-light leading-snug mt-1">{d.built}</span>
                            </span>
                            <span className="shrink-0 font-mono text-xs uppercase tracking-wider font-bold rounded-2xl px-2.5 py-1 bg-brand text-onaccent">Live demo</span>
                        </Link>
                    ))}
                </div>
            </section>

            {/* Chatbot */}
            <section id="ai-chatbots" className="relative max-w-7xl mx-auto mb-28 scroll-mt-28">
                <SectionHead label="01 · AI Chatbot" {...sections.chat} />
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-5">
                    <div className="lg:col-span-7"><IndustryChat config={chat} icon={chat.icon} color={chat.color} /></div>
                    <div className="lg:col-span-5 flex flex-col gap-5">
                        {chat.points.map(([t, d]) => (
                            <div key={t} className="glass p-6 flex-1">
                                <h3 className="font-display font-bold text-xl tracking-tight mb-2">{t}</h3>
                                <p className="text-ink/60 font-light leading-relaxed">{d}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Automation */}
            <section id="ai-automation" className="relative max-w-7xl mx-auto mb-28 scroll-mt-28">
                <SectionHead label="02 · AI Automation" {...sections.automation} />
                <IndustryAutomation config={automation} />
            </section>

            {/* Agent */}
            <section id="ai-agents" className="relative max-w-7xl mx-auto mb-28 scroll-mt-28">
                <SectionHead label="03 · AI Agent" {...sections.agent} />
                <IndustryAgent config={agent} />
            </section>

            {/* Website */}
            <section id="websites-web-apps" className="relative max-w-7xl mx-auto mb-28 scroll-mt-28">
                <SectionHead label="04 · Website" {...sections.site} />
                <div className="flex flex-wrap items-center gap-2 mb-5">
                    <FilterChip active={!phone} onClick={() => setPhone(false)}><span className="inline-flex items-center gap-2"><Monitor className="w-4 h-4" /> Desktop</span></FilterChip>
                    <FilterChip active={phone} onClick={() => setPhone(true)}><span className="inline-flex items-center gap-2"><Smartphone className="w-4 h-4" /> Phone</span></FilterChip>
                    <a href={site.url} target="_blank" rel="noopener noreferrer" className="ml-auto inline-flex items-center gap-2 font-mono text-[13px] uppercase tracking-widest text-ink hover:text-accent transition-colors">
                        Open full site <ArrowUpRight className="w-4 h-4" />
                    </a>
                </div>
                <div className="glass p-3 mx-auto mb-6" style={{ maxWidth: phone ? 420 : '100%' }}>
                    <div className="flex items-center gap-1.5 px-2 pb-3">
                        <span className="w-2.5 h-2.5 rounded-full bg-accent" />
                        <span className="w-2.5 h-2.5 rounded-full bg-peach" />
                        <span className="w-2.5 h-2.5 rounded-full bg-ink/20" />
                        <span className="ml-3 flex-1 truncate font-mono text-xs text-ink/50 bg-ink/10 rounded-2xl px-3 py-1">{site.label}</span>
                    </div>
                    <iframe src={site.url} title={site.label} loading="lazy" className="demo-iframe w-full h-[640px] rounded-2xl bg-white" />
                </div>
                <Points items={site.points} />
            </section>

            {/* Mobile app */}
            <section id="mobile-apps" className="relative max-w-7xl mx-auto mb-28 scroll-mt-28">
                <SectionHead label="05 · Mobile App" {...sections.app} />
                <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
                    <div className="lg:col-span-5"><App /></div>
                    <div className="lg:col-span-7 flex flex-col gap-5">
                        <div className="glass p-6 md:p-8">
                            <p className="font-mono text-[13px] uppercase tracking-[0.16em] text-accent mb-4">Try this</p>
                            <ol className="flex flex-col gap-3">
                                {app.tryThis.map((t, i) => (
                                    <li key={t} className="flex items-start gap-4 text-lg font-light text-ink">
                                        <span className="font-mono text-accent text-[13px] font-bold pt-1.5">0{i + 1}</span>{t}
                                    </li>
                                ))}
                            </ol>
                        </div>
                        <Points cols={2} items={app.points} />
                    </div>
                </div>
            </section>

            {/* Works for similar businesses */}
            <section className="relative max-w-7xl mx-auto mb-24">
                <SectionHead {...sections.useCases} />
                <div className="flex flex-wrap gap-3">
                    {useCases.map((u) => <span key={u} className="glass px-5 py-3 font-display font-bold text-lg tracking-tight">{u}</span>)}
                </div>
            </section>

            {/* CTA */}
            <div className="relative max-w-7xl mx-auto glass p-8 md:p-12 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
                <h2 className="font-display font-bold text-3xl md:text-4xl tracking-tight">
                    Want this for <span className="font-drama italic font-normal text-grad">{cta.highlight}</span>
                </h2>
                <a href={whatsappLink(cta.whatsapp)} target="_blank" rel="noopener noreferrer" className="shrink-0 inline-flex items-center gap-3 px-8 py-4 rounded-2xl bg-brand text-onaccent font-bold uppercase tracking-widest text-sm hover:brightness-110 transition">
                    Talk on WhatsApp <ArrowRight className="w-4 h-4" />
                </a>
            </div>
        </div>
    );
}
