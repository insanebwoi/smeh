import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, Phone, ArrowUpRight, ChevronRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const Header = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const location = useLocation();
  const isHomePage = location.pathname === '/';

  const navLinks = [
    { name: 'Home', path: '/' },
    { name: 'About Us', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Facilities', path: '/departments' },
  ];

  const mobileNavLinks = [
    { name: 'Home', path: '/' },
    { name: 'About', path: '/about' },
    { name: 'Services', path: '/services' },
    { name: 'Facilities', path: '/departments' },
    { name: 'Training', path: '/training' },
    { name: 'Contact', path: '/contact' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsOpen(false);
  }, [location.pathname]);

  const isActive = (path) => location.pathname === path;

  return (
    <>
      <motion.header
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 p-3 sm:p-6 md:p-8 ${isScrolled && !isHomePage ? 'bg-[#0c1829]/95 backdrop-blur-xl shadow-lg' : ''
          }`}
      >
        {/* Hero Style Header - Universal */}
        <div className="flex justify-between items-start">
          {/* Left: Nav Pills (Desktop) / Spacer (Mobile) */}
          <nav className="hidden lg:flex items-center gap-1 glass-dark p-1.5 rounded-full">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.path}
                className={`px-5 py-2.5 rounded-full text-sm font-medium transition-all duration-300 ${isActive(link.path)
                  ? 'bg-white text-[#0c1829] shadow-lg'
                  : 'text-white/80 hover:text-white hover:bg-white/10'
                  }`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
          {/* Mobile Spacer for balance */}
          <div className="lg:hidden w-10 h-10 sm:w-12 sm:h-12" />

          {/* Center: Logo Notch */}
          <Link
            to="/"
            className="absolute top-0 left-1/2 -translate-x-1/2 bg-white rounded-b-2xl sm:rounded-b-3xl shadow-2xl shadow-black/20 px-5 sm:px-10 py-3 sm:py-5 flex flex-col items-center"
          >
            <span className="text-lg sm:text-2xl font-bold font-heading text-[#0c1829] tracking-tight">SMEH</span>
            <div className="flex items-center gap-1 sm:gap-1.5 mt-0.5 sm:mt-1">
              <div className="w-1 sm:w-1.5 h-1 sm:h-1.5 rounded-full bg-[#00a3e0]" />
              <span className="text-[8px] sm:text-[10px] text-gray-400 uppercase tracking-widest">Eye Hospital</span>
            </div>
          </Link>

          {/* Right: Actions (Desktop) */}
          <div className="hidden lg:flex items-center gap-3">
            <div className="glass-dark rounded-full p-1.5 pl-5 flex items-center gap-4">
              <a href="tel:+919746333511" className="text-white/80 text-sm font-medium flex items-center gap-2">
                <Phone size={14} />
                <span className="hidden xl:inline">+91 9746 333511</span>
              </a>
              <Link
                to="/contact"
                className="bg-white text-[#0c1829] px-6 py-2.5 rounded-full text-sm font-semibold hover:scale-105 transition-transform flex items-center gap-2"
              >
                Contact Us
                <ArrowUpRight size={16} />
              </Link>
            </div>
          </div>

          {/* Mobile Menu Button - Icon on right side */}
          <button
            onClick={() => setIsOpen(!isOpen)}
            className="lg:hidden glass-dark rounded-full w-10 h-10 sm:w-12 sm:h-12 flex items-center justify-center text-white"
            aria-label="Toggle menu"
          >
            {isOpen ? <X size={18} /> : <Menu size={18} />}
          </button>
        </div>
      </motion.header>

      {/* Mobile Navigation Overlay */}
      <AnimatePresence>
        {isOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="fixed inset-0 z-40 bg-black/50 backdrop-blur-sm lg:hidden"
              onClick={() => setIsOpen(false)}
            />

            {/* Menu Panel */}
            <motion.div
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 30, stiffness: 300 }}
              className="fixed top-0 right-0 bottom-0 z-50 w-[85%] max-w-[400px] bg-white shadow-2xl lg:hidden"
            >
              <div className="flex flex-col h-full">
                {/* Menu Header */}
                <div className="flex items-center justify-between p-6 border-b border-gray-100">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-[#00a3e0] to-[#4fc3f7] flex items-center justify-center">
                      <span className="text-white font-bold text-sm">S</span>
                    </div>
                    <span className="text-lg font-bold text-gray-900">SMEH</span>
                  </div>
                  <button
                    onClick={() => setIsOpen(false)}
                    className="w-10 h-10 rounded-xl bg-gray-100 flex items-center justify-center text-gray-600 hover:bg-gray-200 transition-colors"
                  >
                    <X size={20} />
                  </button>
                </div>

                {/* Menu Links */}
                <nav className="flex-1 overflow-y-auto py-6">
                  <div className="px-4 space-y-1">
                    {mobileNavLinks.map((link, index) => (
                      <motion.div
                        key={link.name}
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                      >
                        <Link
                          to={link.path}
                          className={`flex items-center justify-between px-4 py-4 rounded-2xl text-lg font-medium transition-all ${isActive(link.path)
                            ? 'bg-[#00a3e0]/10 text-[#00a3e0]'
                            : 'text-gray-700 hover:bg-gray-50'
                            }`}
                        >
                          {link.name}
                          <ChevronRight
                            size={18}
                            className={isActive(link.path) ? 'text-[#00a3e0]' : 'text-gray-400'}
                          />
                        </Link>
                      </motion.div>
                    ))}
                  </div>
                </nav>

                {/* Menu Footer */}
                <div className="p-6 border-t border-gray-100 space-y-4">
                  <a
                    href="tel:+919746333511"
                    className="flex items-center gap-4 p-4 rounded-2xl bg-gray-50 hover:bg-gray-100 transition-colors"
                  >
                    <div className="w-12 h-12 rounded-xl bg-[#00a3e0]/10 flex items-center justify-center text-[#00a3e0]">
                      <Phone size={20} />
                    </div>
                    <div>
                      <span className="text-xs text-gray-500 uppercase tracking-wide">Call us now</span>
                      <p className="text-gray-900 font-semibold">+91 9746 333511</p>
                    </div>
                  </a>

                  <Link
                    to="/contact"
                    onClick={() => setIsOpen(false)}
                    className="btn btn-primary w-full py-4 text-base justify-center"
                  >
                    Book Appointment
                    <ChevronRight size={18} />
                  </Link>
                </div>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </>
  );
};

export default Header;
