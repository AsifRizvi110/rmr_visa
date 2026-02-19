
import React from 'react';
import { Link } from 'react-router-dom';
import { ChevronRight, Globe, Shield, Zap, Award, CheckCircle2, Search, FileCheck } from 'lucide-react';
import { SERVICES, COUNTRIES } from '../constants';

const Home: React.FC = () => {
  return (
    <div className="overflow-hidden">
      {/* Hero Section */}
      <section className="relative h-screen flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="/images/hero.png"
            alt="Dubai Skyline"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-r from-slate-950 via-slate-950/80 to-transparent"></div>
        </div>

        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full pt-20">
          <div className="max-w-3xl">
            <span className="inline-block px-4 py-1.5 bg-amber-600/20 border border-amber-600/30 text-amber-500 text-xs font-bold uppercase tracking-widest rounded-full mb-6">
              Expert Visa Consultants
            </span>
            <h1 className="text-5xl md:text-7xl font-luxury font-bold text-white mb-6 leading-tight">
              Your Trusted Partner for <span className="text-amber-500">Arab Country</span> Visas
            </h1>
            <p className="text-xl text-slate-300 mb-10 leading-relaxed max-w-2xl">
              From tourism to business residencies, RMR Visa Consultancy simplifies the complex journey to the Middle East with speed, transparency, and 100% reliability.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 pt-14 ">
              <Link
                to="/contact"
                className="bg-amber-600 hover:bg-amber-700 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all shadow-xl hover:shadow-amber-600/20 flex items-center justify-center gap-2"
              >
                Apply Now <ChevronRight />
              </Link>
              <Link
                to="/countries"
                className="bg-slate-900/80 hover:bg-slate-800 text-white px-8 py-4 rounded-xl text-lg font-bold transition-all border border-slate-700 backdrop-blur-sm flex items-center justify-center gap-2"
              >
                Explore Destinations
              </Link>
            </div>
          </div>
        </div>

        {/* Floating Stats */}
        <div className="absolute bottom-10 left-0 right-0 hidden lg:block">
          <div className="max-w-7xl mx-auto px-4 lg:px-8">
            <div className="grid grid-cols-4 gap-8 bg-slate-900/50 backdrop-blur-md border border-amber-900/20 p-8 rounded-2xl">
              {[
                { label: 'Successful Visas', val: '15,000+' },
                { label: 'Happy Clients', val: '98%' },
                { label: 'Countries Covered', val: '6+' },
                { label: 'Processing Time', val: 'Fast-Track' },
              ].map((stat, i) => (
                <div key={i} className="text-center">
                  <div className="text-3xl font-luxury font-bold text-amber-500 mb-1">{stat.val}</div>
                  <div className="text-xs uppercase tracking-widest text-slate-400 font-semibold">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section className="py-24 relative bg-slate-950">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-amber-500 font-bold uppercase tracking-widest text-sm mb-4">Our Expertise</h2>
            <h3 className="text-4xl md:text-5xl font-luxury text-white mb-6">Premium Services for Global Citizens</h3>
            <p className="text-slate-400 max-w-2xl mx-auto">
              We provide a comprehensive suite of services designed to make your transition to the Arab world effortless and professional.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {SERVICES.map((service, i) => {
              const IconComp = { Search, FileCheck, Zap, Shield }[service.icon] || Globe;
              return (
                <div key={i} className="group p-8 bg-slate-900/30 border border-slate-800 rounded-2xl hover:border-amber-900/50 transition-all hover:-translate-y-2">
                  <div className="w-14 h-14 bg-slate-800 rounded-xl flex items-center justify-center text-amber-500 mb-6 group-hover:bg-amber-600 group-hover:text-white transition-all">
                    <IconComp size={30} />
                  </div>
                  <h4 className="text-xl font-bold text-white mb-4">{service.title}</h4>
                  <p className="text-slate-400 text-sm leading-relaxed">{service.description}</p>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-24 bg-slate-900/30">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row items-center gap-16">
            <div className="flex-1">
              <div className="relative">
                <img
                  src="/images/meeting.png"
                  alt="Business Meeting"
                  className="rounded-3xl border border-amber-900/30"
                />
                <div className="absolute -bottom-8 -right-8 bg-amber-600 p-8 rounded-3xl hidden md:block border-4 border-slate-950">
                  <Award size={40} className="text-white mb-4" />
                  <div className="text-white font-luxury text-2xl font-bold">Award Winning</div>
                  <div className="text-amber-100 text-sm">Consultancy 2024</div>
                </div>
              </div>
            </div>
            <div className="flex-1">
              <h2 className="text-amber-500 font-bold uppercase tracking-widest text-sm mb-4">The RMR Advantage</h2>
              <h3 className="text-4xl font-luxury text-white mb-8">Why Thousands Choose RMR Every Month</h3>
              <div className="space-y-6">
                {[
                  { title: 'Certified Experts', desc: 'Our team consists of former embassy officials and legal experts.' },
                  { title: 'Transparent Pricing', desc: 'No hidden fees or unexpected costs. We believe in total honesty.' },
                  { title: '24/7 Digital Support', desc: 'Our portal and AI assistant keep you updated on your status.' },
                  { title: '99.9% Approval Rate', desc: 'We only take cases we are confident in winning.' },
                ].map((item, i) => (
                  <div key={i} className="flex gap-4">
                    <div className="shrink-0 w-8 h-8 rounded-full bg-amber-600/20 flex items-center justify-center text-amber-500">
                      <CheckCircle2 size={20} />
                    </div>
                    <div>
                      <h4 className="text-white font-bold mb-1">{item.title}</h4>
                      <p className="text-slate-400 text-sm">{item.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
              <Link
                to="/about"
                className="mt-10 inline-flex items-center gap-2 text-amber-500 font-bold hover:gap-4 transition-all"
              >
                Learn More About Our Story <ChevronRight size={18} />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-24 relative overflow-hidden">
        <div className="absolute inset-0 z-0">
          <img
            src="https://images.unsplash.com/photo-1577495508048-b635879837f1?auto=format&fit=crop&q=80&w=1920"
            alt="Business Center"
            className="w-full h-full object-cover opacity-20"
          />
          <div className="absolute inset-0 bg-slate-950/80"></div>
        </div>
        <div className="max-w-4xl mx-auto px-4 text-center relative z-10">
          <h2 className="text-3xl md:text-5xl font-luxury text-white mb-8">Ready to Start Your Middle Eastern Journey?</h2>
          <p className="text-xl text-slate-300 mb-10">
            Don't let paperwork stand in your way. Our consultants are ready to handle the heavy lifting for you.
          </p>
          <div className="flex flex-wrap justify-center gap-4">
            <Link
              to="/contact"
              className="bg-amber-600 hover:bg-amber-700 text-white px-10 py-4 rounded-xl text-lg font-bold transition-all shadow-xl hover:shadow-amber-600/40"
            >
              Start Application
            </Link>
            <a
              href="https://wa.me/923001234567"
              target="_blank"
              className="bg-white hover:bg-slate-100 text-slate-950 px-10 py-4 rounded-xl text-lg font-bold transition-all"
            >
              Chat on WhatsApp
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
