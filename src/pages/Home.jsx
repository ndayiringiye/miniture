import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import HeroSlider from '../components/HeroSlider';
import CategoryBanner from '../components/CategoryBanner';
import ProductCard from '../components/ProductCard';

// ─── Data ────────────────────────────────────────────────────────────────────

const TABS = ['Kitchen', 'Living Room', 'Bed Room'];

const PRODUCTS = {
  Kitchen: [
    { id: 1, name: 'Ana Grey Dining Chair',           price: 299.99, image: '/p1.jpg',  image2: '/p1b.jpg', rating: 5 },
    { id: 2, name: 'Natural Wood Dining Chair',        price: 299.99, image: '/p2.jpg',  image2: '/p2b.jpg' },
    { id: 3, name: 'Paolo Black Wood Dining Chair',    price: 139.99, image: '/p3.jpg',  image2: '/p3b.jpg', rating: 5 },
    { id: 4, name: 'Curved Back Dining Chair',         price: 129.99, originalPrice: 159.99, image: '/p4.jpg', image2: '/p4b.jpg', badge: 'Save 19%' },
    { id: 5, name: 'Pali Black Hardwood Dining Chair', price: 139.99, image: '/p5.jpg',  image2: '/p5b.jpg' },
    { id: 6, name: 'Paolo Natural Wood Dining Chair',  price: 299.99, image: '/p6.jpg',  image2: '/p6b.jpg' },
    { id: 7, name: 'Muirfield Sculptural Metal Chair', price: 299.99, image: '/p7.jpg',  image2: '/p7b.jpg' },
    { id: 8, name: 'Wells Renew Vegan Leather Chair',  price: 299.99, image: '/p8.jpg',  image2: '/p8b.jpg' },
  ],
  'Living Room': [
    { id: 9,  name: 'Lounge Deep Chaise Lounge',      price: 299.99, image: '/p9.jpg',  image2: '/p9b.jpg' },
    { id: 10, name: 'Polly Sand Brown Accent Chair',   price: 439.99, image: '/p10.jpg', image2: '/p10b.jpg' },
    { id: 11, name: 'Axis 2-Seat Sofa',                price: 239.99, image: '/p11.jpg', image2: '/p11b.jpg', rating: 5 },
    { id: 12, name: 'Medoc Swivel Chair',               price: 299.99, image: '/p12.jpg', image2: '/p12b.jpg' },
    { id: 13, name: 'Axis 2-Piece Sectional Sofa',     price: 339.99, image: '/p13.jpg', image2: '/p13b.jpg' },
    { id: 14, name: 'Wells Renew Vegan Leather Chair',  price: 299.99, image: '/p8.jpg',  image2: '/p8b.jpg' },
    { id: 15, name: 'Muirfield Sculptural Metal Chair', price: 299.99, image: '/p7.jpg',  image2: '/p7b.jpg' },
    { id: 16, name: 'Lounge Deep Chaise Lounge II',    price: 319.99, image: '/p9.jpg',  image2: '/p9b.jpg' },
  ],
  'Bed Room': [
    { id: 17, name: 'Axis 2-Piece Sectional Sofa',    price: 339.99, image: '/p13.jpg', image2: '/p13b.jpg' },
    { id: 18, name: 'Wells Renew Vegan Leather Chair', price: 299.99, image: '/p8.jpg',  image2: '/p8b.jpg' },
    { id: 19, name: 'Lounge Deep Chaise Lounge',       price: 299.99, image: '/p9.jpg',  image2: '/p9b.jpg' },
    { id: 20, name: 'Polly Sand Brown Accent Chair',   price: 439.99, image: '/p10.jpg', image2: '/p10b.jpg' },
    { id: 21, name: 'Medoc Swivel Chair',               price: 299.99, image: '/p12.jpg', image2: '/p12b.jpg' },
    { id: 22, name: 'Axis 2-Seat Sofa',                price: 239.99, image: '/p11.jpg', image2: '/p11b.jpg', rating: 5 },
    { id: 23, name: 'Paolo Natural Wood Dining Chair', price: 299.99, image: '/p6.jpg',  image2: '/p6b.jpg' },
    { id: 24, name: 'Ana Grey Dining Chair',           price: 299.99, image: '/p1.jpg',  image2: '/p1b.jpg', rating: 5 },
  ],
};

