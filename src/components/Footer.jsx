import { Link } from 'react-router-dom';
import { FiFacebook, FiTwitter, FiInstagram, FiYoutube, FiArrowRight } from 'react-icons/fi';

// Footer — matches Miniture: dark bg, Our Story + Quick Links + Information + Newsletter
const Footer = () => {
  const socials = [
    { icon: <FiFacebook className="w-4 h-4" />, href: '#', label: 'Facebook' },
    { icon: <FiTwitter className="w-4 h-4" />,  href: '#', label: 'Twitter' },
    { icon: <FiInstagram className="w-4 h-4" />,href: '#', label: 'Instagram' },
    { icon: <FiYoutube className="w-4 h-4" />,  href: '#', label: 'YouTube' },
  ];

  return (
    <footer className="bg-[#181818] text-white">
      {/* Main footer */}
      <div className="max-w-[1400px] mx-auto px-5 lg:px-12 py-[90px]">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_1fr_1fr_1.4fr] gap-10 lg:gap-12">

          {/* Our Story */}
          <div>
            <h3 className="text-base font-medium mb-5">Our story</h3>
            <p className="text-sm text-gray-400 leading-relaxed mb-6">
              Miniture is one of the biggest international fashion companies, one of the world's largest distribution groups.
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="w-8 h-8 rounded-full border border-gray-700 flex items-center justify-center hover:border-primary hover:text-primary transition"
                >
                  {icon}
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-base font-medium mb-5">Quick links</h3>
            <ul className="flex flex-col gap-3">
              {[
                { label: 'Accent Chairs',   to: '/catalog' },
                { label: 'Dining Chair',    to: '/catalog' },
                { label: 'Dining Room',     to: '/catalog' },
                { label: "Kid's Furniture", to: '/catalog' },
              ].map(({ label, to }) => (
                <li key={label}>
                  <Link to={to} className="text-sm text-gray-400 hover:text-white transition">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Information */}
          <div>
            <h3 className="text-base font-medium mb-5">Information</h3>
            <ul className="flex flex-col gap-3">
              {[
                { label: 'Privacy policy',   to: '/about' },
                { label: 'Refund policy',    to: '/about' },
                { label: 'Shipping & Return',to: '/about' },
                { label: 'Term & conditions',to: '/about' },
              ].map(({ label, to }) => (
                <li key={label}>
                  <Link to={to} className="text-sm text-gray-400 hover:text-white transition">
                    {label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="text-xl font-medium mb-5">Let's get in touch</h3>
            <form className="relative mb-4">
              <input
                type="email"
                placeholder="Enter your email"
                className="w-full bg-[#2a2a2a] text-white placeholder-gray-500 text-sm px-5 py-3.5 pr-14 rounded-full focus:outline-none focus:ring-2 focus:ring-primary"
              />
              <button
                type="submit"
                className="absolute right-1.5 top-1/2 -translate-y-1/2 w-9 h-9 bg-primary rounded-full flex items-center justify-center hover:bg-opacity-90 transition"
                aria-label="Subscribe"
              >
                <FiArrowRight className="w-4 h-4 text-white" />
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Copyright bar */}
      <div className="border-t border-gray-800">
        <div className="max-w-[1400px] mx-auto px-5 lg:px-12 py-5 flex flex-col lg:flex-row items-center justify-between gap-3 text-sm text-gray-500">
          <p>2026 Miniture. Powered by React</p>
          <div className="flex items-center gap-4">
            <span>English</span>
            <span>United States (USD $)</span>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
