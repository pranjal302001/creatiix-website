import React, { useEffect, useState } from 'react';
import { ArrowLeft, Bell, BookOpen, Check, ChevronRight, ClipboardList, Home, MessageCircleQuestion, Send } from 'lucide-react';

// Clickable prototype of the Northstep Academy student app (fictional demo institute).
// It runs in the browser only: doubts live in this component and nothing is sent.

const INDIGO = '#3A3F94', SOFT = '#ECEDFA', AMBER = '#F2A541', INK = '#1B1D3A', MUTED = '#62657F', LINE = '#E0E1EE', BG = '#F7F7FC';
const TODAY = [
    ['5:30 PM', 'Maths', 'Quadratic equations', 'Room 2'],
    ['6:45 PM', 'Science', 'Light: reflection', 'Room 3'],
];
const TESTS = [
    { subject: 'Maths', name: 'Unit test 4', date: '22 Nov', score: 34, out: 40, avg: 27, strong: ['Linear equations', 'Polynomials'], weak: ['Word problems on quadratics'] },
    { subject: 'Science', name: 'Unit test 3', date: '15 Nov', score: 29, out: 40, avg: 25, strong: ['Chemical reactions'], weak: ['Ray diagrams', 'Numericals on lenses'] },
    { subject: 'English', name: 'Grammar quiz', date: '8 Nov', score: 18, out: 20, avg: 15, strong: ['Tenses', 'Reported speech'], weak: ['Letter format'] },
];
const ALERTS = [
    { title: 'Attendance this month: 92%', text: 'Missed one Science class on 18 Nov. Notes are in the Doubts tab.', when: 'Today' },
    { title: 'Science test on Friday', text: 'Chapter: Light. Revise ray diagrams and the lens formula.', when: 'Yesterday' },
    { title: 'Holiday notice', text: 'The academy is closed on Monday for a festival. Classes resume Tuesday.', when: '24 Nov' },
    { title: 'Parent meeting', text: 'Saturday, 11 AM. Book a 10 minute slot with each teacher.', when: '20 Nov' },
];

