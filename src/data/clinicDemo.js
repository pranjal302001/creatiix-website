// Pearlfield Dental Studio: a fictional dental clinic in Mumbai, made by CREATIIX
// to demonstrate AI and development services. No real clinic, dentist or patient.
import { FileText, Zap, CalendarCheck, MessageCircle, Bell, Star, RefreshCw, Stethoscope } from 'lucide-react';

export const clinicBrand = {
    name: 'Pearlfield Dental Studio',
    area: 'Vile Parle East, Mumbai',
    hours: 'Mon to Sat, 10 AM to 8 PM',
    siteUrl: '/demos/pearlfield/index.html',
    siteLabel: 'pearlfield.demo',
};

export const clinicProblems = [
    { title: 'Missed messages', text: 'Patients write on WhatsApp late at night and get a reply only the next morning, or never.' },
    { title: 'Phone tag for slots', text: 'Booking one appointment takes three messages and two calls between the patient and the front desk.' },
    { title: 'No-shows', text: 'Patients forget their appointment, and the chair sits empty for an hour.' },
    { title: 'Patients drift away', text: 'Nobody reminds them about the six-month check-up, so they come back only when it hurts.' },
];

export const clinicItems = [
    { slug: 'ai-chatbots', id: '01', title: 'AI Chatbot', built: 'Answers patients at any hour and books a slot. Live, try it.' },
    { slug: 'ai-automation', id: '02', title: 'AI Automation', built: 'Booking, confirmation, reminder, review and recall, with no typing.' },
    { slug: 'ai-agents', id: '03', title: 'AI Agent', built: 'A front-desk assistant that sorts the overnight inbox by urgency.' },
    { slug: 'websites-web-apps', id: '04', title: 'Website', built: 'A clinic website with treatments and online booking.' },
    { slug: 'mobile-apps', id: '05', title: 'Mobile App', built: 'A patient app for bookings, reports and reminders.' },
];

// ---------- Chatbot ----------
export const clinicChat = {
    bot: 'pearlfield',
    name: 'Pearlfield Assistant',
    greeting: 'Hi, welcome to Pearlfield Dental Studio! How can we help you today?',
    suggestions: ['I have tooth pain since yesterday', 'Do you do braces or clear aligners?', 'Kal shaam ko appointment mil sakta hai?'],
    placeholder: 'Ask about a treatment or a slot...',
    points: [
        ['Replies at 11 PM too', 'A patient in pain gets an answer in seconds, not the next morning.'],
        ['Books the slot', 'It asks what the problem is, offers open times and collects name and number.'],
        ['Knows its limits', 'It does not diagnose or quote treatment costs. The dentist does that at the visit.'],
    ],
};

