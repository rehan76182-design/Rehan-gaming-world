import React, { useState } from 'react';
import { Gamepad2, ShieldAlert, KeyRound, User, Lock, ArrowRight, Sparkles, HelpCircle, Eye, EyeOff } from 'lucide-react';
import { UserAccount } from '../types';

interface AuthOverlayProps {
  onLoginSuccess: (username: string, isAdmin: boolean) => void;
}

export default function AuthOverlay({ onLoginSuccess }: AuthOverlayProps) {
  const [tab, setTab] = useState<'login' | 'signup' | 'admin'>('login');
  
  // Input fields
  const [username, setUsername] = useState('');
  const [password, setPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [successMsg, setSuccessMsg] = useState('');

  // Handle User Login
  const handleUserLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!username || !password) {
      setErrorMsg('Please enter both username and password.');
      return;
    }

    // Retrieve accounts
    const accountsRaw = localStorage.getItem('rehan_gaming_accounts');
    const accounts: UserAccount[] = accountsRaw ? JSON.parse(accountsRaw) : [];

    // Find account
    const user = accounts.find(acc => acc.username.toLowerCase() === username.toLowerCase());
    if (!user || user.passwordHash !== password) {
      setErrorMsg('Invalid username or password.');
      return;
    }

    // Success login
    setSuccessMsg('Successfully logged in! Launching hub...');
    setTimeout(() => {
      onLoginSuccess(user.username, false);
    }, 1200);
  };

  // Handle User Sign Up
  const handleUserSignUp = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!username || !password) {
      setErrorMsg('Please enter both username and password.');
      return;
    }

    if (username.length < 3) {
      setErrorMsg('Username must be at least 3 characters long.');
      return;
    }

    if (password.length < 5) {
      setErrorMsg('Password must be at least 5 characters long.');
      return;
    }

    if (username.toLowerCase() === 'rehan1155') {
      setErrorMsg('This username is reserved for administration.');
      return;
    }

    // Retrieve accounts
    const accountsRaw = localStorage.getItem('rehan_gaming_accounts');
    const accounts: UserAccount[] = accountsRaw ? JSON.parse(accountsRaw) : [];

    // Check duplicate
    const exists = accounts.some(acc => acc.username.toLowerCase() === username.toLowerCase());
    if (exists) {
      setErrorMsg('Username already exists. Please choose another.');
      return;
    }

    // Create new account
    const newAcc: UserAccount = {
      username: username,
      passwordHash: password, // simple client security
      coins: 1500, // starting gift!
      unlockedGames: [],
      pinUnlocks: {},
      highScores: {},
      playCount: {}
    };

    accounts.push(newAcc);
    localStorage.setItem('rehan_gaming_accounts', JSON.stringify(accounts));

    setSuccessMsg('Account registered successfully! Please login.');
    setTimeout(() => {
      setTab('login');
      setPassword('');
      setSuccessMsg('');
    }, 1500);
  };

  // Handle Admin Login
  const handleAdminLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg('');
    setSuccessMsg('');

    if (!username || !password) {
      setErrorMsg('Please enter secure admin credentials.');
      return;
    }

    // SECURE PRIVATE LOGIN CHECK
    // Credential: Username: Rehan1155, Password: Rehan863
    if (username === 'Rehan1155' && password === 'Rehan863') {
      setSuccessMsg('ACCESS GRANTED. Welcoming Master Rehan...');
      setTimeout(() => {
        onLoginSuccess('Rehan (Admin)', true);
      }, 1200);
    } else {
      setErrorMsg('INSUFFICIENT CLEARANCE. Access Denied.');
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950 flex flex-col justify-center items-center p-4 selection:bg-purple-600/30 selection:text-white antialiased font-sans">
      
      {/* Cool animated cyber background lines */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(120,119,198,0.15),rgba(255,255,255,0))] pointer-events-none"></div>
      <div className="absolute inset-0 bg-[linear-gradient(rgba(18,24,38,0.1)_1px,transparent_1px),linear-gradient(90deg,rgba(18,24,38,0.1)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none"></div>

      {/* Main Core Form Card */}
      <div className="w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-8 shadow-[0_0_50px_rgba(147,51,234,0.15)] relative overflow-hidden">
        
        {/* Glow corner elements */}
        <div className="absolute -top-16 -right-16 w-32 h-32 bg-purple-600/10 blur-3xl rounded-full"></div>
        <div className="absolute -bottom-16 -left-16 w-32 h-32 bg-cyan-600/10 blur-3xl rounded-full"></div>

        {/* Branding Area */}
        <div className="flex flex-col items-center text-center mb-8">
          <div className="w-20 h-20 rounded-full overflow-hidden border border-purple-500/40 shadow-[0_0_20px_rgba(168,85,247,0.35)] mb-4 animate-pulse bg-slate-950">
            <img 
              src="/src/assets/images/rehan_gaming_logo_1783995992938.jpg" 
              alt="Rehan Gaming World Logo" 
              className="w-full h-full object-cover scale-110"
              referrerPolicy="no-referrer"
            />
          </div>
          <h1 className="text-2xl font-black text-white tracking-wider uppercase font-sans">
            Rehan <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 font-extrabold">Gaming World</span>
          </h1>
          <p className="text-[10px] text-gray-400 font-mono tracking-widest uppercase mt-1">THE ULTIMATE 150+ ARCADE & AAA HUB</p>
        </div>

        {/* Auth Sub-tabs */}
        <div className="grid grid-cols-3 gap-1 bg-slate-950 p-1 rounded-xl border border-slate-850 text-center mb-6 text-[11px] font-bold">
          <button
            type="button"
            onClick={() => { setTab('login'); setErrorMsg(''); setSuccessMsg(''); }}
            className={`py-2 rounded-lg cursor-pointer transition-all ${
              tab === 'login' 
                ? 'bg-purple-600 text-white shadow-md' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            User Login
          </button>
          <button
            type="button"
            onClick={() => { setTab('signup'); setErrorMsg(''); setSuccessMsg(''); }}
            className={`py-2 rounded-lg cursor-pointer transition-all ${
              tab === 'signup' 
                ? 'bg-purple-600 text-white shadow-md' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            Sign Up
          </button>
          <button
            type="button"
            onClick={() => { setTab('admin'); setErrorMsg(''); setSuccessMsg(''); }}
            className={`py-2 rounded-lg cursor-pointer transition-all flex items-center justify-center gap-1 ${
              tab === 'admin' 
                ? 'bg-purple-600/20 text-purple-300 border border-purple-500/30' 
                : 'text-gray-400 hover:text-white'
            }`}
          >
            <ShieldAlert className="w-3.5 h-3.5" /> Admin
          </button>
        </div>

        {/* Forms Layout */}
        <form 
          onSubmit={
            tab === 'login' ? handleUserLogin :
            tab === 'signup' ? handleUserSignUp :
            handleAdminLogin
          } 
          className="space-y-4 text-xs"
        >
          {/* Username Input */}
          <div className="space-y-1.5">
            <label className="block text-gray-400 font-mono font-semibold uppercase tracking-wider">
              {tab === 'admin' ? 'Admin Username' : 'Username'}
            </label>
            <div className="relative">
              <User className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                required
                type="text"
                value={username}
                onChange={e => setUsername(e.target.value)}
                placeholder={tab === 'admin' ? 'Enter admin username' : 'Enter username...'}
                className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 rounded-xl pl-11 pr-4 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors placeholder:text-gray-600"
              />
            </div>
          </div>

          {/* Password Input */}
          <div className="space-y-1.5">
            <label className="block text-gray-400 font-mono font-semibold uppercase tracking-wider">Secure Password</label>
            <div className="relative">
              <Lock className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                required
                type={showPassword ? 'text' : 'password'}
                value={password}
                onChange={e => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-slate-950 border border-slate-800 hover:border-slate-700 rounded-xl pl-11 pr-11 py-3 text-white focus:outline-none focus:border-purple-500 transition-colors placeholder:text-gray-600"
              />
              <button
                type="button"
                onClick={() => setShowPassword(prev => !prev)}
                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-gray-500 hover:text-white"
              >
                {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
              </button>
            </div>
          </div>

          {/* Feedback messages */}
          {errorMsg && (
            <div className="bg-red-500/10 border border-red-500/20 px-4 py-2.5 rounded-xl text-red-400 leading-relaxed font-mono">
              ⚠️ {errorMsg}
            </div>
          )}
          {successMsg && (
            <div className="bg-emerald-500/10 border border-emerald-500/20 px-4 py-2.5 rounded-xl text-emerald-400 leading-relaxed font-mono animate-pulse">
              ✓ {successMsg}
            </div>
          )}

          {/* Submit Button */}
          <button
            type="submit"
            className="w-full py-3.5 mt-2 bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-500 hover:to-pink-500 text-white font-bold rounded-xl shadow-md flex items-center justify-center gap-2 transform active:translate-y-0.5 transition-all cursor-pointer text-sm font-sans"
          >
            <span>{
              tab === 'login' ? 'Access Game Hub' :
              tab === 'signup' ? 'Create Account' :
              'Unlock Command Panel'
            }</span>
            <ArrowRight className="w-4 h-4" />
          </button>
        </form>

        {/* Gift indicator details */}
        {tab === 'signup' && (
          <div className="mt-5 bg-amber-500/15 border border-amber-500/20 p-3 rounded-xl flex items-center gap-2 text-amber-300">
            <Sparkles className="w-4 h-4 text-amber-500 fill-amber-500 animate-pulse" />
            <p className="text-[10px] leading-tight font-mono font-bold">
              Sign up today and get <span className="text-white font-black">1,500 Rehan Coins (RC)</span> instantly credited to your wallet to unlock your first premium titles!
            </p>
          </div>
        )}

      </div>
    </div>
  );
}
