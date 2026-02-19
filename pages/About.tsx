
import React from 'react';
// Import missing icons Zap and Award from lucide-react to resolve compilation errors
import { Target, Eye, Users, ShieldCheck, Zap, Award } from 'lucide-react';

const About: React.FC = () => {
  return (
    <div className="pt-32 pb-24">
      {/* Intro */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="flex flex-col lg:flex-row gap-16 items-center">
          <div className="lg:w-1/2">
            <h1 className="text-amber-500 font-bold uppercase tracking-widest text-sm mb-4">Elite Visa Consultancy</h1>
            <h2 className="text-4xl md:text-6xl font-luxury text-white mb-8 leading-tight">Setting New Standards in Visa Services</h2>
            <p className="text-slate-400 text-lg mb-6 leading-relaxed">
              Founded with the vision to bridge the gap between global talent and the thriving economies of the Middle East, RMR Visa Consultancy has grown into a prestigious name synonymous with integrity and speed.
            </p>
            <p className="text-slate-400 text-lg leading-relaxed">
              We specialize in navigating the intricate regulatory landscapes of GCC countries, ensuring our clients receive top-tier treatment and successful outcomes every time.
            </p>
          </div>
          <div className="lg:w-1/2 relative">
            <div className="aspect-[4/5] bg-slate-800 rounded-3xl overflow-hidden shadow-2xl border border-amber-900/20">
              <img
                src="/images/CEO.png"
                alt="Modern Office"
                className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
              />
            </div>
            <div className="absolute -bottom-6 -left-6 bg-slate-900 border border-amber-900/30 p-8 rounded-2xl shadow-xl">
              <div className="text-amber-500 font-luxury text-4xl font-bold mb-1">10+</div>
              <div className="text-slate-400 text-xs uppercase tracking-widest">Years Experience</div>
            </div>
          </div>
        </div>
      </section>

      {/* CEO Message */}
      <section className="bg-slate-900/40 py-24 mb-24">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row gap-12 items-center">
            <div className="md:w-1/3">
              <img
                src="/images/CEO.png"
                alt="CEO"
                className="rounded-3xl border-2 border-amber-600 shadow-2xl"
              />
            </div>
            <div className="md:w-2/3">
              <span className="text-amber-500 text-4xl font-serif">Our Leadership & Vision</span>
              <p className="text-2xl text-slate-200 font-medium mb-8 italic leading-relaxed">
                Under the visionary leadership of Ibber Christofer, RMR Visa Consultancy has grown to become a beacon of hope for thousands seeking a better life in the Middle East. We believe that legal migration is a bridge to opportunity, and we are committed to making that bridge as sturdy and accessible as possible.
              </p>
              <div>
                <h4 className="text-white font-luxury text-2xl font-bold">Ibber Christofer</h4>
                <p className="text-amber-500 font-semibold">Founder & CEO, RMR Group</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          <div className="p-12 bg-slate-900/50 rounded-3xl border border-amber-900/20 hover:border-amber-900/50 transition-all">
            <div className="w-16 h-16 bg-amber-600 rounded-2xl flex items-center justify-center text-white mb-8">
              <Target size={32} />
            </div>
            <h3 className="text-3xl font-luxury text-white mb-6">Our Mission</h3>
            <p className="text-slate-400 leading-relaxed">
              To provide the fastest and most reliable visa solutions for the Arab region, leveraging cutting-edge technology and deep diplomatic relationships to ensure 100% client satisfaction.
            </p>
          </div>
          <div className="p-12 bg-slate-900/50 rounded-3xl border border-amber-900/20 hover:border-amber-900/50 transition-all">
            <div className="w-16 h-16 bg-amber-600 rounded-2xl flex items-center justify-center text-white mb-8">
              <Eye size={32} />
            </div>
            <h3 className="text-3xl font-luxury text-white mb-6">Our Vision</h3>
            <p className="text-slate-400 leading-relaxed">
              To be the global leader in Middle Eastern travel and residency consultancy, recognized for our ethical standards, innovation, and uncompromising quality of service.
            </p>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-luxury text-white mb-6">Our Principles</h2>
          <div className="w-24 h-1 bg-amber-600 mx-auto"></div>
        </div>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {[
            { icon: ShieldCheck, title: 'Integrity', desc: 'Absolute honesty in every case.' },
            { icon: Users, title: 'Empathy', desc: 'Understanding your unique story.' },
            { icon: Zap, title: 'Precision', desc: 'Attention to every minute detail.' },
            { icon: Award, title: 'Excellence', desc: 'Surpassing expectations daily.' },
          ].map((val, i) => (
            <div key={i} className="text-center">
              <div className="w-12 h-12 bg-slate-800 rounded-full flex items-center justify-center text-amber-500 mx-auto mb-4 border border-amber-900/20">
                <val.icon size={24} />
              </div>
              <h4 className="text-white font-bold mb-2">{val.title}</h4>
              <p className="text-slate-400 text-xs">{val.desc}</p>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default About;
