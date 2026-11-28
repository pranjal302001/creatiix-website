// Northstep Academy: a fictional coaching institute in Mumbai, made by CREATIIX
// to demonstrate AI and development services. No real institute, teacher or student.
import { FileText, Zap, CalendarCheck, MessageCircle, Bell, PhoneCall, BarChart3, GraduationCap } from 'lucide-react';

export const coachingBrand = {
    name: 'Northstep Academy',
    area: 'Borivali West, Mumbai',
    hours: 'Mon to Sat, 7 AM to 9 PM',
    siteUrl: '/demos/northstep/index.html',
    siteLabel: 'northstep.demo',
};

export const coachingProblems = [
    { title: 'Enquiries go cold', text: 'A parent asks about batches at 10 PM, hears back two days later, and has already joined another class.' },
    { title: 'Same questions daily', text: 'Timings, batches, boards and the demo class: the office answers them fifty times a week.' },
    { title: 'Parents feel left out', text: 'They learn about a bad test score only at the parent meeting, months later.' },
    { title: 'Fee and attendance chasing', text: 'Teachers spend evenings calling about absent students and pending fees instead of teaching.' },
];

export const coachingItems = [
    { slug: 'ai-chatbots', id: '01', title: 'AI Chatbot', built: 'Answers parents and students at any hour and books a demo class. Live, try it.' },
    { slug: 'ai-automation', id: '02', title: 'AI Automation', built: 'Enquiry, demo class, reminder, follow-up and weekly progress report, with no typing.' },
    { slug: 'ai-agents', id: '03', title: 'AI Agent', built: 'An office assistant that sorts the overnight messages and drafts the replies.' },
    { slug: 'websites-web-apps', id: '04', title: 'Website', built: 'An institute website with courses, batches and demo-class booking.' },
    { slug: 'mobile-apps', id: '05', title: 'Mobile App', built: 'A student and parent app for timetable, test scores and doubts.' },
];

// ---------- Chatbot ----------
export const coachingChat = {
    bot: 'northstep',
    name: 'Northstep Assistant',
    greeting: 'Hi, welcome to Northstep Academy! Are you a student or a parent, and which class is it for?',
    suggestions: ['My son is in Class 9 CBSE, which batch?', 'Do you have JEE coaching for Class 11?', 'Demo class kab hai? Main try karna chahti hoon'],
    placeholder: 'Ask about a course or a batch...',
    points: [
        ['Replies at 10 PM too', 'A parent comparing classes gets an answer in seconds, while they are still deciding.'],
        ['Books the demo class', 'It asks the class and board, suggests the right batch and collects name and number.'],
        ['Knows its limits', 'It does not quote fees or promise ranks. The counsellor talks fees in person.'],
    ],
};

