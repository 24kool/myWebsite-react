'use client';

import React, { useState, useEffect } from 'react';
import { Menu, X, Home, User, FileText, Camera, Mail, ChevronUp } from 'lucide-react';
import { NavItem } from '@/types';

interface LayoutProps {
  children: React.ReactNode;
}

const Layout: React.FC<LayoutProps> = ({ children }) => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('hero');
  const [showBackToTop, setShowBackToTop] = useState(false);

  const navItems: NavItem[] = [
    { id: 'hero', label: 'Home', href: '#hero', icon: 'home' },
    { id: 'about', label: 'About', href: '#about', icon: 'user' },
    { id: 'skills', label: 'Resume', href: '#skills', icon: 'file-text' },
    { id: 'contact', label: 'Contact', href: '#contact', icon: 'mail' },
  ];

  useEffect(() => {
    const handleScroll = () => {
      const scrollPosition = window.scrollY;
      setShowBackToTop(scrollPosition > 300);

      // Update active section based on scroll position
      const sections = navItems.map(item => document.getElementById(item.id.replace('#', '')));
      const currentSection = sections.find(section => {
        if (section) {
          const rect = section.getBoundingClientRect();
          return rect.top <= 100 && rect.bottom >= 100;
        }
        return false;
      });

      if (currentSection) {
        setActiveSection(currentSection.id);
      }
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleNavClick = (href: string) => {
    const element = document.getElementById(href.replace('#', ''));
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
    }
    setIsMobileMenuOpen(false);
  };

  const getIcon = (iconName: string) => {
    switch (iconName) {
      case 'home': return <Home size={20} />;
      case 'user': return <User size={20} />;
      case 'file-text': return <FileText size={20} />;
      case 'camera': return <Camera size={20} />;
      case 'mail': return <Mail size={20} />;
      default: return <Home size={20} />;
    }
  };

  return (
    <div className="min-h-screen bg-white">
      {/* Mobile Navigation Toggle */}
      <button
        className="lg:hidden fixed top-4 right-4 z-50 bg-blue-600 text-white p-2 rounded-full shadow-lg"
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
      >
        {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
      </button>

      {/* Desktop Navigation */}
      <nav className="hidden lg:flex fixed left-4 top-1/2 transform -translate-y-1/2 z-40 flex-col space-y-2">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => handleNavClick(item.href)}
            className={`flex items-center justify-center w-14 h-14 rounded-full transition-all duration-300 group hover:w-auto hover:px-4 ${
              activeSection === item.id
                ? 'bg-blue-600 text-white'
                : 'bg-gray-100 text-gray-600 hover:bg-blue-600 hover:text-white'
            }`}
          >
            {getIcon(item.icon)}
            <span className="ml-2 hidden group-hover:block whitespace-nowrap font-medium">
              {item.label}
            </span>
          </button>
        ))}
      </nav>

      {/* Mobile Navigation Menu */}
      <div className={`lg:hidden fixed inset-0 z-40 transform transition-transform duration-300 ${
        isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="w-80 h-full bg-white shadow-lg border-r border-gray-200">
          <div className="flex flex-col h-full pt-16 px-6">
            {navItems.map((item) => (
              <button
                key={item.id}
                onClick={() => handleNavClick(item.href)}
                className={`flex items-center space-x-3 py-4 px-4 rounded-lg transition-colors ${
                  activeSection === item.id
                    ? 'bg-blue-600 text-white'
                    : 'text-gray-600 hover:bg-blue-50 hover:text-blue-600'
                }`}
              >
                {getIcon(item.icon)}
                <span className="font-medium">{item.label}</span>
              </button>
            ))}
          </div>
        </div>
        <div 
          className="flex-1 bg-black bg-opacity-50"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      </div>

      {/* Main Content */}
      <main className="lg:ml-24">
        {children}
      </main>

      {/* Back to Top Button */}
      {showBackToTop && (
        <button
          onClick={scrollToTop}
          className="fixed bottom-6 right-6 bg-blue-600 text-white p-3 rounded-full shadow-lg hover:bg-blue-700 transition-colors z-30"
        >
          <ChevronUp size={24} />
        </button>
      )}
    </div>
  );
};

export default Layout;
