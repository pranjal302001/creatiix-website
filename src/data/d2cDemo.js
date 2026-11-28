// Kesarwood: a fictional skincare brand that sells online, made by CREATIIX to
// demonstrate AI and development services. No real brand, product or customer.
// Prices are made up and shown only inside the demo shop.
import { ShoppingBag, Zap, Database, MessageCircle, Truck, PackageCheck, RefreshCw } from 'lucide-react';
import { PRODUCTS, rupees } from './kesarwoodProducts.js';


const brand = {
    siteUrl: '/demos/kesarwood/index.html',
    siteLabel: 'kesarwood.demo',
};

// ---------- Automation ----------
const CITIES = ['Pune', 'Mumbai', 'Delhi', 'Bengaluru', 'Jaipur'];
const automation = {
    defaultName: 'Ishita',
    fields: [
        { key: 'product', label: 'Product', options: PRODUCTS.map((p) => p.name) },
        { key: 'pay', label: 'Payment', options: ['Cash on delivery', 'UPI (prepaid)'], half: true },
        { key: 'city', label: 'City', options: CITIES, half: true },
    ],
    sheetTitle: 'The order sheet',
    sheetCols: ['Customer', 'Product', 'Payment', 'Status'],
    sheetRow: (l) => [l.name, l.product, l.pay === 'Cash on delivery' ? 'COD' : 'Prepaid', l.pay === 'Cash on delivery' ? 'Confirm' : 'Packed'],
    sheetAt: 3,
    buildSteps: (l) => {
        const first = l.name.split(' ')[0];
        const cod = l.pay === 'Cash on delivery';
        const p = PRODUCTS.find((x) => x.name === l.product);
        return [
            { icon: ShoppingBag, title: 'Order placed', detail: `${l.product}, ${rupees(p.price)}, at ${l.time}`, after: '0 sec' },
            { icon: Zap, title: 'AI checks the order', detail: cod ? 'Cash on delivery → confirm on WhatsApp before packing' : 'Paid → send straight to packing', after: '2 sec' },
            { icon: Database, title: 'Added to the order sheet', detail: `Packing slip ready, courier picked for ${l.city}`, after: '3 sec' },
            { icon: MessageCircle, title: cod ? 'COD confirmation on WhatsApp' : 'Order confirmation on WhatsApp', detail: cod ? 'Cuts fake orders and returns' : 'Order details and what happens next', after: '5 sec', chat: { time: l.time, text: cod ? `Hi ${first}, thank you for ordering ${l.product} from Kesarwood! Please reply YES to confirm your cash on delivery order of ${rupees(p.price)} so we can pack it today.` : `Hi ${first}, your Kesarwood order is confirmed and paid. We are packing your ${l.product} today and will send the tracking link once it ships.` } },
            { icon: Truck, title: 'Shipped with tracking', detail: 'Tracking link sent the moment the courier scans it', after: 'Next day', chat: { time: 'Next day, 4:10 PM', text: `Good news ${first}, your order has shipped to ${l.city}. Track it here: kesarwood.demo/track. We will message you on the day it is out for delivery.` } },
            { icon: PackageCheck, title: 'Delivered, with how-to-use tips', detail: 'Plus a gentle request for a review', after: 'On delivery', chat: { time: 'Delivery day', text: `Your ${l.product} has arrived! Tip: do a small patch test on your arm first. Loving it? A quick review helps a small brand like ours a lot.` } },
            { icon: RefreshCw, title: 'Reorder reminder', detail: 'Sent when the product is likely running low', after: '45 days', chat: { time: 'In 45 days', text: `Hi ${first}, your ${l.product} is probably running low. Reply REORDER and we will send the same again, delivered to your saved address.` } },
        ];
    },
};

