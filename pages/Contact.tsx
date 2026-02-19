import React, { useState, useRef } from 'react';
import { Mail, Phone, MapPin, Send, Clock, CheckCircle2 } from 'lucide-react';
import emailjs from '@emailjs/browser';

const Contact = () => {
  const form = useRef(null);
  const [formStatus, setFormStatus] = useState('idle');

  const sendEmail = (e) => {
    e.preventDefault();
    if (!form.current) return;

    setFormStatus('sending');

    emailjs
      .sendForm(
        'service_kgihxvc',
        'template_zhxrjkd',
        form.current,
        'IveXZ-Jq2g8-lO7Up'
      )
      .then(
        () => {
          setFormStatus('sent');
          setTimeout(() => setFormStatus('idle'), 3000);
          form.current.reset();
        },
        () => {
          alert('Failed to send');
          setFormStatus('idle');
        }
      );
  };

  return (
    <div className="pt-32 pb-24">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-24">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">

          {/* LEFT */}
          <div>
            <h1 className="text-amber-500 font-bold uppercase tracking-widest text-sm mb-4">Get In Touch</h1>
            <h2 className="text-4xl md:text-6xl font-luxury text-white mb-8">Start Your Success Story Today</h2>
            <p className="text-slate-400 text-lg mb-12 leading-relaxed">
              Whether you're planning a business expansion, a spiritual journey, or a luxury vacation, our team is here to handle every detail of your entry.
            </p>

            <div className="space-y-8">
              <div className="flex gap-6 items-start group">
                <div className="w-14 h-14 bg-slate-900 border border-amber-900/20 rounded-2xl flex items-center justify-center text-amber-500">
                  <MapPin size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Our Headquarters</h4>
                  <p className="text-slate-400 text-sm">123 Luxury Avenue, Business District, Karachi, Pakistan</p>
                </div>
              </div>

              <div className="flex gap-6 items-start group">
                <div className="w-14 h-14 bg-slate-900 border border-amber-900/20 rounded-2xl flex items-center justify-center text-amber-500">
                  <Phone size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Call for Assistance</h4>
                  <p className="text-slate-400 text-sm">+92 300 1234567</p>
                </div>
              </div>

              <div className="flex gap-6 items-start group">
                <div className="w-14 h-14 bg-slate-900 border border-amber-900/20 rounded-2xl flex items-center justify-center text-amber-500">
                  <Mail size={24} />
                </div>
                <div>
                  <h4 className="text-white font-bold mb-1">Direct Email</h4>
                  <p className="text-slate-400 text-sm">info@rmrvisa.com</p>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT FORM */}
          <div className="relative">
            <div className="absolute inset-0 bg-amber-600 blur-[100px] opacity-10"></div>

            <form
              ref={form}
              onSubmit={sendEmail}
              className="relative z-10 bg-slate-900 p-8 md:p-12 rounded-[2.5rem] border border-slate-800 shadow-2xl space-y-6"
            >
              <input name="name" placeholder="Full Name"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-5 py-4 text-white " required />

              <input name="email" type="email" placeholder="Email"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-5 py-4 text-white " required />

              <input name="number" placeholder="Phone"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-5 py-4 text-white " required />

              <select name="destination"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-5 py-4 text-white">
                <option>UAE</option>
                <option>Saudi Arabia</option>
                <option>Qatar</option>
                <option>Kuwait</option>
                <option>Oman</option>
                <option>Bahrain</option>
              </select>

              <textarea name="message" rows="4"
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-5 py-4 text-white " required/>

              <button
                type="submit"
                className={`w-full py-5 rounded-2xl font-bold text-lg text-white ${
                  formStatus === 'sent' ? 'bg-green-600' : 'bg-amber-600 hover:bg-amber-700'
                }`}
              >
                {formStatus === 'sending' ? 'Sending...' : formStatus === 'sent' ? 'Sent!' : 'Send Inquiry'}
              </button>
            </form>
          </div>

        </div>
      </section>
    </div>
  );
};

export default Contact;
