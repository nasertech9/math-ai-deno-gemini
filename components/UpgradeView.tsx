
import React, { useState } from 'react';

interface UpgradeViewProps {
  onSuccess: () => void;
  onCancel: () => void;
}

const UpgradeView: React.FC<UpgradeViewProps> = ({ onSuccess, onCancel }) => {
  const [cardNum, setCardNum] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');
  const [phone, setPhone] = useState('');

  const formatCard = (val: string) => val.replace(/\D/g, '').replace(/(.{4})/g, '$1 ').trim().slice(0, 19);
  const formatExpiry = (val: string) => val.replace(/\D/g, '').replace(/(.{2})/g, '$1/').trim().slice(0, 5);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSuccess();
  };

  return (
    <div className="w-full max-w-2xl mx-auto animate-in fade-in slide-in-from-bottom-8 duration-500">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start">
        <div className="space-y-6">
          <h2 className="text-4xl font-black text-white leading-tight">
            Unlock <span className="text-indigo-500">Pro</span> Infinity Powers.
          </h2>
          <ul className="space-y-4">
            {[
              "Unlimited Math Solving",
              "Advanced Calculus & Statistics",
              "Real-time Audio Explanations",
              "Priority Neural Processing",
              "Cloud Solution Archive"
            ].map((feature, i) => (
              <li key={i} className="flex items-center gap-3 text-gray-300">
                <div className="w-5 h-5 bg-indigo-500/20 rounded-full flex items-center justify-center">
                  <svg className="w-3 h-3 text-indigo-400" fill="currentColor" viewBox="0 0 20 20"><path d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z"/></svg>
                </div>
                {feature}
              </li>
            ))}
          </ul>
          <div className="p-6 rounded-2xl bg-indigo-500/10 border border-indigo-500/20">
            <p className="text-sm text-gray-400 italic">"The speed of Gemini 3 Pro combined with MathVortex Pro is game-changing for my PhD research."</p>
            <p className="text-xs font-bold text-indigo-400 mt-2">— Sarah Jenkins, Quantum Lead</p>
          </div>
        </div>

        <div className="glass p-8 rounded-[2rem] border-white/10 shadow-2xl">
          <div className="flex justify-between items-center mb-6">
            <h3 className="text-xl font-bold text-white">Secure Checkout</h3>
            <span className="text-sm font-mono text-gray-500">$19.99/mo</span>
          </div>

          <form onSubmit={handleSubmit} className="space-y-4">
            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Card Number</label>
              <input
                type="text"
                required
                value={cardNum}
                onChange={(e) => setCardNum(formatCard(e.target.value))}
                placeholder="0000 0000 0000 0000"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-mono focus:border-indigo-500 outline-none"
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Expiry Date</label>
                <input
                  type="text"
                  required
                  value={expiry}
                  onChange={(e) => setExpiry(formatExpiry(e.target.value))}
                  placeholder="MM/YY"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-mono focus:border-indigo-500 outline-none"
                />
              </div>
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">CVV</label>
                <input
                  type="text"
                  required
                  maxLength={3}
                  value={cvv}
                  onChange={(e) => setCvv(e.target.value.replace(/\D/g, ''))}
                  placeholder="123"
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white font-mono focus:border-indigo-500 outline-none"
                />
              </div>
            </div>

            <div className="space-y-1">
              <label className="text-[10px] font-bold text-gray-500 uppercase tracking-widest ml-1">Phone Number</label>
              <input
                type="tel"
                required
                value={phone}
                onChange={(e) => setPhone(e.target.value)}
                placeholder="+1 (555) 000-0000"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:border-indigo-500 outline-none"
              />
            </div>

            <div className="pt-4 space-y-3">
              <button
                type="submit"
                className="w-full bg-indigo-600 hover:bg-indigo-500 py-4 rounded-xl font-bold text-white shadow-lg shadow-indigo-500/20 transition-all active:scale-[0.98]"
              >
                Complete Upgrade
              </button>
              <button
                type="button"
                onClick={onCancel}
                className="w-full bg-transparent border border-white/5 hover:bg-white/5 py-4 rounded-xl font-bold text-gray-400 transition-all"
              >
                Cancel
              </button>
            </div>
          </form>

          <div className="mt-6 flex justify-center items-center gap-4 opacity-30 grayscale hover:grayscale-0 transition-all">
            <svg className="w-8 h-8" viewBox="0 0 24 24" fill="white"><path d="M15.82 10.09c0 .07 0 .15-.01.21-.14 1.1-.99 1.94-2.1 2.1-.06.01-.13.01-.21.01H12.2V12.4h1.3c.53 0 .97-.44.97-.97s-.44-.97-.97-.97H12.2V9.12h1.3c1.11 0 1.96.84 2.1 1.94.01.07.01.14.01.21z"/><path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.32 12.33h-4.44V18h-1.32v-3.67H7.12V13h2.44v-4.32H7.12V7.33h2.44V3h1.32v4.33h4.44V8.67h-4.44v4.32h4.44v1.34z"/></svg>
            <svg className="w-10 h-10" fill="currentColor" viewBox="0 0 40 40"><path d="M26.7 20l-4.5-8.5c-.3-.5-.7-.8-1.2-.8h-9c-.8 0-1.5.7-1.5 1.5v15.6c0 .8.7 1.5 1.5 1.5h15.6c.8 0 1.5-.7 1.5-1.5V21.2c0-.5-.3-.9-.6-1.2z"/></svg>
            <svg className="w-12 h-12" fill="currentColor" viewBox="0 0 512 512"><path d="M344.224 304.305c-11.232 0-20.336-9.104-20.336-20.336s9.104-20.336 20.336-20.336c11.232 0 20.336 9.104 20.336 20.336s-9.104 20.336-20.336 20.336zm40.672-101.68c-11.232 0-20.336-9.104-20.336-20.336s9.104-20.336 20.336-20.336c11.232 0 20.336 9.104 20.336 20.336s-9.104 20.336-20.336 20.336z"/></svg>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UpgradeView;
