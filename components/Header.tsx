
import React, { useState, useEffect } from 'react';
import { SITE_NAME, NAV_ITEMS } from '../constants.ts';

const Header: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  return (
    <header className={`fixed w-full z-50 transition-all duration-300 ${scrolled ? 'bg-white py-2 shadow-xl' : 'bg-white py-6'}`}>
      <div className="container mx-auto px-6 flex justify-between items-center">
        <a href="#" className="text-2xl font-black tracking-tighter flex items-center space-x-2">
          <span className="text-brand-red">NO BOAT</span>
          <span className="text-black">NO VOTE</span>
        </a>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center space-x-10">
          {NAV_ITEMS.map((item) => (
            <a 
              key={item.href} 
              href={item.href} 
              className="text-sm font-black text-black hover:text-brand-red transition-colors uppercase tracking-widest"
            >
              {item.label}
            </a>
          ))}
          <a href="#action" className="bg-brand-red text-white px-6 py-2 text-sm font-black uppercase tracking-widest hover:bg-black transition-all">
            Join Us
          </a>
        </nav>

        {/* Mobile Toggle */}
        <button className="lg:hidden text-black text-2xl" onClick={() => setIsOpen(!isOpen)}>
          <i className={`fas ${isOpen ? 'fa-times' : 'fa-bars'}`}></i>
        </button>
      </div>

      {/* Mobile Nav */}
      <div className={`lg:hidden fixed inset-0 bg-white z-40 transition-transform duration-500 ${isOpen ? 'translate-y-0' : '-translate-y-full'}`}>
        <div className="flex flex-col items-center justify-center h-full space-y-10">
          {NAV_ITEMS.map((item) => (
            <a 
              key={item.href} 
              href={item.href} 
              className="text-3xl font-black text-black uppercase tracking-widest"
              onClick={() => setIsOpen(false)}
            >
              {item.label}
            </a>
          ))}
          <a 
            href="#action" 
            className="bg-brand-red text-white px-10 py-4 text-xl font-black uppercase tracking-widest"
            onClick={() => setIsOpen(false)}
          >
            Take Action
          </a>
        </div>
      </div>
    </header>
  );
};

export default Header;
