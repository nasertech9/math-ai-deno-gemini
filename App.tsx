
import React, { useState, useEffect } from 'react';
import { AppStatus, MathSolution, AppView, User } from './types';
import { solveMathProblem } from './services/geminiService';
import SolutionDisplay from './components/SolutionDisplay';
import AuthView from './components/AuthView';
import UpgradeView from './components/UpgradeView';

const App: React.FC = () => {
  const [input, setInput] = useState('');
  const [status, setStatus] = useState<AppStatus>(AppStatus.IDLE);
  const [currentSolution, setCurrentSolution] = useState<MathSolution | null>(null);
  const [history, setHistory] = useState<MathSolution[]>([]);
  const [error, setError] = useState<string | null>(null);
  
  const [view, setView] = useState<AppView>('SOLVER');
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const savedHistory = localStorage.getItem('mathvortex_history');
    if (savedHistory) {
      try {
        setHistory(JSON.parse(savedHistory));
      } catch (e) { console.error(e); }
    }
    const savedUser = localStorage.getItem('mathvortex_user');
    if (savedUser) {
      try { setUser(JSON.parse(savedUser)); } catch (e) { console.error(e); }
    }
  }, []);

  const saveToHistory = (solution: MathSolution) => {
    const newHistory = [solution, ...history].slice(0, 10);
    setHistory(newHistory);
    localStorage.setItem('mathvortex_history', JSON.stringify(newHistory));
  };

  const handleSolve = async () => {
    if (!input.trim()) return;
    setStatus(AppStatus.LOADING);
    setError(null);
    try {
      const result = await solveMathProblem(input);
      setCurrentSolution(result);
      saveToHistory(result);
      setStatus(AppStatus.SUCCESS);
    } catch (err: any) {
      setError(err.message || "An unexpected error occurred.");
      setStatus(AppStatus.ERROR);
    }
  };

  const handleAuthSuccess = (name: string, email: string) => {
    const newUser = { name, email, isPro: false };
    setUser(newUser);
    localStorage.setItem('mathvortex_user', JSON.stringify(newUser));
    setView('SOLVER');
  };

  const handleUpgradeSuccess = () => {
    if (user) {
      const updatedUser = { ...user, isPro: true };
      setUser(updatedUser);
      localStorage.setItem('mathvortex_user', JSON.stringify(updatedUser));
    }
    setView('SOLVER');
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('mathvortex_user');
    setView('SOLVER');
  };

  return (
    <div className="min-h-screen flex flex-col items-center p-4 md:p-8">
      {/* Header */}
      <header className="w-full max-w-5xl flex flex-col md:flex-row justify-between items-center mb-12 gap-4">
        <div className="flex items-center gap-3 cursor-pointer" onClick={() => setView('SOLVER')}>
          <div className="w-12 h-12 bg-indigo-600 rounded-2xl flex items-center justify-center shadow-lg shadow-indigo-500/50">
            <svg className="w-8 h-8 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M11 4a2 2 0 114 0v1a1 1 0 001 1h3a1 1 0 011 1v3a1 1 0 01-1 1h-1a2 2 0 100 4h1a1 1 0 011 1v3a1 1 0 01-1 1h-3a1 1 0 01-1-1v-1a2 2 0 10-4 0v1a1 1 0 01-1 1H7a1 1 0 01-1-1v-3a1 1 0 00-1-1H4a2 2 0 110-4h1a1 1 0 001-1V7a1 1 0 011-1h3a1 1 0 001-1V4z" />
            </svg>
          </div>
          <h1 className="text-3xl font-black tracking-tight bg-clip-text text-transparent bg-gradient-to-r from-white to-gray-400">
            MathVortex <span className="text-indigo-500">AI</span>
          </h1>
        </div>

        <div className="flex items-center gap-4">
          {user ? (
            <>
              {!user.isPro && (
                <button 
                  onClick={() => setView('UPGRADE')}
                  className="px-5 py-2 bg-gradient-to-r from-indigo-600 to-purple-600 rounded-xl text-xs font-bold text-white shadow-lg hover:shadow-indigo-500/30 transition-all active:scale-95"
                >
                  UPGRADE PRO
                </button>
              )}
              <div className="flex items-center gap-3 glass px-4 py-2 rounded-2xl border-white/5">
                <div className="text-right">
                  <p className="text-[10px] text-gray-500 font-bold uppercase tracking-widest">{user.isPro ? 'PRO PLAN' : 'FREE PLAN'}</p>
                  <p className="text-sm font-semibold text-white">{user.name}</p>
                </div>
                <button onClick={logout} className="p-2 hover:bg-white/5 rounded-lg transition-colors text-gray-500 hover:text-red-400">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" /></svg>
                </button>
              </div>
            </>
          ) : (
            <div className="flex gap-2">
              <button 
                onClick={() => setView('SIGN_IN')}
                className="px-6 py-2 border border-white/10 hover:border-white/20 rounded-xl text-sm font-bold text-gray-300 transition-all"
              >
                Sign In
              </button>
              <button 
                onClick={() => setView('SIGN_UP')}
                className="px-6 py-2 bg-indigo-600 hover:bg-indigo-500 rounded-xl text-sm font-bold text-white shadow-lg shadow-indigo-500/20 transition-all"
              >
                Sign Up
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="w-full max-w-5xl flex flex-col gap-8">
        {view === 'SIGN_IN' && <AuthView mode="SIGN_IN" onSwitch={setView} onSuccess={handleAuthSuccess} />}
        {view === 'SIGN_UP' && <AuthView mode="SIGN_UP" onSwitch={setView} onSuccess={handleAuthSuccess} />}
        {view === 'UPGRADE' && <UpgradeView onCancel={() => setView('SOLVER')} onSuccess={handleUpgradeSuccess} />}
        
        {view === 'SOLVER' && (
          <>
            {/* Input Section */}
            <section className="glass rounded-3xl p-1 shadow-2xl">
              <div className="bg-[#0b0f1a] rounded-[22px] p-6 space-y-4">
                <textarea
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Enter your math problem here... (e.g., 'Integral of sin(x)cos(x)dx' or 'Solve for x: x^2-5x+6=0')"
                  className="w-full h-32 bg-transparent text-lg text-gray-200 placeholder-gray-600 focus:outline-none resize-none"
                />
                <div className="flex justify-between items-center">
                  <p className="text-xs text-gray-500 italic">Powered by Gemini 3 Pro Reasoning Engine.</p>
                  <button
                    onClick={handleSolve}
                    disabled={status === AppStatus.LOADING || !input.trim()}
                    className="group relative px-8 py-3 bg-indigo-600 hover:bg-indigo-500 disabled:bg-gray-800 disabled:text-gray-600 rounded-xl font-bold transition-all duration-300 flex items-center gap-2"
                  >
                    {status === AppStatus.LOADING ? (
                      <div className="flex items-center gap-2">
                        <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin" />
                        Solving...
                      </div>
                    ) : (
                      <>Solve Problem <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" /></svg></>
                    )}
                  </button>
                </div>
              </div>
            </section>

            {/* Error Message */}
            {status === AppStatus.ERROR && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-400 text-sm flex items-center gap-3">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 9v2m0 4h.01m-6.938 4h13.856c1.54 0 2.502-1.667 1.732-3L13.732 4c-.77-1.333-2.694-1.333-3.464 0L3.34 16c-.77 1.333.192 3 1.732 3z" /></svg>
                {error}
              </div>
            )}

            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              <div className="lg:col-span-2 space-y-8">
                {currentSolution ? <SolutionDisplay solution={currentSolution} /> : (
                  <div className="glass rounded-3xl p-20 text-center border-dashed border-gray-800">
                    <h3 className="text-xl font-bold text-gray-300 mb-2">Equation Laboratory</h3>
                    <p className="text-gray-500 max-w-sm mx-auto">Input complex calculus, algebra, or geometry problems for full breakdown.</p>
                  </div>
                )}
              </div>
              <aside className="lg:col-span-1">
                <div className="sticky top-8 space-y-6">
                  <div className="glass rounded-2xl p-6">
                    <h3 className="text-sm font-bold text-gray-400 uppercase tracking-widest mb-4">History</h3>
                    <div className="space-y-3">
                      {history.length === 0 ? <p className="text-gray-600 text-xs">No entries found.</p> : history.map((item) => (
                        <button key={item.id} onClick={() => { setCurrentSolution(item); setStatus(AppStatus.SUCCESS); }} className={`w-full text-left p-3 rounded-xl transition-all border ${currentSolution?.id === item.id ? 'bg-indigo-500/10 border-indigo-500/30 text-indigo-400' : 'bg-white/5 border-transparent text-gray-400'}`}>
                          <p className="text-xs font-medium truncate">{item.question}</p>
                        </button>
                      ))}
                    </div>
                  </div>
                </div>
              </aside>
            </div>
          </>
        )}
      </main>

      <footer className="w-full max-w-5xl mt-20 pt-8 border-t border-gray-900 flex justify-between items-center text-gray-600 text-[10px] uppercase tracking-widest mb-10">
        <p>&copy; 2026 MathVortex</p>
        <div className="flex gap-6">
          <a href="#" className="hover:text-indigo-400">Security</a>
          <a href="#" className="hover:text-indigo-400">Terms</a>
        </div>
      </footer>
    </div>
  );
};

export default App;
