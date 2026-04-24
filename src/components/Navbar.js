'use client';
import Link from 'next/link';
import { motion, AnimatePresence } from 'framer-motion';
import { Shield, Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import './components.css';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);

  // Close menu when resizing to desktop
  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth > 768) setIsOpen(false);
    };
    window.addEventListener('resize', handleResize);
    return () => window.removeEventListener('resize', handleResize);
  }, []);

  return (
    <nav className="navbar glass-panel">
      <div className="container nav-container">
        <Link href="/" className="logo-link" onClick={() => setIsOpen(false)}>
          <Shield color="var(--accent-cyan)" size={32} />
          <span className="logo-text">Intruder<span className="text-gradient">X</span></span>
        </Link>

        {/* Desktop Nav */}
        <div className="desktop-nav">
          <ul className="nav-links">
            <li><Link href="/">Home</Link></li>
            <li><Link href="/pathway">Pathway</Link></li>
          </ul>
          <button className="btn-primary">Start Learning</button>
        </div>

        {/* Mobile Toggle Button */}
        <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)} aria-label="Toggle menu">
          {isOpen ? <X size={28} color="white" /> : <Menu size={28} color="white" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            className="mobile-nav-dropdown"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.2 }}
          >
            <ul className="mobile-nav-links">
              <li><Link href="/" onClick={() => setIsOpen(false)}>Home</Link></li>
              <li><Link href="/pathway" onClick={() => setIsOpen(false)}>Pathway</Link></li>
            </ul>
            <button className="btn-primary" onClick={() => setIsOpen(false)}>Start Learning</button>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
