import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import logo from "../../assets/logo.png";

export function Header() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const scrollToSection = (sectionId: string) => {
    const element = document.getElementById(sectionId);
    if (element) {
      element.scrollIntoView({ behavior: 'smooth' });
      setMobileMenuOpen(false);
    }
  };

  return (
    <header className="fixed top-0 left-0 right-0 bg-gradient-to-r from-blue-400 via-cyan-300 to-blue-700 backdrop-blur-sm shadow-2xl z-50">
      <nav className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center cursor-pointer relative" onClick={() => scrollToSection('home')}>
            <div className="absolute left-0 top-1/2 -translate-y-1/2 w-32 h-24 bg-gradient-to-r from-[#3BA5D7]/30 to-[#1c3755]/30 blur-2xl rounded-full opacity-60 pointer-events-none" />
            <img 
              src={logo} 
              alt="Quantum Vertex Solutions" 
              className="h-24 md:h-30 rounded-full bg-transparent shadow-2xl border-4 border-transparent transition-transform duration-300" 
              style={{objectFit: 'cover', background: 'none'}} 
            />
          </div>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollToSection('home')} className="text-white hover:text-[#3BA5D7] transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="text-white hover:text-[#3BA5D7] transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection('services')} className="text-white hover:text-[#3BA5D7] transition-colors">
              Services
            </button>
            <button onClick={() => scrollToSection('partners')} className="text-white hover:text-[#3BA5D7] transition-colors">
              Partners
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-[#3BA5D7] text-white px-6 py-2 rounded-lg hover:bg-[#2A93C5] transition-colors"
            >
              Contact Us
            </button>
          </div>

          {/* Mobile Menu Button */}
          <button 
            className="md:hidden text-white"
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
          </button>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="md:hidden mt-4 pb-4 flex flex-col gap-4">
            <button onClick={() => scrollToSection('home')} className="text-left text-white hover:text-[#3BA5D7] transition-colors">
              Home
            </button>
            <button onClick={() => scrollToSection('about')} className="text-left text-white hover:text-[#3BA5D7] transition-colors">
              About
            </button>
            <button onClick={() => scrollToSection('services')} className="text-left text-white hover:text-[#3BA5D7] transition-colors">
              Services
            </button>
            <button onClick={() => scrollToSection('partners')} className="text-left text-white hover:text-[#3BA5D7] transition-colors">
              Partners
            </button>
            <button 
              onClick={() => scrollToSection('contact')}
              className="bg-[#3BA5D7] text-white px-6 py-2 rounded-lg hover:bg-[#2A93C5] transition-colors text-left"
            >
              Contact Us
            </button>
          </div>
        )}
      </nav>
    </header>
  );
}
