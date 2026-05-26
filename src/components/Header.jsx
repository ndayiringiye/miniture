import { useState, useRef, useEffect } from 'react';
import { Link } from 'react-router-dom';

// ── Icons (inline SVG, pixel-matched to Miniture originals) ──────────────────

const IconSearch = () => (
  <svg width="17" height="17" viewBox="0 0 16 16" fill="none">
    <path d="M15.75 14.72L11.56 10.53C12.47 9.44 12.97 8.03 12.97 6.5 12.97 2.94 10.03 0 6.47 0 2.88 0 0 2.94 0 6.5 0 10.09 2.91 13 6.47 13c1.5 0 2.91-.5 4.03-1.41l4.19 4.19c.15.16.34.22.56.22.19 0 .37-.06.5-.22.31-.28.31-.75 0-1.06ZM1.5 6.5C1.5 3.75 3.72 1.5 6.5 1.5S11.5 3.75 11.5 6.5 9.25 11.5 6.5 11.5 1.5 9.28 1.5 6.5Z" fill="currentColor"/>
  </svg>
);

const IconUser = () => (
  <svg width="17" height="17" viewBox="0 0 16 16" fill="none">
    <path d="M8 9c2.49 0 4.5-2.01 4.5-4.5S10.49 0 8 0 3.5 2.01 3.5 4.5 5.52 9 8 9Zm0-7.5C9.65 1.5 11 2.85 11 4.5S9.65 7.5 8 7.5 5 6.15 5 4.5 6.35 1.5 8 1.5ZM10.97 10H5C2.24 10 0 12.24 0 15c0 .55.45 1 .97 1H15c.55 0 .97-.45.97-1 .03-2.76-2.21-5-4.97-5Zm-9.43 4.5C1.78 12.81 3.24 11.5 5 11.5h5.97c1.76 0 3.22 1.31 3.46 3H1.54Z" fill="currentColor"/>
  </svg>
);

const IconBag = () => (
  <svg width="16" height="19" viewBox="0 0 16 19" fill="none">
    <path d="M14.375 18H1.625V5.25h12.75V18Z" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    <path d="M5 7.5V4.5C5 2.85 6.35 1.5 8 1.5S11 2.85 11 4.5v3" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
  </svg>
);

const IconChevron = () => (
  <svg width="10" height="7" viewBox="0 0 10 7" fill="none" stroke="currentColor">
    <path strokeLinecap="round" strokeLinejoin="round" d="m1 1 4 4 4-4"/>
  </svg>
);

// Hamburger matching Miniture's offset lines (M3 6H21 M3 12H11 M3 18H16)
const IconMenu = () => (
  <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path strokeLinecap="round" d="M3 6H21M3 12H11M3 18H16"/>
  </svg>
);

const IconX = () => (
  <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor">
    <path strokeLinecap="round" d="M18 6 6 18M6 6l12 12"/>
  </svg>
);

// ── Dropdown items config ────────────────────────────────────────────────────

const NAV_ITEMS = [
  {
    label: 'Home',
    dropdown: [
      { label: 'Home v1 — Modern Elegance', to: '/' },
      { label: 'Home v2 — Rustic Comfort',  to: '/' },
      { label: 'Home v3 — Minimalist Chic', to: '/' },
    ],
  },
  {
    label: 'Catalog',
    dropdown: [
      { label: 'All Products',  to: '/catalog' },
      { label: 'Living Room',   to: '/catalog/living-room' },
      { label: 'Bedroom',       to: '/catalog/bedroom' },
      { label: 'Dining',        to: '/catalog/dining' },
    ],
  },
  {
    label: 'Pages',
    dropdown: [
      { label: 'About Us',    to: '/about' },
      { label: 'FAQs',        to: '/faqs' },
      { label: 'Contact Us',  to: '/contact' },
    ],
  },
  { label: 'Blog',    to: '/blog' },
  { label: 'Contact', to: '/contact' },
];

// ── Dropdown component ───────────────────────────────────────────────────────

const Dropdown = ({ items, open }) => (
  <div
    className={`
      absolute top-full left-0 mt-2 min-w-[220px] bg-white rounded-xl
      border border-gray-100 py-2 z-50
      transition-all duration-200 origin-top
      ${open ? 'opacity-100 scale-y-100 pointer-events-auto' : 'opacity-0 scale-y-95 pointer-events-none'}
    `}
    style={{ boxShadow: '0 8px 24px rgba(0,0,0,0.08)' }}
  >
    {items.map((item) => (
      <Link
        key={item.label}
        to={item.to}
        className="block px-5 py-2 text-sm text-gray-800 hover:text-gray-500 transition-colors whitespace-nowrap"
      >
        {item.label}
      </Link>
    ))}
  </div>
);

// ── Main Header ──────────────────────────────────────────────────────────────

