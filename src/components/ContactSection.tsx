import React, { useState } from 'react';
import { Mail, Phone, MapPin, Send, MessageSquare, Sparkles, CheckCircle2, HeartHandshake } from 'lucide-react';

interface ContactSectionProps {
  onOpenWaitlist: () => void;
}

export const ContactSection: React.FC<ContactSectionProps> = ({ onOpenWaitlist }) => {
  const [formSent, setFormSent] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setFormSent(true);
  };

  return (
    <section id="contact" className="py-20 sm:py-28 bg-[#F4F5ED]/70 relative border-t border-stone-200/80">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Header */}
        <div className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-forest-900/5 text-forest-900 text-xs font-bold uppercase tracking-wider border border-forest-900/10 mb-3">
            <HeartHandshake className="w-3.5 h-3.5 text-emerald-700" />
            Connect With Agritekh
          </div>
          <h2 className="text-3xl sm:text-4xl lg:text-5xl font-extrabold text-forest-950 font-display tracking-tight">
            Let’s Build Better AgriTech Together
          </h2>
          <p className="mt-4 text-base sm:text-lg text-stone-600 leading-relaxed">
            Whether you are a progressive farmer, an agronomy mentor, an agricultural student, or an investor, we would love to hear your insights.
          </p>
        </div>

        {/* Contact Split Grid */}
        <div className="mt-14 grid lg:grid-cols-12 gap-8 items-start">
          
          {/* Left Info Column */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-soft">
              <h3 className="text-xl font-bold text-forest-950 font-display">
                Agritekh Venture Headquarters
              </h3>
              <p className="text-xs sm:text-sm text-stone-500 mt-1">
                Student incubation initiative based in Telangana.
              </p>

              <div className="mt-6 space-y-4 text-sm text-stone-700">
                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-forest-50 text-forest-800 flex items-center justify-center shrink-0">
                    <MapPin className="w-4 h-4 text-emerald-700" />
                  </div>
                  <div>
                    <strong className="block text-forest-950 text-xs uppercase font-bold text-stone-400">Location</strong>
                    <span className="font-medium">Hyderabad &amp; Warangal, Telangana, India</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-forest-50 text-forest-800 flex items-center justify-center shrink-0">
                    <Mail className="w-4 h-4 text-emerald-700" />
                  </div>
                  <div>
                    <strong className="block text-forest-950 text-xs uppercase font-bold text-stone-400">Student Team Inquiries</strong>
                    <span className="font-medium font-mono text-xs">contact.agritekh@gmail.com</span>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="w-9 h-9 rounded-xl bg-forest-50 text-forest-800 flex items-center justify-center shrink-0">
                    <Phone className="w-4 h-4 text-emerald-700" />
                  </div>
                  <div>
                    <strong className="block text-forest-950 text-xs uppercase font-bold text-stone-400">Farmer Hotline (Demo Concept)</strong>
                    <span className="font-medium">+91 (Telangana Agritech Line)</span>
                  </div>
                </div>
              </div>

              {/* Pilot Card */}
              <div className="mt-6 p-4 rounded-2xl bg-emerald-50/70 border border-emerald-200/80">
                <div className="flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-700" />
                  <strong className="text-xs font-bold text-emerald-950">Field Research Program</strong>
                </div>
                <p className="text-xs text-stone-600 mt-1 leading-relaxed">
                  Are you a village sarpanch or Rythu Sangham representative? Invite our student research team to conduct a live Soil Sense walkthrough.
                </p>
                <button
                  onClick={onOpenWaitlist}
                  className="mt-3 text-xs font-bold text-forest-800 hover:text-emerald-700 underline"
                >
                  Register village for pilot demo &rarr;
                </button>
              </div>
            </div>
          </div>

          {/* Right Contact Form Column */}
          <div className="lg:col-span-7">
            <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/90 shadow-soft">
              {!formSent ? (
                <div>
                  <h3 className="text-xl font-bold text-forest-950 font-display">
                    Send a Message to the Founders
                  </h3>
                  <p className="text-xs sm:text-sm text-stone-500 mt-1">
                    We personally read and reply to all feedback within 24 hours.
                  </p>

                  <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                    <div className="grid sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                          Name / పేరు
                        </label>
                        <input
                          type="text"
                          required
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Your Name"
                          className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-forest-700/20 focus:border-forest-700"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                          Email or WhatsApp
                        </label>
                        <input
                          type="text"
                          required
                          value={email}
                          onChange={(e) => setEmail(e.target.value)}
                          placeholder="Email or phone"
                          className="w-full px-3.5 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-forest-700/20 focus:border-forest-700"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                        Message / మీ ప్రశ్న లేదా సలహా
                      </label>
                      <textarea
                        rows={4}
                        required
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Tell us what you think of Soil Sense, or ask about our Telangana student startup project..."
                        className="w-full p-3.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-forest-700/20 focus:border-forest-700 resize-none"
                      ></textarea>
                    </div>

                    <button
                      type="submit"
                      className="px-6 py-3 bg-forest-800 hover:bg-forest-900 text-white font-bold text-sm rounded-xl shadow-md shadow-forest-900/15 hover:shadow-forest-900/25 transition-all flex items-center justify-center gap-2 group"
                    >
                      <Send className="w-4 h-4 text-emerald-300 group-hover:translate-x-1 transition-transform" />
                      <span>Send Message</span>
                    </button>
                  </form>
                </div>
              ) : (
                <div className="py-8 text-center">
                  <div className="w-14 h-14 rounded-2xl bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto mb-3">
                    <CheckCircle2 className="w-8 h-8 text-emerald-600" />
                  </div>
                  <h4 className="text-xl font-bold text-forest-950 font-display">
                    Message Received!
                  </h4>
                  <p className="mt-2 text-sm text-stone-600 max-w-md mx-auto">
                    Thank you <strong>{name}</strong>! Your message has been logged in this demonstration session. We appreciate your encouragement for Agritekh.
                  </p>
                  <button
                    onClick={() => setFormSent(false)}
                    className="mt-4 text-xs font-bold text-forest-800 hover:underline"
                  >
                    Send another note &rarr;
                  </button>
                </div>
              )}
            </div>
          </div>

        </div>

      </div>
    </section>
  );
};