// ---------- Agent ----------
const agent = {
    inboxTitle: "This morning's support inbox",
    agentTitle: 'Customer support agent',
    goal: '"Clear the support inbox and tell me what needs me."',
    intro: 'The agent reads every message, checks each order, fixes the damaged order first, finds the buyers who are ready to purchase and drafts the replies for you to approve.',
    steps: ['Reading 7 new messages', 'Looking up each order', 'Sorting by what needs action first', 'Drafting a reply for the most urgent customer'],
    listTitle: "Today's action list",
    leads: [
        { name: 'Ritika S.', via: 'Instagram DM', msg: 'Got my order today but the sunscreen cap was broken and it leaked in the box.', tier: 'Urgent', action: 'Send a replacement today, no return needed', why: 'damaged on arrival' },
        { name: 'Aman K.', via: 'WhatsApp', msg: 'Ordered 4 days ago, still not received. Order KW1042.', tier: 'Order', action: 'Share tracking: out for delivery today', why: 'order is on its way' },
        { name: 'Pooja M.', via: 'Website chat', msg: 'Oily skin and a lot of tanning. Which face wash and sunscreen should I take?', tier: 'Sale', action: 'Suggest face wash and sunscreen gel together', why: 'ready to buy, asked for advice' },
        { name: 'Nikhil R.', via: 'Email', msg: 'Can I change my delivery address? I moved to Pune last week.', tier: 'Order', action: 'Update the address, order not shipped yet', why: 'can still be changed' },
        { name: 'Sara D.', via: 'WhatsApp', msg: "The night oil doesn't suit me, I want to return it.", tier: 'Return', action: 'Start the return and ask what did not suit her', why: 'within the return window' },
        { name: 'Cart left', via: 'Website, 11:40 PM', msg: 'Ubtan Face Pack and Aloe Gel left in the cart. Phone number saved.', tier: 'Sale', action: 'Send a cart reminder on WhatsApp', why: 'almost bought last night' },
        { name: 'Tanvi P.', via: 'Google review', msg: 'The ubtan pack smells amazing and my skin feels so soft. Ordering again!', tier: 'Thank', action: 'Reply with thanks on the review', why: 'happy customer' },
    ],
    order: { Urgent: 0, Order: 1, Sale: 2, Return: 3, Thank: 4 },
    draftTo: 'Ritika',
    draft: 'Hi Ritika, we are so sorry your sunscreen arrived broken. We are sending a fresh one today at no cost, and you do not need to return the damaged bottle. You will get the tracking link on WhatsApp by this evening.',
    footer: 'Simulation with made-up messages and orders. Nothing is sent.',
};