// ---------- Automation ----------
const COURSES = ['Class 8 to 10 (Maths & Science)', 'Class 11 to 12 Science', 'JEE Foundation', 'NEET Foundation'];
export const coachingAutomation = {
    defaultName: 'Priya',
    fields: [
        { key: 'course', label: 'Course', options: COURSES },
        { key: 'board', label: 'Board', options: ['CBSE', 'SSC', 'ICSE'], half: true },
        { key: 'batch', label: 'Batch', options: ['Morning', 'Evening'], half: true },
    ],
    sheetTitle: "The academy's enquiry sheet",
    sheetCols: ['Student', 'Course', 'Demo class', 'Status'],
    sheetRow: (l) => [l.name, l.course, `Saturday, ${batchTime(l)}`, 'Demo booked'],
    sheetAt: 3,
    buildSteps: (l) => {
        const first = l.name.split(' ')[0];
        const time = batchTime(l);
        return [
            { icon: FileText, title: 'Enquiry received', detail: `From the website at ${l.time}`, after: '0 sec' },
            { icon: Zap, title: 'AI reads and sorts it', detail: `${l.course}, ${l.board} → ${l.batch.toLowerCase()} batch`, after: '2 sec' },
            { icon: CalendarCheck, title: 'Demo class booked', detail: `Next open seat, Saturday ${time}`, after: '3 sec' },
            { icon: MessageCircle, title: 'WhatsApp confirmation sent', detail: 'Time, address and what to bring', after: '5 sec', chat: { time: l.time, text: `Hi, thanks for your interest in Northstep Academy. ${first}'s demo class for ${l.course} (${l.board}) is booked for Saturday, ${time}. We are 5 minutes from Borivali station (West). Please bring a notebook and your school textbook.` } },
            { icon: Bell, title: 'Reminder the evening before', detail: 'Reply 1 to confirm, 2 to change', after: 'Day before', chat: { time: '7:00 PM', text: `Reminder: ${first}'s demo class is tomorrow at ${time}. Reply 1 to confirm or 2 to pick another day.` } },
            { icon: PhoneCall, title: 'Follow-up after the demo', detail: 'Feedback, and a counsellor call for batch and fees', after: 'Same evening', chat: { time: '8:30 PM', text: `Hi, hope ${first} enjoyed today's class. Our counsellor will call you tomorrow to talk about the batch and fees. Reply with a time that suits you.` } },
            { icon: BarChart3, title: 'Weekly progress to the parent', detail: 'Attendance and test score, every Sunday', after: 'Every week', chat: { time: 'Sunday, 10 AM', text: `Weekly update for ${first}: attended 5 of 5 classes. Maths test: 34 out of 40. Next test: Science, Friday. Reply HELP to talk to the teacher.` } },
        ];
    },
};
function batchTime(l) {
    return l.batch === 'Evening' ? '5:30 PM' : '8:00 AM';
}

// ---------- Agent ----------
export const coachingAgent = {
    inboxTitle: 'Overnight messages',
    agentTitle: 'Office agent',
    goal: '"Sort the overnight messages and tell me what to do first."',
    intro: 'The agent reads every message, puts worried parents and ready-to-join families first, and drafts the replies for you to approve.',
    steps: ['Reading 7 new messages', "Checking this week's batches and seats", 'Sorting by what matters most', 'Drafting a reply for the most urgent parent'],
    listTitle: "This morning's to-do list",
    leads: [
        { name: 'Mrs. Desai', via: 'WhatsApp, 11:40 PM', msg: 'Riya scored 12 out of 40 in Maths and is crying. Her board exam is in March. Can her teacher talk to us?', tier: 'Urgent', action: 'Book a parent call with the Maths teacher today', why: 'worried parent, board year' },
        { name: 'Amit K.', via: 'Website form', msg: 'Liked the demo class. Want to join the Class 10 evening batch. How do we enrol?', tier: 'Enrol', action: 'Send the enrolment form and hold a seat', why: 'ready to join' },
        { name: 'Sneha R.', via: 'Instagram DM', msg: 'Is there a weekend batch for JEE Foundation? My son is in Class 9.', tier: 'Enrol', action: 'Offer the Saturday-Sunday batch and a demo class', why: 'clear need, seats open' },
        { name: 'Rohan (student)', via: 'App doubt', msg: 'Sir, I did not understand question 14 of the Physics worksheet.', tier: 'Reply', action: 'Pass to the Physics teacher with the worksheet', why: 'doubt, needs a teacher' },
        { name: 'Unknown number', via: 'Missed call, 9:15 PM', msg: 'Missed call. No message left.', tier: 'Reply', action: 'Send a WhatsApp: "Sorry we missed your call"', why: 'no details yet' },
        { name: 'Mr. Shah', via: 'WhatsApp', msg: 'Kabir will be absent this week, we are travelling. Please share notes.', tier: 'Reply', action: 'Mark leave and share the week\'s notes in the app', why: 'informed absence' },
        { name: 'Ananya M.', via: 'Google review', msg: 'The teachers explain so patiently. My Science marks went up a lot this term!', tier: 'Thank', action: 'Post a thank-you reply on the review', why: 'happy student' },
    ],
    order: { Urgent: 0, Enrol: 1, Reply: 2, Thank: 3 },
    draftTo: 'Mrs. Desai',
    draft: 'Hello Mrs. Desai, thank you for telling us. One test does not decide the board exam, and there is time to fix the weak topics. Riya\'s Maths teacher can call you today at 4 PM to go through the paper and make a plan. Does that time work for you?',
    footer: 'Simulation with made-up messages. Nothing is sent.',
};