const Header = () => {
  const [mobileOpen, setMobileOpen]   = useState(false);
  const [activeNav,  setActiveNav]    = useState(null);
  const [mobileExp,  setMobileExp]    = useState(null); // expanded accordion in mobile
  const headerRef = useRef(null);

  // Close desktop dropdown when clicking outside
  useEffect(() => {
    const handler = (e) => {
      if (headerRef.current && !headerRef.current.contains(e.target)) {
        setActiveNav(null);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  return (
    <header ref={headerRef} className="bg-white sticky top-0 z-50 border-b border-gray-100">

      {/* ── Desktop & Mobile bar ─────────────────────────── */}
      <div className="max-w-[1400px] mx-auto px-6 lg:px-10 h-[72px] flex items-center justify-between">

        {/* LEFT — hamburger (mobile) / logo (desktop) */}
        <div className="flex items-center">
          {/* Mobile: hamburger */}
          <button
            className="lg:hidden p-1 text-gray-900 hover:text-gray-500 transition-colors"
            onClick={() => { setMobileOpen(!mobileOpen); setMobileExp(null); }}
            aria-label="Open menu"
          >
            {mobileOpen ? <IconX /> : <IconMenu />}
          </button>

          {/* Desktop: logo */}
          <Link
            to="/"
            className="hidden lg:block text-[1.4rem] font-semibold tracking-[-0.04em] text-gray-950"
            style={{ fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif", fontWeight: 600 }}
          >
            miniture
          </Link>
        </div>

        {/* CENTER — logo (mobile) / nav (desktop) */}
        <div className="flex-1 flex items-center justify-center">

          {/* Mobile: centered logo */}
          <Link
            to="/"
            className="lg:hidden text-[1.35rem] font-semibold tracking-[-0.04em] text-gray-950"
            style={{ fontFamily: "'DM Sans', 'Helvetica Neue', sans-serif", fontWeight: 600 }}
          >
            miniture
          </Link>

          {/* Desktop: nav */}
          <nav className="hidden lg:flex items-center gap-7">
            {NAV_ITEMS.map((item) => (
              <div key={item.label} className="relative">
                {item.dropdown ? (
                  <button
                    className={`
                      flex items-center gap-1.5 text-[0.875rem] font-medium transition-colors
                      ${activeNav === item.label ? 'text-gray-500' : 'text-gray-900 hover:text-gray-500'}
                    `}
                    onMouseEnter={() => setActiveNav(item.label)}
                    onMouseLeave={() => setActiveNav(null)}
                    onClick={() => setActiveNav(activeNav === item.label ? null : item.label)}
                  >
                    {item.label}
                    <span
                      className="transition-transform duration-200"
                      style={{ transform: activeNav === item.label ? 'rotate(180deg)' : 'rotate(0deg)' }}
                    >
                      <IconChevron />
                    </span>
                  </button>
                ) : (
                  <Link
                    to={item.to}
                    className="text-[0.875rem] font-medium text-gray-900 hover:text-gray-500 transition-colors"
                  >
                    {item.label}
                  </Link>
                )}

                {item.dropdown && (
                  <div
                    onMouseEnter={() => setActiveNav(item.label)}
                    onMouseLeave={() => setActiveNav(null)}
                  >
                    <Dropdown items={item.dropdown} open={activeNav === item.label} />
                  </div>
                )}
              </div>
            ))}
          </nav>
        </div>

        {/* RIGHT — icons */}
        <div className="flex items-center gap-1">
          <button className="p-2 text-gray-900 hover:text-gray-500 transition-colors" aria-label="Search">
            <IconSearch />
          </button>

          {/* Account — desktop only */}
          <button className="hidden lg:flex p-2 text-gray-900 hover:text-gray-500 transition-colors" aria-label="Account">
            <IconUser />
          </button>

          {/* Cart */}
          <button className="p-2 text-gray-900 hover:text-gray-500 transition-colors relative" aria-label="Cart">
            <IconBag />
            <span
              className="absolute top-0 left-5 bg-gray-900 text-white rounded-full flex items-center justify-center"
              style={{ width: 14, height: 14, fontSize: 9, lineHeight: 1 }}
            >
              0
            </span>
          </button>
        </div>
      </div>

      {/* ── Mobile drawer ────────────────────────────────── */}
      <div
        className={`
          lg:hidden bg-white border-t border-gray-100 overflow-hidden
          transition-all duration-300 ease-in-out
          ${mobileOpen ? 'max-h-[600px] opacity-100' : 'max-h-0 opacity-0'}
        `}
      >
        <nav className="px-6 py-4 flex flex-col">
          {NAV_ITEMS.map((item) => (
            <div key={item.label} className="border-b border-gray-100 last:border-0">
              {item.dropdown ? (
                <>
                  <button
                    className="w-full flex items-center justify-between py-3.5 text-sm font-medium text-gray-900 hover:text-gray-500 transition-colors"
                    onClick={() => setMobileExp(mobileExp === item.label ? null : item.label)}
                  >
                    {item.label}
                    <span
                      className="transition-transform duration-200"
                      style={{ transform: mobileExp === item.label ? 'rotate(180deg)' : 'rotate(0deg)' }}
                    >
                      <IconChevron />
                    </span>
                  </button>
                  <div
                    className={`overflow-hidden transition-all duration-200 ${mobileExp === item.label ? 'max-h-60' : 'max-h-0'}`}
                  >
                    <div className="pb-2 flex flex-col gap-1 pl-3">
                      {item.dropdown.map((sub) => (
                        <Link
                          key={sub.label}
                          to={sub.to}
                          className="py-2 text-sm text-gray-600 hover:text-gray-900 transition-colors"
                          onClick={() => setMobileOpen(false)}
                        >
                          {sub.label}
                        </Link>
                      ))}
                    </div>
                  </div>
                </>
              ) : (
                <Link
                  to={item.to}
                  className="block py-3.5 text-sm font-medium text-gray-900 hover:text-gray-500 transition-colors"
                  onClick={() => setMobileOpen(false)}
                >
                  {item.label}
                </Link>
              )}
            </div>
          ))}
        </nav>
      </div>
    </header>
  );
};

export default Header;