import React, { useState } from "react";
import { MapPin, Phone, Mail, MessageSquare, Clock, ShieldCheck, CheckCircle2 } from "lucide-react";

export const ContactPage: React.FC = () => {
  const [form, setForm] = useState({ name: "", phone: "", email: "", query: "" });
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) return;

    const message = `📩 *NEW WEBSITE CONTACT ENQUIRY - TISFY SHOP*
• *Name:* ${form.name}
• *Phone:* ${form.phone}
• *Email:* ${form.email || "N/A"}
• *Query:* ${form.query}`;

    const targetPhone = "916363250118";
    const url = `https://wa.me/${targetPhone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
    setSubmitted(true);
  };

  return (
    <div className="py-12 bg-white font-sans min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center max-w-2xl mx-auto space-y-2">
          <span className="text-xs uppercase font-bold tracking-widest text-amber-800 flex items-center justify-center gap-1">
            <MessageSquare className="w-4 h-4 text-amber-700" /> TISFY Concierge Service
          </span>
          <h1 className="font-serif text-3xl sm:text-5xl font-bold text-stone-900">
            Get In Touch With Our Team
          </h1>
          <p className="text-xs sm:text-sm text-stone-500 leading-relaxed">
            Whether you need product guidance, salon wholesale quotes, or batch code verification, our specialists are ready to assist you.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Direct Contact Info */}
          <div className="lg:col-span-5 space-y-6 bg-stone-50 p-8 rounded-3xl border border-stone-200/90">
            <h2 className="font-serif font-bold text-xl text-stone-900 pb-3 border-b border-stone-200">
              Official Headquarters & Trade Counter
            </h2>

            <div className="space-y-4 text-xs">
              <div className="flex gap-3 items-start">
                <div className="p-2.5 bg-amber-100 text-amber-900 rounded-xl shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-stone-900 text-sm">Physical Address</h4>
                  <p className="text-stone-600 mt-0.5 leading-relaxed">
                    301 R.K Plaza, Basement Shop B-1, Old Tharagupet, Bengaluru – 560053, Karnataka, India
                  </p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="p-2.5 bg-amber-100 text-amber-900 rounded-xl shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-stone-900 text-sm">Phone / WhatsApp Line</h4>
                  <p className="text-stone-600 mt-0.5 font-bold text-amber-900">
                    6363250118
                  </p>
                  <p className="text-[10px] text-stone-400">Available Mon-Sat (9:30 AM - 7:30 PM)</p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="p-2.5 bg-amber-100 text-amber-900 rounded-xl shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-stone-900 text-sm">Official Email</h4>
                  <p className="text-stone-600 mt-0.5 font-semibold">
                    info@tisfyshop.com
                  </p>
                </div>
              </div>
            </div>

            {/* Direct WhatsApp Callout Button */}
            <a
              href="https://wa.me/916363250118?text=Hello%20TISFY%20SHOP%2C%20I%20have%20an%20enquiry"
              target="_blank"
              rel="noopener noreferrer"
              className="w-full py-3.5 bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider rounded-2xl flex items-center justify-center gap-2 shadow-lg transition-colors"
            >
              <MessageSquare className="w-4 h-4" />
              Chat Live on WhatsApp (6363250118)
            </a>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7 bg-white p-8 rounded-3xl border border-stone-200/90 shadow-xl space-y-4">
            <h2 className="font-serif font-bold text-xl text-stone-900">
              Send a Direct Message
            </h2>

            {submitted ? (
              <div className="text-center py-12 space-y-3">
                <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
                <h3 className="font-serif font-bold text-lg text-stone-900">
                  Message Dispatched!
                </h3>
                <p className="text-xs text-stone-600 max-w-sm mx-auto">
                  Your enquiry has been formatted and opened on WhatsApp directed to 6363250118.
                </p>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="space-y-4 text-xs">
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">
                    Your Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Rahul Sharma"
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  <div>
                    <label className="block text-stone-700 font-semibold mb-1">
                      Phone / WhatsApp Number <span className="text-rose-500">*</span>
                    </label>
                    <input
                      type="tel"
                      required
                      value={form.phone}
                      onChange={(e) => setForm({ ...form, phone: e.target.value })}
                      placeholder="e.g. 9876543210"
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>

                  <div>
                    <label className="block text-stone-700 font-semibold mb-1">
                      Email Address
                    </label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={(e) => setForm({ ...form, email: e.target.value })}
                      placeholder="e.g. rahul@example.com"
                      className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-amber-500"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-stone-700 font-semibold mb-1">
                    How Can We Help You?
                  </label>
                  <textarea
                    rows={4}
                    value={form.query}
                    onChange={(e) => setForm({ ...form, query: e.target.value })}
                    placeholder="Enter details regarding product availability, salon bulk rates, or shipping status..."
                    className="w-full px-3 py-2 bg-stone-50 border border-stone-300 rounded-xl focus:outline-none"
                  ></textarea>
                </div>

                <button
                  type="submit"
                  className="w-full py-4 bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs uppercase tracking-wider rounded-2xl shadow-lg transition-colors flex items-center justify-center gap-2"
                >
                  <MessageSquare className="w-4 h-4 text-amber-300" />
                  Submit Query via WhatsApp (6363250118)
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </div>
  );
};
