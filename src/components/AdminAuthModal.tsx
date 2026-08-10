import React, { useState } from "react";
import { Lock, X } from "lucide-react";

interface AdminAuthModalProps {
  onSuccess: () => void;
  onCancel: () => void;
}

export const AdminAuthModal: React.FC<AdminAuthModalProps> = ({ onSuccess, onCancel }) => {
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (password === "Rajpur0hit@") {
      onSuccess();
    } else {
      setError("Incorrect password");
      setPassword("");
    }
  };

  return (
    <div className="fixed inset-0 z-[100] bg-black/60 backdrop-blur-sm flex items-center justify-center p-4">
      <div className="bg-white rounded-xl shadow-2xl max-w-sm w-full p-6 animate-in zoom-in-95 relative">
        <button
          onClick={onCancel}
          className="absolute top-4 right-4 text-gray-400 hover:text-gray-900"
        >
          <X className="w-5 h-5" />
        </button>
        <div className="text-center mb-6">
          <div className="w-12 h-12 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <Lock className="w-6 h-6 text-gray-900" />
          </div>
          <h2 className="text-xl font-bold text-gray-900">Admin Login</h2>
          <p className="text-xs text-gray-500 mt-1">Enter your password to access the CRM.</p>
        </div>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <input
              type="password"
              placeholder="Password"
              value={password}
              onChange={(e) => {
                setPassword(e.target.value);
                setError("");
              }}
              className="w-full px-4 py-3 bg-gray-50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-gray-900 focus:bg-white transition-all text-sm"
              autoFocus
            />
            {error && <p className="text-rose-500 text-[10px] mt-1.5 ml-1 font-semibold">{error}</p>}
          </div>
          <button
            type="submit"
            className="w-full py-3 bg-gray-900 text-white font-bold text-sm rounded-lg hover:bg-black transition-colors"
          >
            Access CRM
          </button>
        </form>
      </div>
    </div>
  );
};
