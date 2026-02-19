
import React from 'react';
import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Facebook, Instagram, Linkedin, Twitter } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="bg-slate-950 border-t border-amber-900/20 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 mb-12">
          {/* Brand Info */}
          <div className="space-y-6">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-10 h-10 bg-amber-600 rounded-lg flex items-center justify-center">
                <span className="font-luxury text-xl font-bold text-white">R</span>
              </div>
              <div>
                <span className="font-luxury text-xl font-bold tracking-wider text-white">RMR</span>
                <span className="block text-[10px] uppercase tracking-[0.2em] text-amber-500">Visa Consultancy</span>
              </div>
            </Link>
            <p className="text-slate-400 text-sm leading-relaxed">
              Your premier partner for seamless visa solutions across the Arab world. Expertise, efficiency, and excellence in every application.
            </p>
            <div className="flex space-x-4">
              <a href="#" className="p-2 bg-slate-900 rounded-full text-slate-400 hover:text-amber-500 hover:bg-slate-800 transition-all"><Facebook size={18} /></a>
              <a href="#" className="p-2 bg-slate-900 rounded-full text-slate-400 hover:text-amber-500 hover:bg-slate-800 transition-all"><Twitter size={18} /></a>
              <a href="#" className="p-2 bg-slate-900 rounded-full text-slate-400 hover:text-amber-500 hover:bg-slate-800 transition-all"><Instagram size={18} /></a>
              <a href="#" className="p-2 bg-slate-900 rounded-full text-slate-400 hover:text-amber-500 hover:bg-slate-800 transition-all"><Linkedin size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="text-white font-bold mb-6 flex items-center gap-2">
              <span className="w-1 h-4 bg-amber-500 rounded-full"></span> Quick Links
            </h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/" className="text-slate-400 hover:text-amber-500 transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-slate-400 hover:text-amber-500 transition-colors">About Us</Link></li>
              <li><Link to="/countries" className="text-slate-400 hover:text-amber-500 transition-colors">Target Countries</Link></li>
              <li><Link to="/contact" className="text-slate-400 hover:text-amber-500 transition-colors">Contact Support</Link></li>
              <li><Link to="/contact" className="text-slate-400 hover:text-amber-500 transition-colors">Track Application</Link></li>
            </ul>
          </div>

          {/* Destinations */}
          <div>
            <h3 className="text-white font-bold mb-6 flex items-center gap-2">
              <span className="w-1 h-4 bg-amber-500 rounded-full"></span> Top Destinations
            </h3>
            <ul className="space-y-4 text-sm">
              <li><Link to="/countries" className="text-slate-400 hover:text-amber-500 transition-colors">UAE (Dubai/Abu Dhabi)</Link></li>
              <li><Link to="/countries" className="text-slate-400 hover:text-amber-500 transition-colors">Saudi Arabia</Link></li>
              <li><Link to="/countries" className="text-slate-400 hover:text-amber-500 transition-colors">Qatar (Doha)</Link></li>
              <li><Link to="/countries" className="text-slate-400 hover:text-amber-500 transition-colors">Kuwait</Link></li>
              <li><Link to="/countries" className="text-slate-400 hover:text-amber-500 transition-colors">Oman</Link></li>
            </ul>
          </div>

          {/* Contact Details */}
          <div>
            <h3 className="text-white font-bold mb-6 flex items-center gap-2">
              <span className="w-1 h-4 bg-amber-500 rounded-full"></span> Get In Touch
            </h3>
            <div className="space-y-4 text-sm">
              <div className="flex gap-3 text-slate-400">
                <MapPin className="text-amber-500 shrink-0" size={18} />
                <p>2nd Floor, Habib Metro Bank Bldg,
Building 6-C, Main Saba Avenue,
Phase 6, DHA, Karachi, 75500</p>
              </div>
              <div className="flex gap-3 text-slate-400">
                <Phone className="text-amber-500 shrink-0" size={18} />
                <p>+92 300 1234567</p>
              </div>
              <div className="flex gap-3 text-slate-400">
                <Mail className="text-amber-500 shrink-0" size={18} />
                <p>info@rmrvisa.com</p>
              </div>
            </div>
          </div>
        </div>

        <div className="border-t border-slate-900 pt-8 flex flex-col md:flex-row justify-between items-center gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} RMR Visa Consultancy. All Rights Reserved.</p>
          <div className="flex gap-6">
            <a href="#" className="hover:text-amber-500">Privacy Policy</a>
            <a href="#" className="hover:text-amber-500">Terms of Service</a>
            <a href="#" className="hover:text-amber-500">Refund Policy</a>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
