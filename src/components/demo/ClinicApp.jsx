import React, { useEffect, useState } from 'react';
import { ArrowLeft, Bell, CalendarPlus, Check, ChevronRight, FileText, Home, Smile } from 'lucide-react';

// Clickable prototype of the Pearlfield Dental Studio patient app (fictional demo clinic).
// It runs in the browser only: bookings live in this component and nothing is sent.

const BLUE = '#1D4E89', MINT = '#E8F4F1', CORAL = '#E8735A', INK = '#16223A', MUTED = '#5E6B80', LINE = '#DCE5EC', BG = '#F6F9FB';
const TREATMENTS = [
    ['Check-up and cleaning', '45 min'],
    ['Tooth pain', '30 min · same-day slot'],
    ['Braces or aligners consult', '30 min'],
    ['Teeth whitening', '60 min'],
    ["Child's check-up", '30 min'],
];
const DAYS = [['Mon', '7'], ['Tue', '8'], ['Wed', '9'], ['Thu', '10']]; // December
const TIMES = ['11:00 AM', '12:30 PM', '5:00 PM', '6:30 PM', '7:00 PM'];
const REPORTS = [
    { title: 'Treatment plan', when: 'Updated 12 Nov', lines: ['Cleaning and polishing: done', 'Filling, upper left molar: done', 'Next: six-month check-up in May'] },
    { title: 'X-ray report', when: '12 Nov', lines: ['Full mouth X-ray taken at the visit', 'The dentist has added notes for you', 'Shared with you on 12 Nov'] },
    { title: 'Care instructions', when: '12 Nov', lines: ['Avoid very hot or cold food for 24 hours', 'Brush twice a day with a soft brush', 'Message us if the area stays sore after 3 days'] },
];
const ALERTS = [
    { title: 'Check-up due in May', text: 'Six months since your last cleaning. Book early to get a Saturday slot.', when: 'Today' },
    { title: 'Payment receipt', text: 'Your receipt for the 12 Nov visit is ready to download.', when: '12 Nov' },
    { title: 'Thank you for visiting', text: 'How was your visit? Tap to leave a short review.', when: '12 Nov' },
];

