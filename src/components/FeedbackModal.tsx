import React, { useState } from 'react';
import { X, Sparkles, CheckCircle2, Sprout, Send, MapPin, User, Mail, Phone } from 'lucide-react';

interface FeedbackModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const FeedbackModal: React.FC<FeedbackModalProps> = ({ isOpen, onClose }) => {
  const [formData, setFormData] = useState({
    name: '',
    role: 'farmer',
    district: 'Warangal',
    crops: 'Chilli & Cotton',
    acreage: '3 - 5 Acres',
    phoneOrEmail: '',
    comments: ''
  });
  const [submitted, setSubmitted] = useState(false);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  const handleResetAndClose = () => {
    setSubmitted(false);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-forest-950/70 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="relative w-full max-w-lg bg-white rounded-3xl p-6 sm:p-8 shadow-2xl border border-stone-200 max-h-[90vh] overflow-y-auto">
        
        {/* Close Button */}
        <button
          onClick={handleResetAndClose}
          className="absolute top-5 right-5 text-stone-400 hover:text-stone-700 p-1.5 rounded-full hover:bg-stone-100 transition-colors"
          aria-label="Close dialog"
        >
          <X className="w-5 h-5" />
        </button>

        {!submitted ? (
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              <span className="text-[11px] font-bold uppercase tracking-wider text-emerald-800 bg-emerald-50 px-2 py-0.5 rounded-full border border-emerald-200">
                Early Access &amp; Research Pilot
              </span>
            </div>

            <h3 className="text-2xl font-extrabold text-forest-950 font-display">
              Join the Agritekh Community
            </h3>
            <p className="mt-1.5 text-xs sm:text-sm text-stone-500 leading-relaxed">
              Help us refine Soil Sense for Telangana smallholders. Share your feedback, request a field demo, or connect as an agronomy mentor.
            </p>

            <form onSubmit={handleSubmit} className="mt-6 space-y-4">
              {/* Name */}
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                  Your Full Name / మీ పేరు
                </label>
                <div className="relative">
                  <User className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    placeholder="e.g. Ramesh Reddy or Priya Sharma"
                    value={formData.name}
                    onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                    className="w-full pl-9 pr-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-forest-700/20 focus:border-forest-700 transition-colors"
                  />
                </div>
              </div>

              {/* Role & District Grid */}
              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                    I Am A:
                  </label>
                  <select
                    value={formData.role}
                    onChange={(e) => setFormData({ ...formData, role: e.target.value })}
                    className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-forest-700/20 focus:border-forest-700 transition-colors"
                  >
                    <option value="farmer">Farmer / రైతు</option>
                    <option value="student">Agri / Tech Student</option>
                    <option value="researcher">Agronomist / Scientist</option>
                    <option value="extension">KVK / Field Officer</option>
                    <option value="enthusiast">Supporter / Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                    District / జిల్లా
                  </label>
                  <select
                    value={formData.district}
                    onChange={(e) => setFormData({ ...formData, district: e.target.value })}
                    className="w-full px-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:ring-2 focus:ring-forest-700/20 focus:border-forest-700 transition-colors"
                  >
                    <option value="Warangal">Warangal / వరంగల్</option>
                    <option value="Karimnagar">Karimnagar / కరీంనగర్</option>
                    <option value="Nalgonda">Nalgonda / నల్గొండ</option>
                    <option value="Khammam">Khammam / ఖమ్మం</option>
                    <option value="Nizamabad">Nizamabad / నిజామాబాద్</option>
                    <option value="Mahabubnagar">Mahabubnagar / మహబూబ్‌నగర్</option>
                    <option value="Hyderabad">Hyderabad / సిటీ</option>
                    <option value="Other">Other Region</option>
                  </select>
                </div>
              </div>

              {/* Contact (Phone or Email) */}
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                  Mobile Number (WhatsApp) or Email
                </label>
                <div className="relative">
                  <Phone className="w-4 h-4 text-stone-400 absolute left-3 top-3" />
                  <input
                    type="text"
                    required
                    placeholder="+91 98765 43210 or yourname@gmail.com"
                    value={formData.phoneOrEmail}
                    onChange={(e) => setFormData({ ...formData, phoneOrEmail: e.target.value })}
                    className="w-full pl-9 pr-3 py-2.5 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-forest-700/20 focus:border-forest-700 transition-colors"
                  />
                </div>
              </div>

              {/* Feedback or Question */}
              <div>
                <label className="block text-xs font-bold text-stone-700 uppercase tracking-wider mb-1">
                  Feedback or Ideas For Soil Sense
                </label>
                <textarea
                  rows={3}
                  placeholder="What feature would be most useful for you? (e.g. voice support, specific crop guidance, fertilizer dealer prices...)"
                  value={formData.comments}
                  onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
                  className="w-full p-3 bg-stone-50 border border-stone-200 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-forest-700/20 focus:border-forest-700 transition-colors resize-none"
                ></textarea>
              </div>

              {/* Submit Button */}
              <div className="pt-2">
                <button
                  type="submit"
                  className="w-full py-3 bg-forest-800 hover:bg-forest-900 text-white font-bold rounded-xl shadow-md shadow-forest-900/15 hover:shadow-forest-900/25 transition-all flex items-center justify-center gap-2 group text-sm"
                >
                  <Send className="w-4 h-4 text-emerald-300 group-hover:translate-x-0.5 transition-transform" />
                  <span>Submit Early Access Interest</span>
                </button>
              </div>

              <p className="text-[11px] text-stone-400 text-center">
                Client-side demonstration. No spam guaranteed. Built by Agritekh student team.
              </p>
            </form>
          </div>
        ) : (
          /* Submission Success State */
          <div className="text-center py-6">
            <div className="w-16 h-16 rounded-3xl bg-emerald-100 text-emerald-800 flex items-center justify-center mx-auto mb-4 border border-emerald-200">
              <CheckCircle2 className="w-9 h-9 text-emerald-600" />
            </div>

            <h3 className="text-2xl font-extrabold text-forest-950 font-display">
              ధన్యవాదాలు! / Thank You!
            </h3>

            <p className="mt-2 text-sm text-stone-600 leading-relaxed max-w-sm mx-auto">
              We have received your interest, <strong>{formData.name || 'Friend'}</strong>! Your thoughts from <strong>{formData.district}</strong> will directly shape the next iteration of Soil Sense.
            </p>

            <div className="mt-6 p-4 rounded-2xl bg-stone-50 border border-stone-200 text-left text-xs text-stone-600 space-y-1">
              <div><strong>Recorded Role:</strong> {formData.role}</div>
              <div><strong>Contact:</strong> {formData.phoneOrEmail}</div>
              {formData.comments && (
                <div><strong>Note:</strong> "{formData.comments}"</div>
              )}
            </div>

            <button
              onClick={handleResetAndClose}
              className="mt-6 w-full py-2.5 bg-forest-800 hover:bg-forest-900 text-white font-bold rounded-xl text-sm transition-colors"
            >
              Back to Demonstration
            </button>
          </div>
        )}

      </div>
    </div>
  );
};
