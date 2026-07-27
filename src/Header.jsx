import React, { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { FaBars, FaTimes } from "react-icons/fa";

const navLinks = [
  { label: "About Us", to: "/about" },
  { label: "Services", to: "/services" },
  { label: "Contact", to: "/contact" },
];

const Header = () => {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 10);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header
      className={`relative flex justify-between items-center gap-4 py-4 px-6 bg-white transition-shadow duration-200 ${
        scrolled ? 'shadow-md' : 'shadow-sm'
      }`}
    >
      <Link to={"/"} className="shrink-0 opacity-90 hover:opacity-100 transition-opacity duration-200">
        <img src='src/assets/logo.png' width={"140px"} alt="Taapmaan logo" />
      </Link>

      {/* Desktop nav */}
      <ul className='hidden md:flex gap-8 items-center'>
        {navLinks.map(({ label, to }) => (
          <li key={label}>
            <Link
              to={to}
              className="relative text-slate-700 font-medium hover:text-primary transition-colors duration-200 after:content-[''] after:absolute after:left-0 after:-bottom-1 after:h-0.5 after:w-0 after:bg-primary hover:after:w-full after:transition-all after:duration-200"
            >
              {label}
            </Link>
          </li>
        ))}
        <li>
          <Link
            to={"/get-quote"}
            className='bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-full font-semibold shadow-sm hover:shadow-md transition-all duration-200 hover:-translate-y-0.5 inline-block'
          >
            Login
          </Link>
        </li>
      </ul>

      {/* Mobile menu toggle */}
      <button
        onClick={() => setMenuOpen(!menuOpen)}
        aria-label={menuOpen ? "Close menu" : "Open menu"}
        aria-expanded={menuOpen}
        className="md:hidden flex items-center justify-center w-10 h-10 rounded-lg text-primary hover:bg-slate-100 transition-colors duration-200"
      >
        {menuOpen ? <FaTimes size={20} /> : <FaBars size={20} />}
      </button>

      {/* Mobile menu panel */}
      <div
        className={`md:hidden absolute top-full left-0 right-0 bg-white border-t border-slate-100 shadow-lg overflow-hidden transition-all duration-300 ${
          menuOpen ? 'max-h-96 opacity-100' : 'max-h-0 opacity-0 pointer-events-none'
        }`}
      >
        <ul className="flex flex-col gap-1 px-6 py-4">
          {navLinks.map(({ label, to }) => (
            <li key={label}>
              <Link
                to={to}
                onClick={() => setMenuOpen(false)}
                className="block py-2.5 text-slate-700 font-medium hover:text-primary transition-colors duration-200"
              >
                {label}
              </Link>
            </li>
          ))}
          <li className="pt-2">
            <Link
              to={"/get-quote"}
              onClick={() => setMenuOpen(false)}
              className='block text-center bg-primary hover:bg-primary/90 text-white px-5 py-2.5 rounded-full font-semibold transition-colors duration-200'
            >
              Login
            </Link>
          </li>
        </ul>
      </div>
    </header>
  )
}

export default Header