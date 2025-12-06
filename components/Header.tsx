import React, { useState } from 'react';
import { Menu, X, Phone, MessageCircle, Droplets } from 'lucide-react';
import { CONTACT_INFO } from '../constants';
import { Button } from './Button';

export const Header: React.FC = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const navLinks = [
    { name: 'Home', href: '#home' },
    { name: 'Services', href: '#services' },
    { name: 'Special Offer', href: '#offer' },
    { name: 'FAQ', href: '#faq' },
    { name: 'Contact', href: '#contact' },
  ];

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleNavClick = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    e.preventDefault();
    const targetId = href.replace('#', '');
    const element = document.getElementById(targetId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMenuOpen(false);
  };

  return (
    <header className="fixed top-0 w-full bg-white shadow-md z-50">
      <div className="container mx-auto px-4 py-3 md:py-4">
        <div className="flex justify-between items-center">
          {/* Logo */}
          <a 
            href="#home" 
            onClick={(e) => handleNavClick(e, '#home')}
            className="flex items-center gap-2 group"
          >
            <div className="bg-blue-100 p-2 rounded-full group-hover:bg-blue-200 transition-colors">
              <Droplets className="w-6 h-6 text-blue-600" />
            </div>
            <div className="flex flex-col justify-center">
              <span className="text-xl md:text-2xl font-bold text-slate-800 leading-none">
                Aquafresh
              </span>
              <span className="text-xs text-blue-600 font-bold tracking-wider">RO SHOP</span>
              <span className="text-[10px] text-slate-500 font-bold uppercase tracking-wide mt-0.5">by FLOWLIFE RO</span>
            </div>
          </a>

          {/* Desktop Nav & Actions */}
          <div className="hidden md:flex items-center gap-8">
            <nav className="flex gap-6">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href} 
                  onClick={(e) => handleNavClick(e, link.href)}
                  className="text-slate-600 hover:text-blue-600 font-medium transition-colors"
                >
                  {link.name}
                </a>
              ))}
            </nav>
            <div className="flex items-center gap-3">
              <a href={`tel:${CONTACT_INFO.phone}`}>
                <Button variant="outline" size="sm" className="gap-2">
                  <Phone className="w-4 h-4" />
                  {CONTACT_INFO.phoneDisplay}
                </Button>
              </a>
              <a href={CONTACT_INFO.whatsappLink} target="_blank" rel="noreferrer">
                <Button variant="whatsapp" size="sm" className="gap-2">
                  <MessageCircle className="w-4 h-4" />
                  Chat
                </Button>
              </a>
            </div>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden p-2 text-slate-600 hover:bg-slate-100 rounded-lg"
            onClick={toggleMenu}
            aria-label="Toggle menu"
          >
            {isMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>

        {/* Mobile Menu Dropdown */}
        {isMenuOpen && (
          <div className="md:hidden absolute top-full left-0 w-full bg-white border-t border-slate-100 shadow-lg animate-in slide-in-from-top-2">
            <nav className="flex flex-col p-4 gap-4">
              {navLinks.map((link) => (
                <a 
                  key={link.name} 
                  href={link.href}
                  className="text-slate-700 font-medium py-2 border-b border-slate-50 last:border-none"
                  onClick={(e) => handleNavClick(e, link.href)}
                >
                  {link.name}
                </a>
              ))}
              <div className="flex flex-col gap-3 mt-2">
                <a href={`tel:${CONTACT_INFO.phone}`}>
                  <Button variant="primary" fullWidth className="gap-2 justify-center">
                    <Phone className="w-4 h-4" />
                    Call {CONTACT_INFO.phoneDisplay}
                  </Button>
                </a>
                <a href={CONTACT_INFO.whatsappLink} target="_blank" rel="noreferrer">
                  <Button variant="whatsapp" fullWidth className="gap-2 justify-center">
                    <MessageCircle className="w-4 h-4" />
                    WhatsApp Now
                  </Button>
                </a>
              </div>
            </nav>
          </div>
        )}
      </div>
    </header>
  );
};