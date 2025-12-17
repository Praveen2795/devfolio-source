import React, { useState } from 'react';
import { NavLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { Logo } from './Logo';

const Navbar: React.FC = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = [
    { path: '/', label: 'Home' },
    { path: '/projects', label: 'Projects' },
    { path: '/blogs', label: 'Blogs' },
    { path: '/about', label: 'About' },
  ];

  const getLinkClass = ({ isActive }: { isActive: boolean }) => 
    `text-sm font-medium transition-colors hover:text-primary ${
      isActive ? 'text-primary' : 'text-slate-400'
    }`;

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-darker/80 backdrop-blur-md border-b border-slate-800">
      <div className="container mx-auto px-6 h-16 flex items-center justify-between">
        <Link 
          to="/" 
          className="text-xl font-bold tracking-tight text-white flex items-center gap-3 group"
          onClick={() => setMobileMenuOpen(false)}
        >
          {/* Custom Neural P Logo */}
          <div className="relative">
             <div className="absolute -inset-2 bg-primary/20 rounded-full blur-lg opacity-0 group-hover:opacity-100 transition-opacity duration-500"></div>
             <Logo className="w-10 h-10 text-primary relative z-10" />
          </div>
          
          {/* Branding Text */}
          <span>praveenc<span className="text-primary">.info</span></span>
        </Link>
        
        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navItems.map((item) => (
            <NavLink key={item.path} to={item.path} className={getLinkClass}>
              {item.label}
            </NavLink>
          ))}
          <Link 
            to="/contact"
            className="px-4 py-2 bg-primary text-white text-sm font-medium rounded-full hover:bg-blue-600 transition-colors"
          >
            Contact
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-slate-300"
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
        >
          {mobileMenuOpen ? <X /> : <Menu />}
        </button>
      </div>

      {/* Mobile Nav */}
      {mobileMenuOpen && (
        <div className="md:hidden bg-card border-b border-slate-800 p-4 flex flex-col gap-4">
          {navItems.map((item) => (
            <NavLink 
              key={item.path} 
              to={item.path} 
              className={({ isActive }) => 
                `block py-2 text-base font-medium ${isActive ? 'text-primary' : 'text-slate-300'}`
              }
              onClick={() => setMobileMenuOpen(false)}
            >
              {item.label}
            </NavLink>
          ))}
          <NavLink 
              to="/contact"
              className={({ isActive }) => 
                `block py-2 text-base font-medium ${isActive ? 'text-primary' : 'text-slate-300'}`
              }
              onClick={() => setMobileMenuOpen(false)}
            >
              Contact
          </NavLink>
        </div>
      )}
    </nav>
  );
};

export default Navbar;