import React, { useState } from "react";
import { MessageSquare, Scissors, RefreshCcw, HelpCircle, PhoneCall, Truck, ShieldCheck, CheckCircle2 } from "lucide-react";

export const InteractiveFormsSection: React.FC = () => {
  const [activeFormTab, setActiveFormTab] = useState<
    "wholesale" | "consultation" | "distributor" | "return" | "callback"
  >("wholesale");

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    city: "Bengaluru",
    subject: "",
    message: "",
    orderId: "",
  });

  const [submitted, setSubmitted] = useState(false);

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setForm({ ...form, [e.target.value]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!form.name || !form.phone) {
      alert("Please enter your Name and Phone Number.");
      return;
    }

    let payload = "";
    if (activeFormTab === "wholesale") {
      payload = `💈 *SALON PRO WHOLESALE ENQUIRY - TISFY SHOP*
Name: ${form.name}
Phone: ${form.phone}
Email: ${form.email || "N/A"}
City: ${form.city}
Note: ${form.message || "Requesting wholesale price list for backbar products."}`;
    } else if (activeFormTab === "consultation") {
      payload = `✨ *PRODUCT & FORMULATION CONSULTATION*
Name: ${form.name}
Phone: ${form.phone}
Query: ${form.message}`;
    } else if (activeFormTab === "distributor") {
      payload = `🏢 *DISTRIBUTOR PARTNERSHIP REQUEST*
Name: ${form.name}
Phone: ${form.phone}
City: ${form.city}
Proposal: ${form.message}`;
    } else if (activeFormTab === "return") {
      payload = `📦 *RETURN / AUTHENTICITY CLAIM*
Order ID: ${form.orderId || "N/A"}
Name: ${form.name}
Phone: ${form.phone}
Issue: ${form.message}`;
    } else {
      payload = `📞 *INSTANT CALLBACK REQUEST*
Name: ${form.name}
Phone: ${form.phone}
Preferred Time: ${form.message || "ASAP"}`;
    }

    const targetPhone = "916363250118";
    const url = `https://wa.me/${targetPhone}?text=${encodeURIComponent(payload)}`;
    window.open(url, "_blank");
    setSubmitted(true);
  };

  return (
    <section className="py-16 bg-white font-sans">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-stone-50 rounded-3xl p-6 sm:p-10 border border-stone-200/90 shadow-xl space-y-6">
          <div className="text-center max-w-xl mx-auto space-y-2">
            <span className="text-xs uppercase font-bold tracking-widest text-amber-800 flex items-center justify-center gap-1">
              <MessageSquare className="w-3.5 h-3.5" /> Instant Support Center
            </span>
            <h2 className="font-serif text-2xl sm:text-3xl font-bold text-stone-900">
              How Can Our Beauty Specialists Assist You?
            </h2>
            <p className="text-xs text-stone-500">
              Select your query type below. All submissions are processed directly via TISFY SHOP WhatsApp Helpline (6363250118).
            </p>
          </div>

          {/* Form Tabs Bar */}
          <div className="flex flex-wrap justify-center gap-2 border-b border-black/5 pb-4 text-xs font-semibold">
            <button
              onClick={() => { setActiveFormTab("wholesale"); setSubmitted(false); }}
              className={`px-3.5 py-2 rounded-xl transition-all ${
                activeFormTab === "wholesale"
                  ? "bg-[#C5A059] text-white font-bold shadow-xs"
                  : "bg-white text-[#141414]/70 hover:bg-[#F5F2ED]"
              }`}
            >
              Salon Pro Wholesale
            </button>
            <button
              onClick={() => { setActiveFormTab("consultation"); setSubmitted(false); }}
              className={`px-3.5 py-2 rounded-xl transition-all ${
                activeFormTab === "consultation"
                  ? "bg-[#C5A059] text-white font-bold shadow-xs"
                  : "bg-white text-[#141414]/70 hover:bg-[#F5F2ED]"
              }`}
            >
              Product Consultation
            </button>
            <button
              onClick={() => { setActiveFormTab("distributor"); setSubmitted(false); }}
              className={`px-3.5 py-2 rounded-xl transition-all ${
                activeFormTab === "distributor"
                  ? "bg-[#C5A059] text-white font-bold shadow-xs"
                  : "bg-white text-[#141414]/70 hover:bg-[#F5F2ED]"
              }`}
            >
              Become Distributor
            </button>
            <button
              onClick={() => { setActiveFormTab("return"); setSubmitted(false); }}
              className={`px-3.5 py-2 rounded-xl transition-all ${
                activeFormTab === "return"
                  ? "bg-[#C5A059] text-white font-bold shadow-xs"
                  : "bg-white text-[#141414]/70 hover:bg-[#F5F2ED]"
              }`}
            >
              Return / Claim
            </button>
            <button
              onClick={() => { setActiveFormTab("callback"); setSubmitted(false); }}
              className={`px-3.5 py-2 rounded-xl transition-all ${
                activeFormTab === "callback"
                  ? "bg-[#C5A059] text-white font-bold shadow-xs"
                  : "bg-white text-[#141414]/70 hover:bg-[#F5F2ED]"
              }`}
            >
              Instant Callback
            </button>
          </div>

          {submitted ? (
            <div className="text-center py-8 space-y-3">
              <CheckCircle2 className="w-12 h-12 text-emerald-600 mx-auto" />
              <h3 className="font-serif font-bold text-lg text-stone-900">
                Enquiry Sent to WhatsApp!
              </h3>
              <p className="text-xs text-stone-600 max-w-sm mx-auto">
                Your message payload has been sent to our WhatsApp helpline on 6363250118.
              </p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4 text-xs max-w-lg mx-auto">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">
                    Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    placeholder="e.g. Ananya Sen"
                    className="w-full px-3 py-2 bg-white border border-stone-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>

                <div>
                  <label className="block text-stone-700 font-semibold mb-1">
                    WhatsApp Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="tel"
                    required
                    value={form.phone}
                    onChange={(e) => setForm({ ...form, phone: e.target.value })}
                    placeholder="e.g. 6363250118"
                    className="w-full px-3 py-2 bg-white border border-stone-300 rounded-xl focus:outline-none focus:ring-1 focus:ring-amber-500"
                  />
                </div>
              </div>

              {activeFormTab === "return" && (
                <div>
                  <label className="block text-stone-700 font-semibold mb-1">
                    Order ID (if applicable)
                  </label>
                  <input
                    type="text"
                    value={form.orderId}
                    onChange={(e) => setForm({ ...form, orderId: e.target.value })}
                    placeholder="e.g. TISFY-881920"
                    className="w-full px-3 py-2 bg-white border border-stone-300 rounded-xl focus:outline-none"
                  />
                </div>
              )}

              <div>
                <label className="block text-stone-700 font-semibold mb-1">
                  Message / Details
                </label>
                <textarea
                  rows={3}
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  placeholder="Describe your request..."
                  className="w-full px-3 py-2 bg-white border border-stone-300 rounded-xl focus:outline-none"
                ></textarea>
              </div>

              <button
                type="submit"
                className="w-full py-3.5 bg-emerald-700 hover:bg-emerald-600 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md flex items-center justify-center gap-2 transition-all"
              >
                <MessageSquare className="w-4 h-4" />
                <span>Submit to WhatsApp Helpline (6363250118)</span>
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
};
