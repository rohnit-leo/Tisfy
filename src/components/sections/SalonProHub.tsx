import React, { useState } from "react";
import { Scissors, Building2, ShieldCheck, CheckCircle2, MessageSquare, ArrowRight, Percent } from "lucide-react";

export const SalonProHub: React.FC = () => {
  const [salonName, setSalonName] = useState("");
  const [ownerName, setOwnerName] = useState("");
  const [phone, setPhone] = useState("");
  const [city, setCity] = useState("Bengaluru");
  const [gstin, setGstin] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmitPartnership = (e: React.FormEvent) => {
    e.preventDefault();
    if (!salonName || !phone) return;

    const message = `💈 *NEW SALON PRO WHOLESALE ENQUIRY - TISFY SHOP*
-----------------------------------
• *Salon Name:* ${salonName}
• *Owner / Stylist:* ${ownerName}
• *Phone:* ${phone}
• *City:* ${city}
• *GSTIN:* ${gstin || "Not provided"}
-----------------------------------
I am interested in opening a Salon Pro Wholesale Backbar account with TISFY SHOP for tier-1 pricing and GST tax invoices.`;

    const targetPhone = "916363250118";
    const url = `https://wa.me/${targetPhone}?text=${encodeURIComponent(message)}`;
    window.open(url, "_blank");
    setSubmitted(true);
  };

  return (
    <section className="py-16 bg-stone-900 text-white font-sans">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          {/* Left Column: Salon Pro Benefits */}
          <div className="lg:col-span-6 space-y-6">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-500/20 text-amber-300 rounded-full text-xs font-bold border border-amber-500/30">
              <Scissors className="w-4 h-4 text-amber-400" />
              <span>Dedicated Portal for Salons & Hair Artists</span>
            </div>

            <h2 className="font-serif text-3xl sm:text-5xl font-bold tracking-tight text-white leading-tight">
              Power Your Salon Backbar With Wholesale Rates.
            </h2>

            <p className="text-xs sm:text-sm text-stone-300 leading-relaxed">
              TISFY SHOP is the official supply partner for over 5,000 top salons in Bengaluru, Mumbai, Delhi, and Hyderabad. Access backbar 1L & 5L salon sizes, GST invoices for tax credits, and priority dispatch.
            </p>

            <div className="space-y-4 pt-2">
              <div className="flex gap-3 items-start">
                <div className="p-2 bg-amber-500/20 text-amber-300 rounded-xl shrink-0">
                  <Percent className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-white">Up to 30% Wholesale Discount</h4>
                  <p className="text-xs text-stone-400">
                    Tiered pricing structure for high-volume backbar shampoos, hair color, and keratin kits.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="p-2 bg-amber-500/20 text-amber-300 rounded-xl shrink-0">
                  <Building2 className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-white">100% GST Tax Invoicing</h4>
                  <p className="text-xs text-stone-400">
                    Receive complete B2B GST tax invoices with every purchase to claim input tax credits effortlessly.
                  </p>
                </div>
              </div>

              <div className="flex gap-3 items-start">
                <div className="p-2 bg-amber-500/20 text-amber-300 rounded-xl shrink-0">
                  <ShieldCheck className="w-5 h-5" />
                </div>
                <div>
                  <h4 className="font-serif font-bold text-sm text-white">Dedicated Salon Relationship Manager</h4>
                  <p className="text-xs text-stone-400">
                    Direct phone & WhatsApp contact with our Bengaluru distribution hub for same-day dispatch.
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Right Column: Salon Pro Registration Form */}
          <div className="lg:col-span-6 bg-stone-950 p-6 sm:p-8 rounded-3xl border border-stone-800 shadow-2xl space-y-4">
            <h3 className="font-serif font-bold text-xl text-amber-200">
              Apply for Salon Pro Wholesale Account
            </h3>
            <p className="text-xs text-stone-400">
              Fill out your salon details below. Our wholesale manager will activate your pricing on WhatsApp instantly.
            </p>

            <form onSubmit={handleSubmitPartnership} className="space-y-3 text-xs">
              <div>
                <label className="block text-stone-300 font-semibold mb-1">
                  Salon / Studio Name <span className="text-rose-400">*</span>
                </label>
                <input
                  type="text"
                  required
                  value={salonName}
                  onChange={(e) => setSalonName(e.target.value)}
                  placeholder="e.g. Velvet Locks Luxury Salon"
                  className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-white focus:outline-none focus:border-amber-500"
                />
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-300 font-semibold mb-1">
                    Owner / Lead Stylist Name
                  </label>
                  <input
                    type="text"
                    value={ownerName}
                    onChange={(e) => setOwnerName(e.target.value)}
                    placeholder="e.g. Rajesh Kumar"
                    className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-white focus:outline-none focus:border-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-stone-300 font-semibold mb-1">
                    WhatsApp Number <span className="text-rose-400">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="e.g. 6363250118"
                    className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-white focus:outline-none focus:border-amber-500"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-300 font-semibold mb-1">City</label>
                  <input
                    type="text"
                    value={city}
                    onChange={(e) => setCity(e.target.value)}
                    className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-white focus:outline-none"
                  />
                </div>

                <div>
                  <label className="block text-stone-300 font-semibold mb-1">
                    GSTIN (Optional)
                  </label>
                  <input
                    type="text"
                    value={gstin}
                    onChange={(e) => setGstin(e.target.value)}
                    placeholder="e.g. 29ABCDE1234F1ZH"
                    className="w-full px-3 py-2 bg-stone-900 border border-stone-700 rounded-xl text-white focus:outline-none"
                  />
                </div>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-gradient-to-r from-amber-500 to-amber-600 hover:from-amber-600 text-stone-950 font-bold text-xs uppercase tracking-wider rounded-xl shadow-lg flex items-center justify-center gap-2 transition-all mt-4"
              >
                <MessageSquare className="w-4 h-4 text-stone-950" />
                <span>Submit Application to WhatsApp (6363250118)</span>
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};