export default function CoachingApp() {
    const [tab, setTab] = useState('home');
    const [test, setTest] = useState(null);
    const [subject, setSubject] = useState('Maths');
    const [draft, setDraft] = useState('');
    const [doubts, setDoubts] = useState([{ subject: 'Science', q: 'Why does a concave mirror make the image upside down?', a: 'Good question, Aryan. Draw two rays from the top of the object: both meet below the axis after reflection. I will show it on the board on Tuesday. - Science teacher', when: '21 Nov' }]);
    const [toast, setToast] = useState('');

    useEffect(() => {
        if (!toast) return;
        const id = setTimeout(() => setToast(''), 2200);
        return () => clearTimeout(id);
    }, [toast]);

    const send = () => {
        const q = draft.trim();
        if (!q) return;
        setDoubts([{ subject, q, a: null, when: 'Just now' }, ...doubts]);
        setDraft('');
        setToast('Doubt sent to the teacher');
    };
    const go = (t) => { setTest(null); setTab(t); };

    const tabs = [['home', Home, 'Home'], ['tests', ClipboardList, 'Tests'], ['doubts', MessageCircleQuestion, 'Doubts'], ['alerts', Bell, 'Alerts']];
    const Title = ({ children }) => <h3 className="text-xl font-bold mb-3" style={{ color: INK }}>{children}</h3>;
    const card = { border: `1px solid ${LINE}`, borderRadius: 16, background: '#fff' };
    const pct = (t) => Math.round((t.score / t.out) * 100);

    let screen;
    if (test) {
        screen = (
            <>
                <button onClick={() => setTest(null)} className="flex items-center gap-1.5 text-sm font-semibold py-2" style={{ color: INDIGO }}><ArrowLeft className="w-4 h-4" /> Back</button>
                <Title>{test.subject} · {test.name}</Title>
                <div className="p-4 mb-3 text-white" style={{ background: INDIGO, borderRadius: 18 }}>
                    <p className="text-xs opacity-80">Your score</p>
                    <p className="text-3xl font-bold mt-1">{test.score}<span className="text-base opacity-80"> / {test.out}</span></p>
                    <p className="text-sm opacity-90 mt-1">Class average: {test.avg} / {test.out}</p>
                </div>
                <div className="p-3 mb-2" style={card}>
                    <p className="text-xs font-semibold mb-1" style={{ color: MUTED }}>Strong topics</p>
                    {test.strong.map((s) => <p key={s} className="flex gap-2 text-sm py-1"><Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color: '#2E8B57' }} /> {s}</p>)}
                </div>
                <div className="p-3" style={card}>
                    <p className="text-xs font-semibold mb-1" style={{ color: MUTED }}>Practise more</p>
                    {test.weak.map((s) => <p key={s} className="flex gap-2 text-sm py-1"><BookOpen className="w-4 h-4 shrink-0 mt-0.5" style={{ color: AMBER }} /> {s}</p>)}
                </div>
                <p className="text-xs mt-3" style={{ color: MUTED }}>Parents get the same report on WhatsApp. Sample data for the demo.</p>
            </>
        );
    } else if (tab === 'home') {
        const last = TESTS[0];
        screen = (
            <>
                <p className="text-sm mt-2" style={{ color: MUTED }}>Hi Aryan · Class 10 CBSE</p>
                <Title>Today at Northstep</Title>
                {TODAY.map(([time, sub, topic, room]) => (
                    <div key={time} className="p-3 mb-2 flex gap-3 items-center" style={card}>
                        <span className="w-14 h-12 flex items-center justify-center text-xs font-bold shrink-0 text-center leading-tight" style={{ background: SOFT, color: INDIGO, borderRadius: 12 }}>{time}</span>
                        <span className="flex-1 min-w-0"><b className="block text-sm">{sub}</b><span className="text-xs" style={{ color: MUTED }}>{topic} · {room}</span></span>
                    </div>
                ))}
                <button onClick={() => setTest(last)} className="w-full text-left p-4 mt-2 mb-3 text-white" style={{ background: INDIGO, borderRadius: 18 }}>
                    <p className="text-xs opacity-80">Latest result</p>
                    <p className="text-lg font-bold mt-1">{last.subject}: {last.score} / {last.out}</p>
                    <p className="text-sm opacity-90">Above the class average of {last.avg}. Tap to see weak topics.</p>
                </button>
                <div className="grid grid-cols-2 gap-2">
                    <div className="p-3" style={card}><b className="block text-lg" style={{ color: INDIGO }}>92%</b><span className="text-xs" style={{ color: MUTED }}>Attendance this month</span></div>
                    <div className="p-3" style={card}><b className="block text-lg" style={{ color: INDIGO }}>Fri</b><span className="text-xs" style={{ color: MUTED }}>Next test: Science</span></div>
                </div>
            </>
        );
    } else if (tab === 'tests') {
        screen = (
            <>
                <div className="mt-2" /><Title>Test results</Title>
                {TESTS.map((t) => (
                    <button key={t.name + t.subject} onClick={() => setTest(t)} className="w-full text-left p-3 mb-2 flex items-center gap-3" style={card}>
                        <span className="w-12 h-12 flex items-center justify-center text-sm font-bold shrink-0" style={{ background: SOFT, color: INDIGO, borderRadius: 12 }}>{pct(t)}%</span>
                        <span className="flex-1"><b className="block text-sm">{t.subject} · {t.name}</b><span className="text-xs" style={{ color: MUTED }}>{t.score} / {t.out} · {t.date}</span></span>
                        <ChevronRight className="w-4 h-4" style={{ color: MUTED }} />
                    </button>
                ))}
            </>
        );
    } else if (tab === 'doubts') {
        screen = (
            <>
                <div className="mt-2" /><Title>Ask a doubt</Title>
                <div className="flex gap-1.5 mb-2">
                    {['Maths', 'Science', 'English'].map((s) => <button key={s} onClick={() => setSubject(s)} className="px-3 py-1.5 text-xs font-semibold" style={{ borderRadius: 999, background: subject === s ? INDIGO : '#fff', color: subject === s ? '#fff' : INK, border: `1px solid ${LINE}` }}>{s}</button>)}
                </div>
                <div className="p-2 mb-4 flex gap-2 items-end" style={card}>
                    <textarea value={draft} onChange={(e) => setDraft(e.target.value)} rows={2} placeholder="Type your question..." className="flex-1 resize-none text-sm p-1.5 outline-none bg-transparent" style={{ color: INK }} />
                    <button onClick={send} aria-label="Send doubt" className="w-9 h-9 flex items-center justify-center shrink-0 text-white" style={{ background: draft.trim() ? INDIGO : '#B9BBD6', borderRadius: 12 }}><Send className="w-4 h-4" /></button>
                </div>
                <p className="font-semibold text-sm mb-2">Your doubts</p>
                {doubts.map((d, i) => (
                    <div key={i} className="p-3 mb-2" style={card}>
                        <p className="flex justify-between text-[11px] mb-1" style={{ color: MUTED }}><span className="font-semibold" style={{ color: INDIGO }}>{d.subject}</span><span>{d.when}</span></p>
                        <p className="text-sm font-semibold leading-snug">{d.q}</p>
                        {d.a ? <p className="text-xs mt-2 p-2 leading-snug" style={{ background: SOFT, borderRadius: 10 }}>{d.a}</p> : <p className="text-xs mt-2" style={{ color: AMBER }}>Waiting for the teacher's reply</p>}
                    </div>
                ))}
            </>
        );
    } else {
        screen = (
            <>
                <div className="mt-2" /><Title>Alerts</Title>
                {ALERTS.map((a) => (
                    <div key={a.title} className="p-3 mb-2 flex gap-3" style={card}>
                        <span className="w-9 h-9 flex items-center justify-center shrink-0" style={{ background: SOFT, borderRadius: 999 }}><Bell className="w-4 h-4" style={{ color: INDIGO }} /></span>
                        <span className="flex-1"><b className="block text-sm">{a.title}</b><span className="block text-xs leading-snug" style={{ color: MUTED }}>{a.text}</span><span className="text-[11px]" style={{ color: MUTED }}>{a.when}</span></span>
                    </div>
                ))}
                <p className="text-[11px] mt-2" style={{ color: MUTED }}>Sample data for the demo.</p>
            </>
        );
    }

    return (
        <div className="mx-auto w-[340px] max-w-full p-3 shadow-2xl" style={{ background: '#111', borderRadius: 42 }}>
            <div className="relative overflow-hidden flex flex-col h-[680px]" style={{ background: BG, borderRadius: 32, color: INK, fontFamily: 'Outfit, sans-serif' }}>
                <div className="flex items-center justify-between px-6 pt-3 pb-1 text-xs font-semibold shrink-0"><span>9:41</span><span className="w-20 h-5 rounded-full" style={{ background: '#111' }} /><span>5G</span></div>
                <div className="flex-1 overflow-y-auto px-4 pb-4" data-lenis-prevent>{screen}</div>
                {toast && <div className="absolute left-1/2 -translate-x-1/2 bottom-20 flex items-center gap-2 text-white text-sm font-semibold px-4 py-2 whitespace-nowrap" style={{ background: INK, borderRadius: 999 }}><Check className="w-4 h-4" style={{ color: AMBER }} /> {toast}</div>}
                <div className="shrink-0 flex bg-white pt-2 pb-3" style={{ borderTop: `1px solid ${LINE}` }}>
                    {tabs.map(([key, Icon, label]) => {
                        const on = !test && tab === key;
                        return (
                            <button key={key} onClick={() => go(key)} className="flex-1 flex flex-col items-center gap-0.5 text-[11px] font-semibold" style={{ color: on ? INDIGO : MUTED }}>
                                <Icon className="w-5 h-5" />
                                {label}
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
