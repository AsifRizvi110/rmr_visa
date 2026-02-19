
import React from 'react';
import { COUNTRIES } from '../constants';
import { Link } from 'react-router-dom';
import { Calendar, CheckCircle, ArrowRight } from 'lucide-react';

const Countries: React.FC = () => {
  return (
    <div className="pt-32 pb-24">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <div className="max-w-3xl">
          <h1 className="text-amber-500 font-bold uppercase tracking-widest text-sm mb-4">Our Destinations</h1>
          <h2 className="text-4xl md:text-6xl font-luxury text-white mb-8">Specialized Focus, Global Expertise</h2>
          <p className="text-slate-400 text-lg leading-relaxed">
            We focus exclusively on the Gulf Cooperation Council (GCC) countries. This specialization allows us to maintain unmatched connections and up-to-the-minute knowledge of changing regulations.
          </p>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {COUNTRIES.map((country) => (
            <div key={country.id} className="bg-slate-900 rounded-3xl overflow-hidden border border-slate-800 flex flex-col hover:border-amber-900/40 transition-all group">
              <div className="relative h-64 overflow-hidden">
                <img
                  src={country.image}
                  alt={country.name}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
                <h3 className="absolute bottom-6 left-6 text-3xl font-luxury text-white font-bold">{country.name}</h3>
              </div>
              
              <div className="p-8 flex-1 flex flex-col">
                <p className="text-slate-400 text-sm mb-8 leading-relaxed">
                  {country.description}
                </p>
                
                <div className="space-y-4 mb-8">
                  <h4 className="text-amber-500 font-bold text-xs uppercase tracking-widest border-b border-amber-900/20 pb-2">Available Visas</h4>
                  {country.visaTypes.map((visa, idx) => (
                    <div key={idx} className="flex justify-between items-center text-sm">
                      <span className="text-slate-300 font-medium">{visa.title}</span>
                      <span className="text-[10px] bg-slate-800 text-amber-500 px-2 py-1 rounded-md font-bold uppercase">{visa.duration}</span>
                    </div>
                  ))}
                </div>

                <div className="mt-auto pt-6 border-t border-slate-800">
                  <Link
                    to="/contact"
                    className="flex items-center justify-between w-full group/btn"
                  >
                    <span className="text-white font-bold group-hover/btn:text-amber-500 transition-colors">Apply Now</span>
                    <div className="w-10 h-10 rounded-full bg-slate-800 flex items-center justify-center text-amber-500 group-hover/btn:bg-amber-600 group-hover/btn:text-white transition-all">
                      <ArrowRight size={18} />
                    </div>
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Processing Banner */}
      <section className="mt-24 max-w-7xl mx-auto px-4 lg:px-8">
        <div className="bg-gradient-to-r from-amber-600 to-amber-800 rounded-[2.5rem] p-8 md:p-16 relative overflow-hidden">
          <div className="absolute top-0 right-0 p-12 opacity-10">
            <Calendar size={120} className="text-white" />
          </div>
          <div className="relative z-10 flex flex-col lg:flex-row items-center justify-between gap-12">
            <div className="max-w-xl">
              <h3 className="text-3xl md:text-4xl font-luxury text-white mb-6">Looking for a multi-country business trip?</h3>
              <p className="text-amber-50 text-lg">
                Our premium "Gulf Pass" consultation covers simultaneous applications for UAE, Saudi, and Qatar to ensure your regional travel is perfectly synchronized.
              </p>
            </div>
            <Link
              to="/contact"
              className="bg-white text-slate-950 px-10 py-4 rounded-2xl font-bold text-lg hover:shadow-2xl transition-all hover:scale-105 active:scale-95"
            >
              Consult an Expert
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Countries;
