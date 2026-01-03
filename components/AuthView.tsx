
import React, { useState } from 'react';
import { AppView } from '../types';

interface AuthViewProps {
  mode: 'SIGN_IN' | 'SIGN_UP';
  onSwitch: (view: AppView) => void;
  onSuccess: (name: string, email: string) => void;
}

const AuthView: React.FC<AuthViewProps> = ({ mode, onSwitch, onSuccess }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [name, setName] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSuccess(name || email.split('@')[0], email);
  };

  return (
    <div className="w-full max-w-md mx-auto animate-in fade-in zoom-in-95 duration-500">
      <div className="glass p-8 rounded-[2rem] border-white/10 shadow-2xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-32 h-32 bg-indigo-500/10 blur-3xl -z-10" />
        
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold text-white mb-2">
            {mode === 'SIGN_IN' ? 'Welcome Back' : 'Join MathVortex'}
          </h2>
          <p className="text-gray-400 text-sm">
            {mode === 'SIGN_IN' ? 'Enter your credentials to continue' : 'Create an account to save your progress'}
          </p>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {mode === 'SIGN_UP' && (
            <div className="space-y-1">
              <label className="text-xs font-semibold text-gray-500 uppercase ml-1">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="John Doe"
                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors"
              />
            </div>
          )}
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-500 uppercase ml-1">Email Address</label>
            <input
              type="email"
              required
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="name@example.com"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>
          <div className="space-y-1">
            <label className="text-xs font-semibold text-gray-500 uppercase ml-1">Password</label>
            <input
              type="password"
              required
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-white focus:outline-none focus:border-indigo-500 transition-colors"
            />
          </div>

          <button
            type="submit"
            className="w-full bg-indigo-600 hover:bg-indigo-500 py-4 rounded-xl font-bold text-white shadow-lg shadow-indigo-500/20 transition-all active:scale-[0.98] mt-4"
          >
            {mode === 'SIGN_IN' ? 'Sign In' : 'Create Account'}
          </button>
        </form>

        <div className="mt-8 pt-6 border-t border-white/5 text-center">
          <p className="text-gray-500 text-sm mb-4">Or connect with</p>
          <div className="flex justify-center gap-4">
            <button className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors">
              <svg className="w-5 h-5 text-white" viewBox="0 0 24 24" fill="currentColor"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.909 3.164-1.908 4.164-1.258 1.258-3.212 2.623-6.852 2.623-5.523 0-10.08-4.437-10.08-9.96s4.557-9.96 10.08-9.96c3.042 0 5.281 1.18 6.941 2.76l2.32-2.32C18.441 1.24 15.72 0 12.48 0 6.12 0 1.08 5.16 1.08 11.52s5.04 11.52 11.4 11.52c3.48 0 6.12-1.12 8.12-3.2 2.08-2.08 2.72-4.96 2.72-7.32 0-.72-.08-1.4-.2-2.12h-10.64z"/></svg>
            </button>
            <button className="p-3 bg-white/5 border border-white/10 rounded-xl hover:bg-white/10 transition-colors">
               <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2C6.477 2 2 6.477 2 12c0 4.418 2.865 8.166 6.839 9.489.5.092.682-.217.682-.482 0-.237-.008-.866-.013-1.7-2.782.604-3.369-1.34-3.369-1.34-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.03 1.531 1.03.892 1.529 2.341 1.087 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482C19.138 20.161 22 16.416 22 12c0-5.523-4.477-10-10-10z"/></svg>
            </button>
          </div>
          <p className="mt-8 text-gray-400 text-sm">
            {mode === 'SIGN_IN' ? "Don't have an account?" : "Already have an account?"}
            <button
              onClick={() => onSwitch(mode === 'SIGN_IN' ? 'SIGN_UP' : 'SIGN_IN')}
              className="text-indigo-400 font-bold ml-1 hover:underline"
            >
              {mode === 'SIGN_IN' ? 'Sign Up' : 'Sign In'}
            </button>
          </p>
        </div>
      </div>
    </div>
  );
};

export default AuthView;
