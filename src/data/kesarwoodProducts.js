// Products of Kesarwood, the fictional skincare brand in the D2C demo. Prices are made up.
// Plain data with no imports, so the chatbot server (server/chatCore.js) can read it too.
export const PRODUCTS = [
    { id: 'fw', name: 'Saffron Glow Face Wash', size: '100 ml', price: 349, skin: ['Oily', 'Combination', 'Normal'], color: '#E9A23B', note: 'Gentle daily cleanser with saffron and aloe.' },
    { id: 'ss', name: 'Daily Sunscreen Gel SPF 50', size: '50 g', price: 549, skin: ['Oily', 'Combination', 'Normal', 'Dry'], color: '#F2C14E', note: 'Light gel, no white cast, made for Indian summers.' },
    { id: 'dc', name: 'Kesar Day Cream', size: '50 g', price: 599, skin: ['Dry', 'Normal'], color: '#D9822B', note: 'Soft moisturiser for everyday wear under makeup.' },
    { id: 'no', name: 'Night Repair Oil', size: '30 ml', price: 749, skin: ['Dry', 'Normal'], color: '#8C4A2F', note: 'A few drops before bed for soft skin by morning.' },
    { id: 'up', name: 'Ubtan Face Pack', size: '75 g', price: 449, skin: ['Oily', 'Combination', 'Normal', 'Dry'], color: '#C9783A', note: 'Weekly pack with besan, haldi and sandalwood.' },
    { id: 'ag', name: 'Aloe Hydrating Gel', size: '100 g', price: 399, skin: ['Oily', 'Combination'], color: '#7FAE6E', note: 'Cooling gel moisturiser that sinks in fast.' },
].map((p) => ({ ...p, img: `/demos/kesarwood/img/${p.id}.svg` }));
export const rupees = (n) => `₹${n.toLocaleString('en-IN')}`;
