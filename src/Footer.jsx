import React, { useEffect, useState } from 'react'
import { FaMapMarkerAlt, FaPhoneAlt, FaEnvelope, FaChevronRight, FaArrowUp } from "react-icons/fa";
import { FaWhatsapp, FaYoutube, FaInstagram } from "react-icons/fa";

const usefulLinks = [
  "Term & Conditions",
  "Privacy Policy",
  "Shipment Policy",
  "Cancellation Policy",
  "Return & Refund",
  "Help & FAQs",
];

const socials = [
  { icon: FaWhatsapp, label: "WhatsApp", href: "#" },
  { icon: FaYoutube, label: "YouTube", href: "#" },
  { icon: FaInstagram, label: "Instagram", href: "#" },
];

const Footer = () => {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const handleScroll = () => setShowTop(window.scrollY > 400);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative bg-slate-900">
      <div className="container mx-auto px-6 py-16">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          {/* Brand */}
          <div>
            <h3 className="text-2xl font-extrabold text-white uppercase tracking-tight mb-3">
              Taap<span className="text-secondary">maan</span>
            </h3>
            <p className="text-white/80 leading-relaxed mb-6 max-w-xs">
              Reliable multi-temp warehousing and refrigerated transport, keeping your supply chain cold from dock to doorstep.
            </p>

            <h4 className="text-sm font-bold text-white uppercase tracking-widest mb-3">
              Follow Us
            </h4>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, label, href }) => (
                <a
                  key={label}
                  href={href}
                  aria-label={label}
                  className="flex items-center justify-center w-11 h-11 bg-slate-900 text-white rounded-lg hover:bg-secondary transition-colors duration-200"
                >
                  <Icon size={18} />
                </a>
              ))}
            </div>
          </div>

          {/* Get in touch */}
          <div>
            <h4 className="text-lg font-bold text-white uppercase tracking-tight mb-6">
              Get in Touch
            </h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3 text-white/90">
                <FaMapMarkerAlt className="mt-1 shrink-0 text-secondary" size={16} />
                <span>Sector 16A, SEO 59 lower ground floor</span>
              </li>
              <li className="flex items-center gap-3 text-white/90">
                <FaPhoneAlt className="shrink-0 text-secondary" size={15} />
                <a href="tel:01294065262" className="hover:text-white transition-colors duration-200">
                  0129 406 5262
                </a>
              </li>
              <li className="flex items-center gap-3 text-white/90">
                <FaEnvelope className="shrink-0 text-secondary" size={16} />
                <a href="mailto:taapmaanlive@gmail.com" className="hover:text-white transition-colors duration-200">
                  taapmaanlive@gmail.com
                </a>
              </li>
            </ul>
          </div>

          {/* Useful links */}
          <div>
            <h4 className="text-lg font-bold text-white uppercase tracking-tight mb-6">
              Useful Links
            </h4>
            <ul className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-1 gap-y-3 gap-x-6">
              {usefulLinks.map((link) => (
                <li key={link}>
                  <a
                    href="#"
                    className="group flex items-center gap-2 text-white/90 hover:text-white transition-colors duration-200"
                  >
                    <FaChevronRight className="text-secondary group-hover:translate-x-1 transition-transform duration-200" size={12} />
                    {link}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="border-t border-white/20">
        <div className="container mx-auto px-6 py-5 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-white/70">
          <p>&copy; {new Date().getFullYear()} Taapmaan. All rights reserved.</p>
          <p>Cold Supply Chain, Engineered.</p>
        </div>
      </div>

      {/* Scroll to top */}
      <button
        onClick={scrollToTop}
        aria-label="Scroll to top"
        className={`fixed bottom-6 right-6 z-20 flex items-center justify-center w-11 h-11 bg-secondary text-white rounded-lg shadow-lg hover:bg-secondary/90 transition-all duration-300 ${
          showTop ? 'opacity-100 translate-y-0 pointer-events-auto' : 'opacity-0 translate-y-4 pointer-events-none'
        }`}
      >
        <FaArrowUp size={16} />
      </button>
    </footer>
  )
}

export default Footer