const TOP_SELLERS = [
  { id: 30, name: 'Lounge Deep Chaise Lounge',      price: 299.99, image: '/p9.jpg',  image2: '/p9b.jpg' },
  { id: 31, name: 'Polly Sand Brown Accent Chair',  price: 439.99, image: '/p10.jpg', image2: '/p10b.jpg' },
  { id: 32, name: 'Axis 2-Seat Sofa',               price: 239.99, image: '/p11.jpg', image2: '/p11b.jpg', rating: 5 },
  { id: 33, name: 'Medoc Swivel Chair',              price: 299.99, image: '/p12.jpg', image2: '/p12b.jpg' },
  { id: 34, name: 'Axis 2-Piece Sectional Sofa',    price: 339.99, image: '/p13.jpg', image2: '/p13b.jpg' },
];

// ─── Countdown Timer ─────────────────────────────────────────────────────────

const useCountdown = (target) => {
  const calc = () => {
    const diff = new Date(target) - new Date();
    if (diff <= 0) return { d: 0, h: 0, m: 0, s: 0 };
    return {
      d: Math.floor(diff / 86400000),
      h: Math.floor((diff % 86400000) / 3600000),
      m: Math.floor((diff % 3600000) / 60000),
      s: Math.floor((diff % 60000) / 1000),
    };
  };
  const [time, setTime] = useState(calc);
  useEffect(() => {
    const id = setInterval(() => setTime(calc()), 1000);
    return () => clearInterval(id);
  }, []);
  return time;
};

const CountdownItem = ({ value, label }) => (
  <div className="flex flex-col items-center min-w-[60px]">
    <span className="text-3xl lg:text-4xl font-semibold leading-none tabular-nums">
      {String(value).padStart(2, '0')}
    </span>
    <span className="text-xs text-gray-500 mt-1 uppercase tracking-widest">{label}</span>
  </div>
);

// ─── Features Bar ─────────────────────────────────────────────────────────────

const FEATURES = [
  {
    title: 'Free Shipping',
    text: 'Free Shipping for orders',
    icon: (
      <svg viewBox="0 0 24 22" fill="currentColor" className="w-6 h-6">
        <path d="M5.75 10a.75.75 0 000 1.5h3a.75.75 0 000-1.5h-3zm0 5a.75.75 0 000 1.5H6.75a.75.75 0 000-1.5H5.75zM17.75 4c.344 0 .644.234.728.568l.915 3.665L23.085 10.08A.75.75 0 0123.5 10.75v6a.75.75 0 01-.75.75H17.58a.75.75 0 010-1.5H22v-4.787l-3.585-1.792a.75.75 0 01-.427-.832L17.165 5.5H10.5V16h1.421a.75.75 0 010 1.5H9.75A.75.75 0 019 16.75V4.75A.75.75 0 019.75 4h8zm-3 13.75a2.25 2.25 0 11-4.5 0 2.25 2.25 0 014.5 0z" />
      </svg>
    ),
  },
  {
    title: 'Money Guarantee',
    text: 'Within 30 days',
    icon: (
      <svg viewBox="0 0 20 20" fill="currentColor" className="w-6 h-6">
        <path d="M12 11.75c0-2.071 1.679-3.75 3.75-3.75H18.75a.75.75 0 010 1.5H15.75a2.25 2.25 0 000 4.5H18.75a.75.75 0 010 1.5H15.75A3.75 3.75 0 0112 11.75zM0 16.75V2.75a.75.75 0 011.5 0V16.75A1.25 1.25 0 002.75 18H16.75A1.25 1.25 0 0018 16.75V6.75A1.25 1.25 0 0016.75 5.5H9.75a.75.75 0 010-1.5H16.75A2.75 2.75 0 0119.5 6.75V16.75A2.75 2.75 0 0116.75 19.5H2.75A2.75 2.75 0 010 16.75zM0 2.75A2.75 2.75 0 012.75 0H14.75a.75.75 0 010 1.5H2.75A1.25 1.25 0 001.5 2.75 1.25 1.25 0 002.75 4H9.75a.75.75 0 010 1.5H2.75A2.75 2.75 0 010 2.75z" />
      </svg>
    ),
  },
  {
    title: 'Online Support',
    text: '24 hours a day, 7 days a week',
    icon: (
      <svg viewBox="0 0 24 24" fill="currentColor" className="w-6 h-6">
        <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm0 18a8 8 0 110-16 8 8 0 010 16zm0-12a4 4 0 100 8 4 4 0 000-8z" />
      </svg>
    ),
  },
  {
    title: 'Flexible Payment',
    text: 'Pay with Multiple Credit Cards',
    icon: (
      <svg viewBox="0 0 24 20" fill="currentColor" className="w-6 h-6">
        <path d="M22.75 4a.75.75 0 010 1.5H.75a.75.75 0 010-1.5h22zm0 4a.75.75 0 010 1.5H.75a.75.75 0 010-1.5h22zM22 2.75A.75.75 0 0020.75 2H2.75A.75.75 0 002 2.75v14A.75.75 0 002.75 18h18A.75.75 0 0022 16.75V2.75zM23.5 16.75A2.75 2.75 0 0120.75 19.5H2.75A2.75 2.75 0 010 16.75V2.75A2.75 2.75 0 012.75 0h18A2.75 2.75 0 0123.5 2.75v14zM9.75 13a.75.75 0 010 1.5H4.75a.75.75 0 010-1.5h5zm9 0a.75.75 0 010 1.5H17.75a.75.75 0 010-1.5H18.75z" />
      </svg>
    ),
  },
];

