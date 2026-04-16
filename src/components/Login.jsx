import React, { useState } from 'react';
import { useAuth } from '../context/AuthContext';
import { Lock, Mail, ChevronRight, Calculator, ShieldCheck } from 'lucide-react';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    const success = await login(email, password);
    if (!success) {
      setError('Invalid credentials. Access Denied.');
    }
    setLoading(false);
  };

  return (
    <div className="min-h-screen bg-slate-950 flex relative overflow-hidden font-sans">
      {/* Dynamic Background */}
      <div className="absolute inset-0 z-0">
        <div className="absolute top-0 -left-4 w-96 h-96 bg-ca-primary rounded-full mix-blend-multiply opacity-20 animate-pulse blur-3xl" />
        <div className="absolute bottom-0 -right-4 w-96 h-96 bg-amber-600 rounded-full mix-blend-multiply opacity-20 animate-pulse blur-3xl delay-700" />
      </div>

      <div className="flex-1 hidden lg:flex flex-col justify-center items-center p-20 text-white z-10 relative bg-slate-900/40 backdrop-blur-xl border-r border-slate-800">
         <div className="max-w-xl text-center">
            <div className="w-24 h-24 bg-white rounded-2xl flex items-center justify-center mb-10 mx-auto shadow-2xl border-4 border-amber-500 transform -rotate-3 hover:rotate-0 transition-transform duration-500">
               <Calculator className="text-slate-900" size={56} />
            </div>
            <h1 className="text-6xl font-black mb-8 leading-tight tracking-tighter">
              CA <span className="text-amber-500">Manthan</span> Ruparelia
            </h1>
            <p className="text-xl text-slate-400 font-medium leading-relaxed italic">
              "Precision in Accounting, Excellence in Governance. Empowering your financial future through dedicated consultancy and audit services."
            </p>
            <div className="mt-16 flex justify-center gap-12 border-t border-slate-800 pt-16">
               <div className="flex flex-col items-center">
                  <span className="text-3xl font-black text-white italic">25+</span>
                  <span className="text-xs uppercase tracking-widest text-slate-500 mt-2 font-bold">Years Experience</span>
               </div>
               <div className="flex flex-col items-center border-x border-slate-800 px-12">
                  <span className="text-3xl font-black text-white italic">500+</span>
                  <span className="text-xs uppercase tracking-widest text-slate-500 mt-2 font-bold">Client Portfolios</span>
               </div>
               <div className="flex flex-col items-center">
                  <span className="text-3xl font-black text-white italic">15+</span>
                  <span className="text-xs uppercase tracking-widest text-slate-500 mt-2 font-bold">Expert Partners</span>
               </div>
            </div>
         </div>
      </div>

      <div className="flex-1 flex flex-col justify-center items-center p-8 z-10 relative">
        <div className="w-full max-w-md space-y-12">
          <div className="text-center lg:hidden">
             <h2 className="text-4xl font-black text-white mb-2">MR Firm</h2>
             <p className="text-slate-500 text-sm italic">Chartered Accountants</p>
          </div>

          <div className="bg-slate-900/80 p-12 rounded-[40px] shadow-2xl border border-slate-800 backdrop-blur-3xl transform transition-all hover:border-slate-700">
            <div className="mb-10 text-center">
               <ShieldCheck size={48} className="text-emerald-500 mx-auto mb-4 drop-shadow-[0_0_15px_rgba(16,185,129,0.3)]" />
               <h2 className="text-3xl font-black text-white tracking-tight">Security Portal</h2>
               <p className="text-slate-500 mt-2 font-bold text-xs uppercase tracking-widest">Authorized Personnel Only</p>
            </div>

            <form onSubmit={handleSubmit} className="space-y-8">
              <div className="space-y-3">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Email Identifier</label>
                <div className="relative group">
                  <Mail className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-amber-500 transition-colors" size={20} />
                  <input
                    type="email"
                    required
                    placeholder="name@ca.com"
                    className="w-full bg-slate-800/50 border border-slate-700 px-12 py-4 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-all font-bold tracking-wide"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <label className="text-xs font-black text-slate-500 uppercase tracking-widest ml-1">Access Token</label>
                <div className="relative group">
                  <Lock className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 group-focus-within:text-amber-500 transition-colors" size={20} />
                  <input
                    type="password"
                    required
                    placeholder="••••••••"
                    className="w-full bg-slate-800/50 border border-slate-700 px-12 py-4 rounded-2xl text-white focus:outline-none focus:ring-2 focus:ring-amber-500/50 focus:border-amber-500/50 transition-all font-bold tracking-wide"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                </div>
              </div>

              {error && (
                <div className="p-4 bg-rose-500/10 border border-rose-500/20 text-rose-500 text-xs font-black rounded-xl text-center uppercase tracking-widest animate-shake">
                  {error}
                </div>
              )}

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-gradient-to-r from-amber-600 to-amber-700 hover:from-amber-500 hover:to-amber-600 text-white font-black py-5 rounded-2xl transition-all active:scale-[0.98] shadow-2xl shadow-amber-900/30 flex items-center justify-center gap-3 group text-lg tracking-widest uppercase disabled:opacity-50"
              >
                {loading ? 'Decrypting Access...' : 'Authenticate Access'}
                {!loading && <ChevronRight className="group-hover:translate-x-1 transition-transform" />}
              </button>
            </form>
            
            <div className="mt-12 text-center text-slate-600 font-bold text-xs flex flex-col gap-2 italic uppercase tracking-tighter">
               <p>© 2026 CA Manthan Ruparelia & Co.</p>
               <p className="text-[10px] text-slate-700">Digital Governance Framework V4.2.0</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Login;