export const coachingUseCases = ['Tuition and coaching classes', 'Competitive exam institutes', 'Language and IELTS classes', 'Music and dance academies', 'Sports academies', 'Online course creators'];

// ---------- Page ----------
export const coachingDemo = {
    key: 'coaching',
    meta: {
        path: '/demo/coaching',
        title: 'Coaching Demo: AI Chatbot, Automation and Student App',
        description: 'A fictional Mumbai coaching institute built out by CREATIIX: a live AI chatbot that books demo classes, WhatsApp follow-ups, an office AI agent, an institute website and a student app.',
    },
    header: {
        label: 'Demo project · Coaching',
        title: 'Northstep',
        highlight: 'Academy.',
        intro: 'A coaching institute in Mumbai, seen through our AI and development services. The institute is fictional and made by us, so you can try real working examples instead of reading about them.',
        badge: 'Fictional institute · not client work',
    },
    problems: coachingProblems,
    items: coachingItems,
    chat: { ...coachingChat, icon: GraduationCap, color: '#3A3F94' },
    automation: coachingAutomation,
    agent: coachingAgent,
    site: {
        url: coachingBrand.siteUrl,
        label: coachingBrand.siteLabel,
        points: [
            ['Right batch in one look', 'Courses, boards and batch timings are clear, so parents do not have to call.'],
            ['Demo class without a call', 'Pick the class, board and batch. The academy gets a ready enquiry.'],
            ['Found on Google', 'Built fast and clean, so parents searching for classes nearby can find it.'],
        ],
    },
    app: {
        tryThis: ["See today's classes and the next test on Home.", 'Open Tests and tap a test to see the marks and weak topics.', 'Go to Doubts, type a question and send it to the teacher.', 'Check Alerts for the attendance note and holiday notice.'],
        points: [
            ['Parents stay in the loop', 'Test scores and attendance arrive on the phone the same week.'],
            ['Doubts do not wait', 'Students type a question any time and the teacher replies in the app.'],
            ['One app, both stores', 'Built once for Android and iPhone, sharing data with the website.'],
            ['Prototype first', 'You approve the flow on your own phone before development starts.'],
        ],
    },
    useCases: coachingUseCases,
    cta: { highlight: 'your institute?', whatsapp: 'Hi CREATIIX, I saw the coaching demo on your website. I would like something like this for my institute.' },
    sections: {
        listTitle: 'Five services, one institute',
        chat: { title: 'Talk to the', highlight: "academy's assistant.", children: 'This one is live. Tell it the class and board, in English or Hindi, and it will suggest a batch and book a demo class.' },
        automation: { title: 'One enquiry,', highlight: 'seven steps, no typing.', children: 'Send a test enquiry and watch what a connected system does with it: sort it, book the demo class, confirm on WhatsApp, remind, follow up and send the parent a weekly report.' },
        agent: { title: 'An office', highlight: 'that never sleeps.', children: 'Seven messages came in overnight. Run the agent and it reads them all, puts the worried parent first, holds seats for families ready to join and drafts the replies.' },
        site: { title: 'The institute', highlight: 'website.', children: 'A real, working site. See the courses and batches, read the answers to common questions and book a demo class. Use it right here, or open it in its own tab.' },
        app: { title: "The student's", highlight: 'app.', children: "A clickable prototype of the academy's app. This is how we show an app before building it, so you can tap through it and change your mind early." },
        useCases: { label: 'Not a coaching class?', title: 'The same setup works', highlight: 'for you too.', children: 'The chatbot, follow-ups, agent, website and app change their words and steps, not their idea. Enquiry, trial, follow-up and progress work the same way.' },
    },
};