// ---------- Automation ----------
const CONCERNS = ['Tooth pain', 'Cleaning', 'Braces consultation', 'Teeth whitening', "Child's check-up"];
export const clinicAutomation = {
    defaultName: 'Neha',
    fields: [
        { key: 'concern', label: 'Reason for visit', options: CONCERNS },
        { key: 'day', label: 'Preferred day', options: ['Tomorrow', 'This Saturday', 'Next week'], half: true },
        { key: 'when', label: 'Time', options: ['Morning', 'Evening'], half: true },
    ],
    sheetTitle: "The clinic's appointment book",
    sheetCols: ['Patient', 'Reason', 'Slot', 'Priority'],
    sheetRow: (l) => [l.name, l.concern, l.concern === 'Tooth pain' ? 'Tomorrow, 10:00 AM' : `${l.day}, ${slotTime(l)}`, l.concern === 'Tooth pain' ? 'Urgent' : 'Routine'],
    sheetAt: 3,
    buildSteps: (l) => {
        const first = l.name.split(' ')[0];
        const urgent = l.concern === 'Tooth pain';
        const dayText = { Tomorrow: 'tomorrow', 'This Saturday': 'this Saturday', 'Next week': 'next Monday' }[l.day];
        const slot = urgent ? 'tomorrow, 10:00 AM' : `${dayText}, ${slotTime(l)}`;
        return [
            { icon: FileText, title: 'Booking request received', detail: `From the website at ${l.time}`, after: '0 sec' },
            { icon: Zap, title: 'AI reads and sorts it', detail: `${l.concern} → ${urgent ? 'Urgent, give the first emergency slot' : 'Routine visit'}`, after: '2 sec' },
            { icon: CalendarCheck, title: 'Slot booked in the calendar', detail: `First free chair, ${slot}`, after: '3 sec' },
            { icon: MessageCircle, title: 'WhatsApp confirmation sent', detail: 'Time, address and what to bring', after: '5 sec', chat: { time: l.time, text: `Hi ${first}, your appointment at Pearlfield Dental Studio is booked for ${slot}. We are 3 minutes from Vile Parle station (East). Please bring any old X-rays you have.` } },
            urgent
                ? { icon: Bell, title: 'Reminder on the morning', detail: 'Reply 1 to confirm, 2 to change', after: '8:00 AM', chat: { time: '8:00 AM', text: 'Good morning. Your dental visit is today at 10:00 AM, and the dentist is ready for you. Reply 1 to confirm or 2 to pick another time.' } }
                : { icon: Bell, title: 'Reminder the day before', detail: 'Reply 1 to confirm, 2 to change', after: 'Day before', chat: { time: '7:00 PM', text: `Reminder: your dental visit is tomorrow at ${slotTime(l)}. Reply 1 to confirm or 2 to pick another time.` } },
            { icon: Star, title: 'Care tips and a review request', detail: 'Sent two hours after the visit', after: 'After visit', chat: { time: '9:00 PM', text: `Hi ${first}, hope you are feeling better. Avoid very hot or cold food for 24 hours. If you liked your visit, a short Google review helps us a lot.` } },
            { icon: RefreshCw, title: 'Six-month check-up recall', detail: 'Brings the patient back before it hurts', after: '6 months', chat: { time: 'In 6 months', text: `Hi ${first}, it has been six months since your last visit. Shall we book your check-up and cleaning? Reply with a day that suits you.` } },
        ];
    },
};
function slotTime(l) {
    return l.when === 'Evening' ? '6:00 PM' : '11:00 AM';
}

// ---------- Agent ----------
export const clinicAgent = {
    inboxTitle: "Overnight messages",
    agentTitle: 'Front-desk agent',
    goal: '"Sort the overnight messages and tell me what to do first."',
    intro: 'The agent reads every message, puts patients in pain first, fills open slots and drafts the replies for you to approve.',
    steps: ['Reading 7 new messages', "Checking today's open slots", 'Sorting by urgency', 'Drafting a reply for the most urgent patient'],
    listTitle: "This morning's to-do list",
    leads: [
        { name: 'Aarav P.', via: 'WhatsApp, 1:12 AM', msg: 'Severe pain in lower back tooth, cheek is a little swollen. Can I come in the morning?', tier: 'Urgent', action: 'Book the 10:00 AM emergency slot', why: 'pain with swelling' },
        { name: 'Meera J.', via: 'Website form', msg: 'Want to book cleaning for me and my husband on Saturday, any time.', tier: 'Book', action: 'Offer two back-to-back Saturday slots', why: 'ready to book, two patients' },
        { name: 'Sanjay R.', via: 'WhatsApp', msg: 'I have my appointment today at 5. Can I shift it to tomorrow evening?', tier: 'Book', action: 'Move to tomorrow 6:00 PM, free 5:00 PM today', why: 'reschedule frees a slot' },
        { name: 'Fatima K.', via: 'Instagram DM', msg: 'Do you do clear aligners? How long does it take?', tier: 'Reply', action: 'Send aligner info and offer a consultation', why: 'interested, no slot yet' },
        { name: 'Unknown number', via: 'Missed call, 9:50 PM', msg: 'Missed call. No message left.', tier: 'Reply', action: 'Send a WhatsApp: "Sorry we missed your call"', why: 'no details yet' },
        { name: 'Rahul D.', via: 'Website form', msg: 'My 6 year old daughter needs a first check-up. Do you see kids?', tier: 'Book', action: 'Offer a kids slot after 4 PM, after school', why: 'ready to book' },
        { name: 'Kavita S.', via: 'Google review', msg: 'Very gentle root canal, no pain at all. Thank you to the whole team!', tier: 'Thank', action: 'Post a thank-you reply on the review', why: 'happy patient' },
    ],
    order: { Urgent: 0, Book: 1, Reply: 2, Thank: 3 },
    draftTo: 'Aarav',
    draft: 'Hi Aarav, sorry to hear about the pain. We have kept the 10:00 AM slot today for you. Until then, rinse with warm salt water and avoid chewing on that side. If the swelling spreads or you get a fever, please go to the nearest hospital straight away.',
    footer: 'Simulation with made-up messages. Nothing is sent.',
};