// ---------- Page ----------
export const d2cDemo = {
    key: 'd2c',
    meta: {
        path: '/demo/d2c',
        title: 'D2C Brand Demo: AI Chatbot, Automation and Shopping App',
        description: 'A fictional Indian skincare brand built out by CREATIIX: a live AI chatbot that recommends products and tracks orders, WhatsApp order automation, a support AI agent, an online store and a shopping app.',
    },
    header: {
        label: 'Demo project · D2C brand',
        title: 'Kesarwood',
        highlight: 'Skincare.',
        intro: 'A small skincare brand that sells online across India, seen through our AI and development services. The brand is fictional and made by us, so you can try real working examples instead of reading about them.',
        badge: 'Fictional brand · not client work',
    },
    problems: [
        { title: 'The same questions, all day', text: '"Which one for oily skin?" and "Where is my order?" fill the inbox and eat the team\'s day.' },
        { title: 'Carts left behind', text: 'Most visitors add something to the cart and leave without paying, and nobody follows up.' },
        { title: 'Fake COD orders', text: 'Cash on delivery orders get refused at the door, and the brand pays shipping both ways.' },
        { title: 'One-time buyers', text: 'Customers like the product, then forget to reorder and buy something else instead.' },
    ],
    items: [
        { slug: 'ai-chatbots', id: '01', title: 'AI Chatbot', built: 'Suggests products by skin type and tracks orders. Live, try it.' },
        { slug: 'ai-automation', id: '02', title: 'AI Automation', built: 'COD check, confirmation, tracking, tips and reorder, with no typing.' },
        { slug: 'ai-agents', id: '03', title: 'AI Agent', built: 'A support assistant that clears the inbox and finds ready buyers.' },
        { slug: 'websites-web-apps', id: '04', title: 'Website', built: 'An online store with a skin quiz, cart and checkout.' },
        { slug: 'mobile-apps', id: '05', title: 'Mobile App', built: 'A shopping app with one-tap reorder and order tracking.' },
    ],
    chat: {
        bot: 'kesarwood',
        name: 'Kesarwood Assistant',
        greeting: 'Hi, welcome to Kesarwood! Looking for something for your skin, or checking on an order?',
        suggestions: ['Oily skin, which face wash should I use?', 'Where is my order KW1042?', 'COD milega? Pune me kitne din lagenge?'],
        placeholder: 'Ask about a product or your order...',
        icon: ShoppingBag,
        color: '#C9783A',
        points: [
            ['A shop assistant at 1 AM', 'It asks about skin type and suggests the right product, any hour of the day.'],
            ['Answers "Where is my order?"', 'It looks up the order and replies, so the team does not have to.'],
            ['No big claims', 'It never promises to cure a skin problem, and suggests a dermatologist when needed.'],
        ],
    },
    automation,
    agent,
    site: {
        url: brand.siteUrl,
        label: brand.siteLabel,
        points: [
            ['A quiz that sells', 'Three taps on skin type and concern, and the right products appear.'],
            ['Checkout that works', 'Cart, address and payment choice on one simple screen.'],
            ['Fast on any phone', 'Built light, because most shoppers arrive from Instagram on mobile data.'],
        ],
    },
    app: {
        tryThis: ['Open a product and add it to the cart.', 'Check out with UPI or cash on delivery.', 'Open Orders and follow the tracking steps.', 'Tap "Reorder" on an older order.'],
        points: [
            ['Repeat orders in one tap', 'Customers reorder their favourite in seconds, without searching.'],
            ['Tracking without asking', 'Every step of the delivery shows up in the app.'],
            ['One app, both stores', 'Built once for Android and iPhone, sharing data with the website.'],
            ['Prototype first', 'You approve the flow on your own phone before development starts.'],
        ],
    },
    useCases: ['Skincare and beauty', 'Fashion and ethnic wear', 'Home and kitchen', 'Food and snacks', 'Jewellery', 'Pet products'],
    cta: { highlight: 'your brand?', whatsapp: 'Hi CREATIIX, I saw the D2C brand demo on your website. I would like something like this for my brand.' },
    sections: {
        listTitle: 'Five services, one brand',
        chat: { title: 'Talk to the', highlight: "brand's assistant.", children: 'This one is live. Tell it your skin type, ask about a product or check an order, in English or Hindi.' },
        automation: { title: 'One order,', highlight: 'seven steps, no typing.', children: 'Place a test order and watch what a connected system does with it: check cash on delivery, confirm, ship, send tips and bring the customer back to reorder.' },
        agent: { title: 'A support desk', highlight: 'that clears itself.', children: 'Seven messages came in overnight. Run the agent and it reads them all, fixes the damaged order first, spots who is ready to buy and drafts the replies for you to approve.' },
        site: { title: 'The online', highlight: 'store.', children: 'A real, working shop. Take the skin quiz, add products to the cart and go through checkout. Use it right here, or open it in its own tab.' },
        app: { title: "The shopper's", highlight: 'app.', children: "A clickable prototype of the brand's app. This is how we show an app before building it, so you can tap through it and change your mind early." },
        useCases: { label: 'Sell something else?', title: 'The same setup works', highlight: 'for you too.', children: 'The chatbot, order messages, agent, store and app change their products and words, not their idea. Answering, confirming and bringing buyers back work the same way.' },
    },
};