export default function ClinicApp() {
    const [tab, setTab] = useState('home');
    const [booking, setBooking] = useState(null); // null, or { step, treatment, day, time }
    const [visits, setVisits] = useState([{ treatment: 'Check-up and cleaning', day: 'Sat', date: '15 May', time: '10:30 AM', status: 'Confirmed' }]);
    const [report, setReport] = useState(null);
    const [toast, setToast] = useState('');

    useEffect(() => {
        if (!toast) return;
        const id = setTimeout(() => setToast(''), 2200);
        return () => clearTimeout(id);
    }, [toast]);

    const startBooking = (treatment = null) => { setReport(null); setBooking({ step: treatment ? 1 : 0, treatment, day: DAYS[1], time: TIMES[0] }); };
    const confirm = () => {
        setVisits([{ treatment: booking.treatment, day: booking.day[0], date: `${booking.day[1]} Dec`, time: booking.time, status: 'Confirmed' }, ...visits]);
        setBooking(null);
        setTab('home');
        setToast('Appointment booked');
    };
    const go = (t) => { setBooking(null); setReport(null); setTab(t); };

    const tabs = [['home', Home, 'Home'], ['book', CalendarPlus, 'Book'], ['reports', FileText, 'Reports'], ['alerts', Bell, 'Alerts']];
    const Title = ({ children }) => <h3 className="text-xl font-bold mb-3" style={{ color: INK }}>{children}</h3>;
    const Back = ({ onClick }) => <button onClick={onClick} className="flex items-center gap-1.5 text-sm font-semibold py-2" style={{ color: BLUE }}><ArrowLeft className="w-4 h-4" /> Back</button>;
    const card = { border: `1px solid ${LINE}`, borderRadius: 16, background: '#fff' };

    let screen;
    if (booking) {
        screen = booking.step === 0 ? (
            <>
                <Back onClick={() => setBooking(null)} />
                <Title>What do you need?</Title>
                {TREATMENTS.map(([t, d]) => (
                    <button key={t} onClick={() => setBooking({ ...booking, step: 1, treatment: t })} className="w-full text-left p-3 mb-2 flex items-center gap-3" style={card}>
                        <span className="flex-1"><b className="block text-sm">{t}</b><span className="text-xs" style={{ color: MUTED }}>{d}</span></span>
                        <ChevronRight className="w-4 h-4" style={{ color: MUTED }} />
                    </button>
                ))}
            </>
        ) : (
            <>
                <Back onClick={() => setBooking({ ...booking, step: 0 })} />
                <Title>Pick a time</Title>
                <p className="text-sm mb-3" style={{ color: MUTED }}>{booking.treatment}</p>
                <div className="grid grid-cols-4 gap-2 mb-3">
                    {DAYS.map((d) => {
                        const on = booking.day[0] === d[0];
                        return <button key={d[0]} onClick={() => setBooking({ ...booking, day: d })} className="py-2 text-center" style={{ borderRadius: 12, background: on ? BLUE : '#fff', color: on ? '#fff' : INK, border: `1px solid ${LINE}` }}><span className="block text-[11px]">{d[0]}</span><b className="text-base">{d[1]}</b></button>;
                    })}
                </div>
                <div className="grid grid-cols-2 gap-2">
                    {TIMES.map((t) => {
                        const on = booking.time === t;
                        return <button key={t} onClick={() => setBooking({ ...booking, time: t })} className="py-2 text-sm" style={{ borderRadius: 12, background: on ? MINT : '#fff', color: INK, border: `1px solid ${on ? BLUE : LINE}`, fontWeight: on ? 700 : 400 }}>{t}</button>;
                    })}
                </div>
                <div className="p-3 mt-4 text-sm" style={{ ...card, background: MINT, borderColor: MINT }}>
                    <b className="block">{booking.day[0]} {booking.day[1]}, {booking.time}</b>
                    <span style={{ color: MUTED }}>Pearlfield Dental Studio, Vile Parle East</span>
                </div>
                <button onClick={confirm} className="w-full mt-3 py-3 font-bold text-white" style={{ background: BLUE, borderRadius: 14 }}>Confirm appointment</button>
            </>
        );
    } else if (report) {
        screen = (
            <>
                <Back onClick={() => setReport(null)} />
                <Title>{report.title}</Title>
                <p className="text-xs mb-3" style={{ color: MUTED }}>{report.when}</p>
                <div className="p-4" style={card}>
                    {report.lines.map((l) => <p key={l} className="flex gap-2 text-sm py-1.5"><Check className="w-4 h-4 shrink-0 mt-0.5" style={{ color: BLUE }} /> {l}</p>)}
                </div>
                <p className="text-xs mt-3" style={{ color: MUTED }}>Sample data for the demo.</p>
            </>
        );
    } else if (tab === 'home') {
        const next = visits[0];
        screen = (
            <>
                <p className="text-sm mt-2" style={{ color: MUTED }}>Hello, Neha</p>
                <Title>Your smile, sorted</Title>
                <div className="p-4 mb-3 text-white" style={{ background: BLUE, borderRadius: 18 }}>
                    <p className="text-xs opacity-80">Next appointment</p>
                    <p className="text-lg font-bold mt-1">{next.day}, {next.date} · {next.time}</p>
                    <p className="text-sm opacity-90">{next.treatment}</p>
                    <span className="inline-block mt-2 text-[11px] font-bold px-2 py-1" style={{ background: 'rgba(255,255,255,0.18)', borderRadius: 999 }}>{next.status}</span>
                </div>
                <div className="grid grid-cols-2 gap-2 mb-4">
                    <button onClick={() => startBooking()} className="p-3 text-left" style={card}><CalendarPlus className="w-5 h-5 mb-1" style={{ color: CORAL }} /><b className="block text-sm">Book a visit</b><span className="text-xs" style={{ color: MUTED }}>Pick a time</span></button>
                    <button onClick={() => startBooking('Tooth pain')} className="p-3 text-left" style={card}><Smile className="w-5 h-5 mb-1" style={{ color: CORAL }} /><b className="block text-sm">I'm in pain</b><span className="text-xs" style={{ color: MUTED }}>Same-day slot</span></button>
                </div>
                <p className="font-semibold text-sm mb-2">Your appointments</p>
                {visits.map((v, i) => (
                    <div key={i} className="p-3 mb-2 flex gap-3 items-center" style={card}>
                        <span className="w-12 h-12 flex flex-col items-center justify-center text-xs font-bold shrink-0" style={{ background: MINT, color: BLUE, borderRadius: 12 }}>{v.day}<span className="font-normal">{v.date.split(' ')[0]}</span></span>
                        <span className="flex-1 min-w-0"><b className="block text-sm truncate">{v.treatment}</b><span className="text-xs" style={{ color: MUTED }}>{v.date} · {v.time}</span></span>
                    </div>
                ))}
            </>
        );
    } else if (tab === 'book') {
        screen = (
            <>
                <div className="mt-2" /><Title>Book an appointment</Title>
                {TREATMENTS.map(([t, d]) => (
                    <button key={t} onClick={() => startBooking(t)} className="w-full text-left p-3 mb-2 flex items-center gap-3" style={card}>
                        <span className="flex-1"><b className="block text-sm">{t}</b><span className="text-xs" style={{ color: MUTED }}>{d}</span></span>
                        <ChevronRight className="w-4 h-4" style={{ color: MUTED }} />
                    </button>
                ))}
            </>
        );
    } else if (tab === 'reports') {
        screen = (
            <>
                <div className="mt-2" /><Title>Reports</Title>
                {REPORTS.map((r) => (
                    <button key={r.title} onClick={() => setReport(r)} className="w-full text-left p-3 mb-2 flex items-center gap-3" style={card}>
                        <span className="w-9 h-9 flex items-center justify-center shrink-0" style={{ background: MINT, borderRadius: 12 }}><FileText className="w-4 h-4" style={{ color: BLUE }} /></span>
                        <span className="flex-1"><b className="block text-sm">{r.title}</b><span className="text-xs" style={{ color: MUTED }}>{r.when}</span></span>
                        <ChevronRight className="w-4 h-4" style={{ color: MUTED }} />
                    </button>
                ))}
            </>
        );
    } else {
        screen = (
            <>
                <div className="mt-2" /><Title>Alerts</Title>
                {ALERTS.map((a) => (
                    <div key={a.title} className="p-3 mb-2 flex gap-3" style={card}>
                        <span className="w-9 h-9 flex items-center justify-center shrink-0" style={{ background: MINT, borderRadius: 999 }}><Bell className="w-4 h-4" style={{ color: BLUE }} /></span>
                        <span className="flex-1"><b className="block text-sm">{a.title}</b><span className="block text-xs leading-snug" style={{ color: MUTED }}>{a.text}</span><span className="text-[11px]" style={{ color: MUTED }}>{a.when}</span></span>
                    </div>
                ))}
            </>
        );
    }

    return (
        <div className="mx-auto w-[340px] max-w-full p-3 shadow-2xl" style={{ background: '#111', borderRadius: 42 }}>
            <div className="relative overflow-hidden flex flex-col h-[680px]" style={{ background: BG, borderRadius: 32, color: INK, fontFamily: 'Outfit, sans-serif' }}>
                <div className="flex items-center justify-between px-6 pt-3 pb-1 text-xs font-semibold shrink-0"><span>9:41</span><span className="w-20 h-5 rounded-full" style={{ background: '#111' }} /><span>5G</span></div>
                <div className="flex-1 overflow-y-auto px-4 pb-4" data-lenis-prevent>{screen}</div>
                {toast && <div className="absolute left-1/2 -translate-x-1/2 bottom-20 flex items-center gap-2 text-white text-sm font-semibold px-4 py-2 whitespace-nowrap" style={{ background: INK, borderRadius: 999 }}><Check className="w-4 h-4" style={{ color: '#7ED3C1' }} /> {toast}</div>}
                <div className="shrink-0 flex bg-white pt-2 pb-3" style={{ borderTop: `1px solid ${LINE}` }}>
                    {tabs.map(([key, Icon, label]) => {
                        const on = !booking && !report && tab === key;
                        return (
                            <button key={key} onClick={() => go(key)} className="flex-1 flex flex-col items-center gap-0.5 text-[11px] font-semibold" style={{ color: on ? BLUE : MUTED }}>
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