export const clinicUseCases = ['Dental clinics', 'Skin and hair clinics', 'Physiotherapy centres', 'Eye clinics', 'Diagnostic labs', 'Pet clinics'];

// ---------- Page ----------
export const clinicDemo = {
    key: 'clinic',
    meta: {
        path: '/demo/clinic',
        title: 'Clinic Demo: AI Chatbot, Automation and Patient App',
        description: 'A fictional Mumbai dental clinic built out by CREATIIX: a live AI chatbot that books appointments, WhatsApp reminders, a front-desk AI agent, a clinic website and a patient app.',
    },
    header: {
        label: 'Demo project · Clinic',
        title: 'Pearlfield',
        highlight: 'Dental Studio.',
        intro: 'A dental clinic in Mumbai, seen through our AI and development services. The clinic is fictional and made by us, so you can try real working examples instead of reading about them.',
        badge: 'Fictional clinic · not client work',
    },
    problems: clinicProblems,
    items: clinicItems,
    chat: { ...clinicChat, icon: Stethoscope, color: '#1D4E89' },
    automation: clinicAutomation,
    agent: clinicAgent,
    site: {
        url: clinicBrand.siteUrl,
        label: clinicBrand.siteLabel,
        points: [
            ['Booking without a call', 'Pick the treatment, the day and the time. The clinic gets a clear request.'],
            ['Answers before they ask', 'Timings, treatments and common questions are on the page, in plain words.'],
            ['Found on Google', 'Built fast and clean, so people searching for a dentist nearby can find it.'],
        ],
    },
    app: {
        tryThis: ['Tap "Book a visit", pick a treatment, a day and a time.', 'Tap "I\'m in pain" to jump straight to a same-day slot.', 'Open Reports to see a treatment plan and care instructions.', 'Check Alerts for the check-up reminder.'],
        points: [
            ['Fewer no-shows', 'Reminders arrive on the phone, and rescheduling takes one tap.'],
            ['Reports in one place', 'Treatment plans, X-ray notes and care tips, always with the patient.'],
            ['One app, both stores', 'Built once for Android and iPhone, sharing data with the website.'],
            ['Prototype first', 'You approve the flow on your own phone before development starts.'],
        ],
    },
    useCases: clinicUseCases,
    cta: { highlight: 'your clinic?', whatsapp: 'Hi CREATIIX, I saw the clinic demo on your website. I would like something like this for my clinic.' },
    sections: {
        listTitle: 'Five services, one clinic',
        chat: { title: 'Talk to the', highlight: "clinic's assistant.", children: 'This one is live. Tell it what is bothering you or which treatment you want, in English or Hindi, and it will offer a slot and take your booking.' },
        automation: { title: 'One booking,', highlight: 'seven steps, no typing.', children: 'Send a test booking and watch what a connected system does with it: sort it by urgency, block the slot, confirm on WhatsApp, remind, ask for a review and bring the patient back in six months.' },
        agent: { title: 'A front desk', highlight: 'that never sleeps.', children: 'Seven messages came in overnight. Run the agent and it reads them all, puts the patient in pain first, fills the open slots and drafts the replies for you to approve.' },
        site: { title: 'The clinic', highlight: 'website.', children: 'A real, working site. Browse the treatments, read the answers to common questions and book a slot in three taps. Use it right here, or open it in its own tab.' },
        app: { title: "The patient's", highlight: 'app.', children: 'A clickable prototype of the clinic\'s app. This is how we show an app before building it, so you can tap through it and change your mind early.' },
        useCases: { label: 'Not a dental clinic?', title: 'The same setup works', highlight: 'for you too.', children: 'The chatbot, reminders, agent, website and app change their words and steps, not their idea. Booking, reminding and bringing people back work the same way.' },
    },
};
