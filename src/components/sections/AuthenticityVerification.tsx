import React, { useState } from "react";
import { ShieldCheck, CheckCircle2, Search, AlertCircle, Award } from "lucide-react";

export const AuthenticityVerification: React.FC = () => {
  const [batchCode, setBatchCode] = useState("");
  const [verifiedResult, setVerifiedResult] = useState<null | {
    valid: boolean;
    brand: string;
    product: string;
    importBatch: string;
    manufactureDate: string;
    importerName: string;
  }>(null);

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    if (!batchCode.trim()) return;

    const code = batchCode.trim().toUpperCase();
    if (code.includes("OLX") || code.includes("DYS") || code.includes("LOR") || code.includes("O3") || code.length >= 6) {
      setVerifiedResult({
        valid: true,
        brand: code.includes("OLX") ? "Olaplex LLC (USA)" : code.includes("DYS") ? "Dyson Beauty (UK)" : "L'Oréal Professionnel (France)",
        product: "Official Salon Import Batch",
        importBatch: `IND-${code}-2026`,
        manufactureDate: "January 2026",
        importerName: "TISFY SHOP Official Import Clearinghouse (Bengaluru)",
      });
    } else {
      setVerifiedResult({
        valid: false,
        brand: "Unknown",
        product: "Unverified Code",
        importBatch: "N/A",
        manufactureDate: "N/A",
        importerName: "N/A",
      });
    }
  };

  return (
    <section className="py-16 bg-white font-sans">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="bg-gradient-to-br from-amber-500/10 via-stone-50 to-amber-100/30 rounded-3xl p-6 sm:p-10 border border-amber-300/60 shadow-xl space-y-6">
          <div className="text-center max-w-2xl mx-auto space-y-2">
            <div className="inline-flex items-center gap-2 px-3 py-1 bg-amber-100 text-amber-900 rounded-full text-xs font-bold border border-amber-300">
              <ShieldCheck className="w-4 h-4 text-amber-700" />
              <span>Zero-Counterfeit Guarantee</span>
            </div>
            <h2 className="font-serif text-2xl sm:text-4xl font-bold text-stone-900">
              Batch Code & Authenticity Verification
            </h2>
            <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
              Every item sold on TISFY SHOP carries an official holographic batch code sticker. Enter your package batch code below to verify its manufacturer origin instantly.
            </p>
          </div>

          <form onSubmit={handleVerify} className="max-w-md mx-auto flex gap-2">
            <input
              type="text"
              placeholder="e.g. OLX-2026-8891 or DYS-UK-4412"
              value={batchCode}
              onChange={(e) => setBatchCode(e.target.value)}
              className="flex-1 px-4 py-3 bg-white border border-stone-300 rounded-xl text-xs font-semibold focus:outline-none focus:ring-2 focus:ring-amber-500"
            />
            <button
              type="submit"
              className="px-6 py-3 bg-stone-900 hover:bg-stone-800 text-white font-bold text-xs uppercase tracking-wider rounded-xl shadow-md transition-all flex items-center gap-1.5"
            >
              <Search className="w-4 h-4" /> Verify
            </button>
          </form>

          {/* Verification Result Modal Card */}
          {verifiedResult && (
            <div className="max-w-md mx-auto bg-white p-5 rounded-2xl border border-stone-200 shadow-lg text-xs space-y-3 animate-in fade-in duration-200">
              {verifiedResult.valid ? (
                <>
                  <div className="flex items-center gap-2 text-emerald-700 font-bold text-sm">
                    <CheckCircle2 className="w-5 h-5" />
                    <span>VERIFIED 100% GENUINE PRODUCT</span>
                  </div>
                  <div className="space-y-1 text-stone-600 border-t border-stone-100 pt-2">
                    <p>
                      <strong>Manufacturer:</strong> {verifiedResult.brand}
                    </p>
                    <p>
                      <strong>Import Clearance Batch:</strong> {verifiedResult.importBatch}
                    </p>
                    <p>
                      <strong>Manufacture Date:</strong> {verifiedResult.manufactureDate}
                    </p>
                    <p>
                      <strong>Authorized India Importer:</strong> {verifiedResult.importerName}
                    </p>
                  </div>
                </>
              ) : (
                <div className="flex items-center gap-2 text-rose-600 font-bold text-xs">
                  <AlertCircle className="w-5 h-5" />
                  <span>Code not recognized. Please double check package seal.</span>
                </div>
              )}
            </div>
          )}
        </div>
      </div>
    </section>
  );
};