// ─── Home ─────────────────────────────────────────────────────────────────────

const Home = () => {
  const [activeTab, setActiveTab] = useState('Kitchen');
  const [dropdownOpen, setDropdownOpen] = useState(false);
  const countdown = useCountdown('2027-01-01T00:00:00');

  return (
    <div className="bg-white font-outfit">

      {/* ══ 1. HERO HEADING (desktop only) ══════════════════════════════════ */}
      <section className="hidden md:block max-w-[1400px] mx-auto px-5 lg:px-12 pt-[90px] pb-0">
        <div className="flex flex-col gap-2.5">
          {/* Row 1 — chair icon + "Elevate Your Lifestyle" */}
          <div className="flex items-center gap-5">
            <Link
              to="/catalog"
              className="w-12 h-12 rounded-full bg-primary flex items-center justify-center shrink-0 hover:bg-opacity-90 transition-colors"
              aria-label="Shop now"
            >
              <svg viewBox="0 0 28 28" fill="white" className="w-6 h-6">
                <path d="M14 4C8.477 4 4 8.477 4 14s4.477 10 10 10 10-4.477 10-10S19.523 4 14 4z" />
              </svg>
            </Link>
            <h2 className="text-[clamp(1.7rem,4vw,3.5rem)] font-semibold leading-none tracking-tight">
              Elevate Your Lifestyle
            </h2>
          </div>
          {/* Row 2 */}
          <h2 className="text-[clamp(1.7rem,4vw,3.5rem)] font-semibold leading-none tracking-tight">
            with Our Furniture
          </h2>
          {/* Row 3 — "Creations" + Shop Now */}
          <div className="flex items-center gap-5">
            <h2 className="text-[clamp(1.7rem,4vw,3.5rem)] font-semibold leading-none tracking-tight">
              Creations
            </h2>
            <Link
              to="/catalog"
              className="bg-primary text-white px-6 py-3 rounded-full text-sm font-medium hover:bg-opacity-90 transition-colors shrink-0"
            >
              Shop now
            </Link>
          </div>
        </div>
      </section>

      {/* ══ 2. HERO SLIDER ══════════════════════════════════════════════════ */}
      <section className="max-w-[1400px] mx-auto px-5 lg:px-12 pt-2.5">
        <HeroSlider />
      </section>

      {/* ══ 3. CATEGORY BANNERS ═════════════════════════════════════════════ */}
      <section className="max-w-[1400px] mx-auto px-5 lg:px-12 pt-2.5">
        <CategoryBanner />
      </section>

      {/* ══ 4. FEATURED COLLECTIONS (tabbed) — color-scheme-3 bg ═══════════ */}
      <section className="mt-[90px] bg-[#f9f9f9]">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12 py-[90px]">

          {/* Tab header — "You are in [dropdown]" */}
          <div className="relative flex justify-center items-center gap-3 mb-10 lg:mb-16 flex-wrap">
            <span className="text-2xl lg:text-4xl font-medium text-gray-900/40 whitespace-nowrap">
              You are in
            </span>

            {/* Dropdown trigger */}
            <div className="relative">
              <button
                onClick={() => setDropdownOpen(!dropdownOpen)}
                className="inline-flex items-center gap-2 text-2xl lg:text-4xl font-medium cursor-pointer bg-transparent border-0 border-b-2 border-primary pb-1"
                aria-haspopup="listbox"
                aria-expanded={dropdownOpen}
              >
                <span>{activeTab}</span>
                <svg
                  viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"
                  strokeLinecap="round" strokeLinejoin="round"
                  className={`w-4 h-4 shrink-0 transition-transform duration-200 ${dropdownOpen ? 'rotate-180' : ''}`}
                >
                  <polyline points="6 9 12 15 18 9" />
                </svg>
              </button>

              {/* Dropdown menu */}
              {dropdownOpen && (
                <div
                  className="absolute top-[calc(100%+10px)] right-0 z-50 min-w-[220px] rounded-[20px] py-4 shadow-[0_20px_60px_rgba(0,0,0,0.25)] bg-[#181818]"
                  role="listbox"
                >
                  {TABS.map((tab) => (
                    <button
                      key={tab}
                      onClick={() => { setActiveTab(tab); setDropdownOpen(false); }}
                      className={`flex items-center justify-between w-full px-6 py-2.5 text-xl font-medium text-white text-left whitespace-nowrap hover:opacity-65 transition-opacity duration-150 ${
                        activeTab === tab ? 'opacity-40 pointer-events-none' : ''
                      }`}
                      role="option"
                      aria-selected={activeTab === tab}
                    >
                      {tab}
                      {activeTab === tab && (
                        <span className="w-2 h-2 rounded-full bg-primary inline-block ml-3 shrink-0" />
                      )}
                    </button>
                  ))}
                </div>
              )}
            </div>
          </div>

          {/* Product grid — 4 cols desktop, 2 mobile */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 lg:gap-6">
            {(PRODUCTS[activeTab] || []).map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>

          {/* Shop all button */}
          <div className="text-center mt-10">
            <Link
              to="/catalog"
              className="inline-block border border-gray-900 text-gray-900 px-8 py-3 rounded-full text-sm font-medium hover:bg-gray-900 hover:text-white transition-colors duration-200"
            >
              Shop all products
            </Link>
          </div>
        </div>
      </section>

      {/* ══ 5. IMAGE WITH TEXT + COUNTDOWN (sale section) ═══════════════════ */}
      <section className="max-w-[1400px] mx-auto px-5 lg:px-12 py-[90px]">
        <div className="flex flex-col lg:flex-row lg:gap-8 overflow-hidden">

          {/* Left — image with rounded content labels */}
          <div className="relative grow shrink-0 lg:w-[55%] rounded-[20px] overflow-hidden">
            <img
              src="/sale-banner.jpg"
              alt="Up to 30% off The Living Room Event"
              className="w-full h-full object-cover"
              style={{ aspectRatio: '1260/1490' }}
            />
            {/* Play button */}
            <button className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-16 h-16 rounded-full bg-white/90 hover:bg-white flex items-center justify-center shadow-lg transition-transform duration-200 hover:scale-110 z-10">
              <svg width="18" height="20" viewBox="0 0 23 26" fill="none">
                <path d="M0.498 0.135C0.806-.044 1.187-.045 1.496.132L22.496 12.132C22.808 12.31 23 12.641 23 13C23 13.359 22.808 13.69 22.496 13.868L1.496 25.868C1.187 26.045.806 26.044.498 25.865.19 25.686 0 25.357 0 25V1C0 .644.19.314.498.135ZM2 23.277L19.984 13 2 2.723V23.277Z" fill="currentColor" />
              </svg>
            </button>
            {/* Bottom labels */}
            <div className="absolute bottom-0 left-0 right-0 z-10 p-4 lg:p-6">
              <div className="bg-white rounded-tr-[16px] rounded-tl-[16px] px-5 py-2.5 w-fit">
                <p className="text-xs uppercase tracking-widest text-gray-500 opacity-80">Top deal today</p>
              </div>
              <div className="bg-white rounded-b-[16px] rounded-tr-[16px] px-5 py-3 w-fit">
                <p className="text-lg font-medium leading-snug">Up to 30% off The Living Room Event</p>
              </div>
            </div>
          </div>

          {/* Right — text + countdown */}
          <div className="flex flex-col justify-center items-center text-center mt-8 lg:mt-0 lg:grow">
            <p className="text-xs uppercase tracking-widest text-gray-500 mb-4">limited time only</p>
            <h2 className="text-[clamp(1.6rem,3.4vw,3rem)] font-medium leading-tight mb-4 max-w-sm">
              The living room event up to 30% off
            </h2>
            <p className="text-base lg:text-lg text-gray-500 leading-normal mb-8 max-w-xs">
              Use this text to share information about your brand with your customers.
            </p>

            {/* Countdown */}
            <div className="flex items-start gap-4 mb-8">
              <CountdownItem value={countdown.d} label="Days" />
              <span className="text-3xl font-semibold text-gray-300 mt-1">:</span>
              <CountdownItem value={countdown.h} label="Hours" />
              <span className="text-3xl font-semibold text-gray-300 mt-1">:</span>
              <CountdownItem value={countdown.m} label="Mins" />
              <span className="text-3xl font-semibold text-gray-300 mt-1">:</span>
              <CountdownItem value={countdown.s} label="Secs" />
            </div>

            <Link
              to="/catalog"
              className="bg-primary text-white px-8 py-4 rounded-full text-sm font-medium hover:bg-opacity-90 transition-colors"
            >
              Shop the sale
            </Link>
          </div>
        </div>
      </section>

      {/* ══ 6. TOP SELLERS ══════════════════════════════════════════════════ */}
      <section className="max-w-[1400px] mx-auto px-5 lg:px-12 pb-[90px]">
        <h2 className="text-2xl lg:text-4xl font-medium text-center mb-10 lg:mb-14 leading-none">
          Top Sellers
        </h2>
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-4 lg:gap-6">
          {TOP_SELLERS.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      </section>

      {/* ══ 7. COLLECTION BANNERS (2-col) ═══════════════════════════════════ */}
      <section className="max-w-[1400px] mx-auto px-5 lg:px-12 pb-[90px]">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">

          {/* Banner 1 — label top-left */}
          <Link to="/catalog" className="relative group overflow-hidden rounded-[20px] block aspect-[5/7]">
            <img
              src="/collection1.jpg"
              alt="The Personalization Shop"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute top-0 left-0 z-10 pointer-events-none">
              <div className="bg-white rounded-br-[0px] rounded-tr-[16px] rounded-bl-[0px] px-4 py-2">
                <p className="text-xs uppercase tracking-widest text-gray-500 opacity-80">even more special</p>
              </div>
              <div className="bg-white rounded-br-[16px] rounded-tr-[16px] px-4 py-3">
                <h3 className="text-xl font-medium leading-tight">The Personalization Shop</h3>
              </div>
            </div>
          </Link>

          {/* Banner 2 — label bottom-left */}
          <Link to="/catalog" className="relative group overflow-hidden rounded-[20px] block aspect-[5/7]">
            <img
              src="/collection2.jpg"
              alt="New thyme hue from le creuset"
              className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
            />
            <div className="absolute bottom-0 left-0 z-10 pointer-events-none">
              <div className="bg-white rounded-tl-[0px] rounded-tr-[16px] px-4 py-2">
                <p className="text-xs uppercase tracking-widest text-gray-500 opacity-80">CRATE EXCLUSIVE</p>
              </div>
              <div className="bg-white rounded-tr-[16px] rounded-br-[16px] px-4 py-3">
                <h3 className="text-xl font-medium leading-tight">New thyme hue from le creuset</h3>
              </div>
            </div>
          </Link>
        </div>
      </section>

      {/* ══ 8. FEATURES BAR ═════════════════════════════════════════════════ */}
      <section className="max-w-[1400px] mx-auto px-5 lg:px-12 pb-[90px]">
        <div className="grid grid-cols-2 lg:grid-cols-4 divide-x divide-gray-200 border border-gray-200 rounded-[20px] overflow-hidden">
          {FEATURES.map((f) => (
            <div
              key={f.title}
              className="flex flex-col xl:flex-row items-center xl:items-start gap-4 text-center xl:text-left p-6 lg:p-8"
            >
              <div className="w-14 h-14 rounded-full bg-gray-100 flex items-center justify-center shrink-0 text-gray-900">
                {f.icon}
              </div>
              <div>
                <p className="font-medium text-sm leading-tight mb-1">{f.title}</p>
                <p className="text-sm text-gray-500 leading-tight">{f.text}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default Home;
