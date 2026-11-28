import React, { useEffect, useState } from 'react';
import { ArrowLeft, Check, Home, Package, RefreshCw, ShoppingBag, User } from 'lucide-react';
import { PRODUCTS, rupees } from '../../data/kesarwoodProducts';

// Clickable prototype of the Kesarwood shopping app (fictional demo brand).
// It runs in the browser only: the cart and orders live in this component.

const CREAM = '#FBF6EE', BROWN = '#5A3A22', SAFFRON = '#D9822B', INK = '#2B1D12', MUTED = '#7A6A5C', LINE = '#EADFCF';
const TRACK = ['Ordered', 'Packed', 'Shipped', 'Out for delivery', 'Delivered'];

const Pack = ({ p, big = false }) => (
    <div className={`flex items-center justify-center ${big ? 'h-52' : 'h-28'}`} style={{ background: `linear-gradient(180deg, #fff, ${p.color}26)`, borderRadius: 14 }}>
        <img src={p.img} alt={`${p.name}, demo product`} className="h-full w-full object-contain" />
    </div>
);

export default function D2CApp() {
    const [tab, setTab] = useState('shop');
    const [openId, setOpenId] = useState(null);
    const [cart, setCart] = useState([]);
    const [pay, setPay] = useState('UPI');
    const [orders, setOrders] = useState([{ id: 'KW0987', items: ['up'], date: '14 Oct', step: 4 }]);
    const [toast, setToast] = useState('');

    useEffect(() => {
        if (!toast) return;
        const id = setTimeout(() => setToast(''), 2200);
        return () => clearTimeout(id);
    }, [toast]);

    const byId = (id) => PRODUCTS.find((p) => p.id === id);
    const open = openId && byId(openId);
    const total = cart.reduce((s, id) => s + byId(id).price, 0);
    const shipping = total === 0 || total >= 499 ? 0 : 49;
    const add = (id) => { setCart([...cart, id]); setToast('Added to cart'); };
    const placeOrder = () => {
        setOrders([{ id: `KW${1043 + orders.length}`, items: cart, date: 'Today', step: pay === 'UPI' ? 1 : 0 }, ...orders]);
        setCart([]);
        setTab('orders');
        setToast(pay === 'UPI' ? 'Order placed and paid' : 'Order placed, confirm on WhatsApp');
    };
    const reorder = (o) => { setCart([...cart, ...o.items]); setTab('cart'); setToast('Added again to cart'); };
    const go = (t) => { setOpenId(null); setTab(t); };

    const card = { border: `1px solid ${LINE}`, borderRadius: 16, background: '#fff' };
    const Title = ({ children }) => <h3 className="text-xl font-bold mb-3" style={{ color: INK, fontFamily: 'Georgia, serif' }}>{children}</h3>;
    const tabs = [['shop', Home, 'Shop'], ['cart', ShoppingBag, 'Cart'], ['orders', Package, 'Orders'], ['me', User, 'Account']];

    let screen;
    if (open) {
        screen = (
            <>
                <button onClick={() => setOpenId(null)} className="flex items-center gap-1.5 text-sm font-semibold py-2" style={{ color: BROWN }}><ArrowLeft className="w-4 h-4" /> Back</button>
                <Pack p={open} big />
                <p className="text-lg font-bold mt-3" style={{ color: INK }}>{open.name}</p>
                <p className="text-xs" style={{ color: MUTED }}>{open.size}</p>
                <p className="text-2xl font-bold mt-2" style={{ color: BROWN }}>{rupees(open.price)}</p>
                <p className="text-sm mt-2 leading-snug" style={{ color: MUTED }}>{open.note}</p>
                <div className="flex flex-wrap gap-1.5 mt-3">{open.skin.map((s) => <span key={s} className="text-[11px] font-semibold px-2 py-1" style={{ background: CREAM, border: `1px solid ${LINE}`, borderRadius: 999 }}>{s} skin</span>)}</div>
                <button onClick={() => add(open.id)} className="w-full mt-4 py-3 font-bold text-white" style={{ background: BROWN, borderRadius: 14 }}>Add to cart · {rupees(open.price)}</button>
                <p className="text-[11px] mt-2 text-center" style={{ color: MUTED }}>Demo brand. Prices are made up.</p>
            </>
        );
    } else if (tab === 'shop') {
        screen = (
            <>
                <p className="text-sm mt-2" style={{ color: MUTED }}>Hi Ishita</p>
                <Title>Skincare for Indian weather</Title>
                <div className="p-3 mb-3 text-sm" style={{ background: SAFFRON, color: '#fff', borderRadius: 14 }}><b>Free shipping</b> on orders above ₹499</div>
                <div className="grid grid-cols-2 gap-2.5">
                    {PRODUCTS.map((p) => (
                        <button key={p.id} onClick={() => setOpenId(p.id)} className="text-left p-2" style={card}>
                            <Pack p={p} />
                            <span className="block text-[13px] font-semibold leading-tight mt-2" style={{ color: INK }}>{p.name}</span>
                            <span className="block text-sm font-bold mt-1" style={{ color: BROWN }}>{rupees(p.price)}</span>
                        </button>
                    ))}
                </div>
            </>
        );
    } else if (tab === 'cart') {
        screen = (
            <>
                <div className="mt-2" /><Title>Your cart</Title>
                {cart.length === 0 ? <p className="text-sm text-center py-10" style={{ color: MUTED }}>Your cart is empty. Open a product and add it.</p> : (
                    <>
                        {cart.map((id, i) => (
                            <div key={i} className="p-2.5 mb-2 flex items-center gap-3" style={card}>
                                <img src={byId(id).img} alt="" className="w-11 h-11 shrink-0 object-contain" style={{ background: CREAM, borderRadius: 10 }} />
                                <span className="flex-1 text-sm font-semibold leading-tight">{byId(id).name}</span>
                                <span className="text-sm font-bold" style={{ color: BROWN }}>{rupees(byId(id).price)}</span>
                            </div>
                        ))}
                        <p className="font-semibold text-sm mt-4 mb-2">Pay with</p>
                        <div className="grid grid-cols-2 gap-2 mb-3">
                            {['UPI', 'Cash on delivery'].map((m) => <button key={m} onClick={() => setPay(m)} className="py-2.5 text-sm font-semibold" style={{ borderRadius: 12, background: pay === m ? BROWN : '#fff', color: pay === m ? '#fff' : INK, border: `1px solid ${LINE}` }}>{m}</button>)}
                        </div>
                        <div className="p-3 text-sm" style={card}>
                            <p className="flex justify-between"><span style={{ color: MUTED }}>Items</span><span>{rupees(total)}</span></p>
                            <p className="flex justify-between"><span style={{ color: MUTED }}>Shipping</span><span>{shipping ? rupees(shipping) : 'Free'}</span></p>
                            <p className="flex justify-between font-bold mt-1 pt-1" style={{ borderTop: `1px solid ${LINE}` }}><span>Total</span><span>{rupees(total + shipping)}</span></p>
                        </div>
                        <button onClick={placeOrder} className="w-full mt-3 py-3 font-bold text-white" style={{ background: BROWN, borderRadius: 14 }}>Place order</button>
                    </>
                )}
            </>
        );
    } else if (tab === 'orders') {
        screen = (
            <>
                <div className="mt-2" /><Title>Your orders</Title>
                {orders.map((o) => (
                    <div key={o.id} className="p-3 mb-3" style={card}>
                        <p className="flex justify-between text-sm"><b>#{o.id}</b><span style={{ color: MUTED }}>{o.date}</span></p>
                        <p className="text-xs mt-0.5 mb-3" style={{ color: MUTED }}>{o.items.map((id) => byId(id).name).join(', ')}</p>
                        <ol className="flex flex-col gap-1.5">
                            {TRACK.map((t, i) => (
                                <li key={t} className="flex items-center gap-2 text-xs" style={{ color: i <= o.step ? INK : MUTED, opacity: i <= o.step ? 1 : 0.5 }}>
                                    <span className="w-4 h-4 flex items-center justify-center shrink-0" style={{ borderRadius: 999, background: i <= o.step ? SAFFRON : LINE }}>{i <= o.step && <Check className="w-2.5 h-2.5 text-white" strokeWidth={3} />}</span>
                                    {i === 0 && o.step === 0 ? 'Ordered · reply YES on WhatsApp to confirm' : t}
                                </li>
                            ))}
                        </ol>
                        {o.step === 4 && <button onClick={() => reorder(o)} className="mt-3 w-full py-2 text-sm font-semibold flex items-center justify-center gap-2" style={{ borderRadius: 12, border: `1.5px solid ${BROWN}`, color: BROWN }}><RefreshCw className="w-3.5 h-3.5" /> Reorder</button>}
                    </div>
                ))}
            </>
        );
    } else {
        screen = (
            <>
                <div className="mt-2" /><Title>Account</Title>
                {[['Saved address', 'Flat 12, Koregaon Park, Pune'], ['Skin type', 'Combination'], ['Reorder reminders', 'On, by WhatsApp'], ['Kesar points', '120 points']].map(([k, v]) => (
                    <div key={k} className="p-3 mb-2" style={card}><span className="block text-xs" style={{ color: MUTED }}>{k}</span><b className="text-sm">{v}</b></div>
                ))}
                <p className="text-[11px] mt-2" style={{ color: MUTED }}>Sample data for the demo.</p>
            </>
        );
    }

    return (
        <div className="mx-auto w-[340px] max-w-full p-3 shadow-2xl" style={{ background: '#111', borderRadius: 42 }}>
            <div className="relative overflow-hidden flex flex-col h-[680px]" style={{ background: CREAM, borderRadius: 32, color: INK, fontFamily: 'Outfit, sans-serif' }}>
                <div className="flex items-center justify-between px-6 pt-3 pb-1 text-xs font-semibold shrink-0"><span>9:41</span><span className="w-20 h-5 rounded-full" style={{ background: '#111' }} /><span>5G</span></div>
                <div className="flex-1 overflow-y-auto px-4 pb-4" data-lenis-prevent>{screen}</div>
                {toast && <div className="absolute left-1/2 -translate-x-1/2 bottom-20 flex items-center gap-2 text-white text-sm font-semibold px-4 py-2 whitespace-nowrap" style={{ background: INK, borderRadius: 999 }}><Check className="w-4 h-4" style={{ color: SAFFRON }} /> {toast}</div>}
                <div className="shrink-0 flex bg-white pt-2 pb-3" style={{ borderTop: `1px solid ${LINE}` }}>
                    {tabs.map(([key, Icon, label]) => {
                        const on = !open && tab === key;
                        return (
                            <button key={key} onClick={() => go(key)} className="flex-1 flex flex-col items-center gap-0.5 text-[11px] font-semibold relative" style={{ color: on ? BROWN : MUTED }}>
                                <Icon className="w-5 h-5" />
                                {label}
                                {key === 'cart' && cart.length > 0 && <span className="absolute top-0 right-[28%] w-4 h-4 text-[10px] text-white flex items-center justify-center" style={{ background: SAFFRON, borderRadius: 999 }}>{cart.length}</span>}
                            </button>
                        );
                    })}
                </div>
            </div>
        </div>
    );
}
