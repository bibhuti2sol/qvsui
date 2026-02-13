
import { Mail, Phone, MapPin, Linkedin, Twitter, Facebook, Instagram } from 'lucide-react';
import logo from "../../assets/logo.png";

export function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative z-10 bg-transparent text-white mt-16">
      <div className="container mx-auto px-4 py-12">
        <div className="backdrop-blur-xl bg-white/10 border border-white/20 rounded-3xl shadow-2xl p-8 md:p-12 grid md:grid-cols-4 gap-10 mb-8" style={{boxShadow: '0 8px 32px 0 rgba(31,38,135,0.25)'}}>
          {/* Company Info */}
          <div>
            <div className="flex items-center gap-3 mb-4">
              <img src={logo} alt="Quantum Vertex Solutions" className="h-14 drop-shadow-xl rounded-xl bg-white/30 p-2" />
              <span className="text-2xl font-bold bg-gradient-to-r from-[#3BA5D7] to-[#0A1930] bg-clip-text text-transparent">QVS </span>
            </div>
            <p className="text-gray-800 mb-6 text-sm">
              Transforming businesses through innovative IT solutions and cutting-edge technology.
            </p>
            <div className="flex gap-3">
              <a href="https://www.linkedin.com/company/quantum-vertex-solutions/?viewAsMember=true" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform bg-gradient-to-tr from-[#3BA5D7] to-[#0A1930] p-2 rounded-full shadow-lg"><Linkedin size={20} /></a>
              <a href="#" className="hover:scale-110 transition-transform bg-gradient-to-tr from-[#3BA5D7] to-[#0A1930] p-2 rounded-full shadow-lg"><Twitter size={20} /></a>
              <a href="https://www.facebook.com/profile.php?id=61586972631155" target="_blank" rel="noopener noreferrer" className="hover:scale-110 transition-transform bg-gradient-to-tr from-[#3BA5D7] to-[#0A1930] p-2 rounded-full shadow-lg"><Facebook size={20} /></a>
              <a href="#" className="hover:scale-110 transition-transform bg-gradient-to-tr from-[#3BA5D7] to-[#0A1930] p-2 rounded-full shadow-lg"><Instagram size={20} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gradient bg-gradient-to-r from-[#3BA5D7] to-[#0A1930] bg-clip-text text-transparent">Quick Links</h4>
            <ul className="space-y-2">
              <li><a href="#home" className="text-gray-800 hover:text-[#3BA5D7] transition-colors">Home</a></li>
              <li><a href="#about" className="text-gray-800 hover:text-[#3BA5D7] transition-colors">About Us</a></li>
              <li><a href="#services" className="text-gray-800 hover:text-[#3BA5D7] transition-colors">Services</a></li>
              <li><a href="#partners" className="text-gray-800 hover:text-[#3BA5D7] transition-colors">Partners</a></li>
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gradient bg-gradient-to-r from-[#3BA5D7] to-[#0A1930] bg-clip-text text-transparent">Services</h4>
            <ul className="space-y-2 text-gray-800 text-sm">
              <li>Custom Software Development</li>
              <li>Cloud Computing</li>
              <li>Cybersecurity</li>
              <li>Data Analytics</li>
              <li>Mobile Development</li>
              <li>AI & Machine Learning</li>
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="text-lg font-semibold mb-4 text-gradient bg-gradient-to-r from-[#3BA5D7] to-[#0A1930] bg-clip-text text-transparent">Contact Us</h4>
            <div className="space-y-4 text-gray-800 text-sm">
              <div className="flex items-start gap-2">
                <span className="bg-white/20 p-2 rounded-full"><MapPin size={18} className="flex-shrink-0 mt-1" /></span>
                <span>Quantum Vertex Solutions, Bengaluru, Karnataka, India</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="bg-white/20 p-2 rounded-full"><Phone size={18} /></span>
                <span>+91 79996 59884</span>
              </div>
              <div className="flex items-center gap-2">
                <span className="bg-white/20 p-2 rounded-full"><Mail size={18} /></span>
                <span>support@qvs.co.in</span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 text-center">
          <div className="mx-auto w-32 h-1 rounded-full bg-gradient-to-r from-[#3BA5D7] to-[#0A1930] mb-4 opacity-70" />
          <p className="text-gray-700 text-sm tracking-wide">&copy; {currentYear} Quantum Vertex Solutions. All rights reserved.</p>
        </div>
      </div>
      {/* Glassmorphism floating effect */}
      <div className="absolute -top-10 left-1/2 -translate-x-1/2 w-72 h-24 bg-gradient-to-r from-[#3BA5D7]/40 to-[#0A1930]/40 blur-2xl rounded-3xl opacity-60 pointer-events-none" />
    </footer>
  );
}
