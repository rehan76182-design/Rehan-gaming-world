import React, { useState } from 'react';
import { 
  X, Star, Zap, Monitor, Sparkles, Download, Coins, CreditCard, 
  Play, CheckCircle2, ShieldAlert, Cpu, Laptop, HardDrive, CircleDot
} from 'lucide-react';
import { Game } from '../types';

interface GameDetailsModalProps {
  game: Game | null;
  isOpen: boolean;
  onClose: () => void;
  isUnlocked: boolean;
  userCoins: number;
  onUnlockWithCoins: (gameId: string, cost: number) => void;
  onBuyWithCash: (game: Game) => void;
  onLaunchGame: (game: Game) => void;
  pinExpiresAt?: number;
  onActivatePin: (gameId: string, pin: string) => { success: boolean; msg: string };
}

export default function GameDetailsModal({
  game,
  isOpen,
  onClose,
  isUnlocked,
  userCoins,
  onUnlockWithCoins,
  onBuyWithCash,
  onLaunchGame,
  pinExpiresAt,
  onActivatePin,
}: GameDetailsModalProps) {
  const [activeTab, setActiveTab] = useState<'info' | 'specs'>('info');
  const [pinInput, setPinInput] = useState('');
  const [pinError, setPinError] = useState('');
  const [pinSuccess, setPinSuccess] = useState('');

  if (!isOpen || !game) return null;

  const handleCoinUnlock = () => {
    if (userCoins >= game.coinCost) {
      onUnlockWithCoins(game.id, game.coinCost);
    }
  };

  const handlePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setPinError('');
    setPinSuccess('');
    if (!pinInput.trim()) return;

    const res = onActivatePin(game.id, pinInput.trim());
    if (res.success) {
      setPinSuccess(res.msg);
      setPinInput('');
      // close details after brief delay
      setTimeout(() => {
        setPinSuccess('');
      }, 2000);
    } else {
      setPinError(res.msg);
    }
  };

  // Helper to format remaining time
  const getPinTimeRemaining = () => {
    if (!pinExpiresAt) return '';
    const diff = pinExpiresAt - Date.now();
    if (diff <= 0) return 'Expired';
    const hoursTotal = Math.floor(diff / (1000 * 60 * 60));
    const days = Math.floor(hoursTotal / 24);
    const hours = hoursTotal % 24;
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    
    if (days > 0) {
      return `${days}d ${hours}h ${mins}m left`;
    }
    return `${hours}h ${mins}m left`;
  };

  const isPinUnlocked = pinExpiresAt ? pinExpiresAt > Date.now() : false;
  const isCurrentlyUnlocked = isUnlocked || isPinUnlocked;


  const getGraphicsBadgeColor = (level: Game['graphicsLevel']) => {
    switch (level) {
      case 'Ultra AAA':
        return 'bg-rose-500/10 border-rose-500/30 text-rose-400';
      case 'High':
        return 'bg-purple-500/10 border-purple-500/30 text-purple-400';
      case 'Medium':
        return 'bg-blue-500/10 border-blue-500/30 text-blue-400';
      default:
        return 'bg-emerald-500/10 border-emerald-500/30 text-emerald-400';
    }
  };

  return (
    <div className="fixed inset-0 z-40 bg-slate-950/80 backdrop-blur-md flex items-center justify-center p-4">
      {/* Modal Card Container */}
      <div className="bg-slate-900 border border-purple-500/20 rounded-2xl w-full max-w-3xl overflow-hidden shadow-[0_0_40px_rgba(147,51,234,0.15)] relative font-sans flex flex-col md:flex-row max-h-[90vh] md:max-h-[80vh]">
        
        {/* Background glow effects */}
        <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-purple-600/5 to-transparent pointer-events-none"></div>

        {/* Close Button */}
        <button 
          onClick={onClose} 
          className="absolute top-4 right-4 z-50 p-2 bg-slate-950/50 hover:bg-slate-950/80 border border-slate-800 hover:border-slate-700 text-gray-400 hover:text-white rounded-full transition-all cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Left Column: Vertical Banner / Game Visual */}
        <div className="w-full md:w-72 bg-slate-950 relative flex flex-col justify-end overflow-hidden border-b md:border-b-0 md:border-r border-slate-800">
          <img 
            src={game.image} 
            alt={game.title} 
            className="absolute inset-0 w-full h-full object-cover opacity-60 md:opacity-80 hover:scale-105 transition-transform duration-700"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950 via-slate-950/40 to-slate-950/10 pointer-events-none"></div>

          {/* Sizing, Tags and details inside banner */}
          <div className="relative p-6 z-10 space-y-3">
            <span className="px-2.5 py-1 rounded-md text-[10px] font-bold font-mono tracking-widest uppercase bg-purple-600 text-white shadow-md">
              {game.category}
            </span>

            <h3 className="text-2xl font-extrabold text-white leading-tight tracking-tight drop-shadow">
              {game.title}
            </h3>

            <div className="flex items-center gap-3 text-xs text-gray-300 font-mono">
              <span className="flex items-center gap-1 text-amber-400">
                <Star className="w-3.5 h-3.5 fill-amber-400" />
                {game.rating}
              </span>
              <span>•</span>
              <span className="flex items-center gap-1">
                <Download className="w-3.5 h-3.5" />
                {game.downloads}
              </span>
            </div>

            <div className="pt-2 flex flex-wrap gap-2">
              <span className={`px-2 py-0.5 border rounded text-[10px] font-bold font-mono ${getGraphicsBadgeColor(game.graphicsLevel)}`}>
                {game.graphicsLevel} Graphics
              </span>
              <span className="px-2 py-0.5 border border-slate-800 bg-slate-900 text-gray-400 rounded text-[10px] font-bold font-mono">
                {game.size}
              </span>
            </div>
          </div>
        </div>

        {/* Right Column: Tabbed description, features, specs, and Action Panel */}
        <div className="flex-1 flex flex-col justify-between overflow-y-auto">
          {/* Tabs */}
          <div className="px-6 pt-5 flex border-b border-slate-800/80 bg-slate-950/30 gap-6">
            <button
              onClick={() => setActiveTab('info')}
              className={`pb-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
                activeTab === 'info' 
                  ? 'border-purple-500 text-white' 
                  : 'border-transparent text-gray-400 hover:text-white'
              }`}
            >
              Overview
            </button>
            {!game.isFree && game.requirements && (
              <button
                onClick={() => setActiveTab('specs')}
                className={`pb-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer ${
                  activeTab === 'specs' 
                    ? 'border-purple-500 text-white' 
                    : 'border-transparent text-gray-400 hover:text-white'
                }`}
              >
                PC Requirements
              </button>
            )}
          </div>

          {/* Scrollable Tab Content */}
          <div className="p-6 flex-1 space-y-6">
            {activeTab === 'info' ? (
              <div className="space-y-4">
                <div>
                  <h4 className="text-xs text-purple-400 uppercase tracking-widest font-mono mb-1.5 font-bold">Storyline</h4>
                  <p className="text-gray-300 text-sm leading-relaxed font-sans">{game.description}</p>
                </div>

                <div>
                  <h4 className="text-xs text-purple-400 uppercase tracking-widest font-mono mb-2 font-bold">Key Highlights</h4>
                  <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-gray-400 font-sans">
                    {game.features.map((feature, i) => (
                      <li key={i} className="flex items-center gap-2">
                        <span className="w-1.5 h-1.5 rounded-full bg-purple-500 flex-shrink-0"></span>
                        {feature}
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            ) : (
              /* Specs Tab */
              <div className="space-y-4">
                <h4 className="text-xs text-cyan-400 uppercase tracking-widest font-mono mb-1 font-bold">Technical Specifications</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-slate-950 border border-slate-800/80 p-3 rounded-xl flex items-start gap-2.5">
                    <Laptop className="w-4 h-4 text-purple-400 mt-0.5" />
                    <div>
                      <p className="text-[10px] text-gray-500 font-mono uppercase font-semibold">Operating System</p>
                      <p className="text-xs text-white font-medium">{game.requirements?.os}</p>
                    </div>
                  </div>

                  <div className="bg-slate-950 border border-slate-800/80 p-3 rounded-xl flex items-start gap-2.5">
                    <Cpu className="w-4 h-4 text-purple-400 mt-0.5" />
                    <div>
                      <p className="text-[10px] text-gray-500 font-mono uppercase font-semibold">Processor</p>
                      <p className="text-xs text-white font-medium truncate max-w-[130px]">{game.requirements?.processor}</p>
                    </div>
                  </div>

                  <div className="bg-slate-950 border border-slate-800/80 p-3 rounded-xl flex items-start gap-2.5">
                    <Monitor className="w-4 h-4 text-purple-400 mt-0.5" />
                    <div>
                      <p className="text-[10px] text-gray-500 font-mono uppercase font-semibold">Graphics Card</p>
                      <p className="text-xs text-white font-medium truncate max-w-[130px]">{game.requirements?.graphics}</p>
                    </div>
                  </div>

                  <div className="bg-slate-950 border border-slate-800/80 p-3 rounded-xl flex items-start gap-2.5">
                    <HardDrive className="w-4 h-4 text-purple-400 mt-0.5" />
                    <div>
                      <p className="text-[10px] text-gray-500 font-mono uppercase font-semibold">System Memory</p>
                      <p className="text-xs text-white font-medium">{game.requirements?.memory}</p>
                    </div>
                  </div>
                </div>
                <div className="p-3 bg-cyan-500/5 border border-cyan-500/10 rounded-xl flex gap-2 text-[10px] text-cyan-400 leading-snug">
                  <CircleDot className="w-3.5 h-3.5 mt-0.5 flex-shrink-0" />
                  <span>Ensure your hard drive has at least {game.size} of free storage space available before downloading.</span>
                </div>
              </div>
            )}
          </div>

          {/* Action Footer: Paywall or Launch */}
          <div className="border-t border-slate-800 p-5 bg-slate-950/70 space-y-4">
            {game.isFree ? (
              // FREE GAME CONTROLS
              <div className="flex items-center justify-between gap-4 flex-col sm:flex-row">
                <div>
                  <span className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">LICENSE PRICE</span>
                  <p className="text-xl font-bold text-emerald-400 font-sans uppercase">Free To Play</p>
                </div>
                {game.playableId ? (
                  <button
                    onClick={() => {
                      onLaunchGame(game);
                      onClose();
                    }}
                    className="w-full sm:w-auto px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold rounded-xl flex items-center justify-center gap-2 shadow-[0_0_15px_rgba(147,51,234,0.3)] hover:shadow-[0_0_20px_rgba(147,51,234,0.5)] transform hover:-translate-y-0.5 transition-all cursor-pointer font-sans text-sm"
                  >
                    <Play className="w-4 h-4 fill-white" /> Play Instant Game
                  </button>
                ) : (
                  <div className="text-xs text-gray-400 italic">Playable core currently processing offline simulation</div>
                )}
              </div>
            ) : isCurrentlyUnlocked ? (
              // UNLOCKED PREMIUM GAME CONTROLS
              <div className="flex items-center justify-between gap-4 flex-col sm:flex-row">
                <div className="flex items-center gap-2 text-emerald-400">
                  <CheckCircle2 className="w-5 h-5" />
                  <div>
                    <span className="text-[9px] text-gray-500 uppercase tracking-widest font-mono leading-none">STATUS</span>
                    {isUnlocked ? (
                      <p className="text-xs font-bold leading-tight uppercase font-sans">Lifetime License Active</p>
                    ) : (
                      <p className="text-xs font-bold leading-tight uppercase font-sans text-amber-400 animate-pulse">
                        PIN ACTIVE • {getPinTimeRemaining()}
                      </p>
                    )}
                  </div>
                </div>
                <button
                  onClick={() => {
                    onLaunchGame(game);
                    onClose();
                  }}
                  className={`w-full sm:w-auto px-6 py-3 text-white font-bold rounded-xl flex items-center justify-center gap-2 transform hover:-translate-y-0.5 transition-all cursor-pointer font-sans text-sm ${
                    isUnlocked 
                      ? 'bg-emerald-600 hover:bg-emerald-500 shadow-[0_0_15px_rgba(16,185,129,0.3)]' 
                      : 'bg-gradient-to-r from-amber-600 to-yellow-500 hover:opacity-90 shadow-[0_0_15px_rgba(245,158,11,0.3)]'
                  }`}
                >
                  <Play className="w-4 h-4 fill-white" /> Launch Premium Simulator
                </button>
              </div>
            ) : (
              // LOCKED PREMIUM GAME WALLPAY
              <div className="flex flex-col gap-4">
                <div className="text-center sm:text-left">
                  <span className="text-[10px] text-gray-400 font-mono uppercase tracking-widest">PREMIUM LICENSING CHANNELS</span>
                  <p className="text-xs text-gray-400 mt-0.5">Choose a channel below or enter an access PIN to play.</p>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                  {/* Coin Unlock Channel */}
                  <button
                    disabled={userCoins < game.coinCost}
                    onClick={handleCoinUnlock}
                    className={`p-3.5 rounded-xl border text-left flex flex-col justify-between transition-all select-none relative group ${
                      userCoins >= game.coinCost
                        ? 'bg-slate-900 border-amber-500/30 hover:border-amber-500 hover:bg-amber-500/5 cursor-pointer hover:shadow-[0_0_15px_rgba(245,158,11,0.15)]'
                        : 'bg-slate-900/40 border-slate-800 text-gray-500 opacity-65 cursor-not-allowed'
                    }`}
                  >
                    <div className="flex justify-between items-start w-full">
                      <span className="text-[9px] font-bold font-mono tracking-wider uppercase text-amber-500">Rehan Coins (RC)</span>
                      <Coins className="w-4 h-4 text-amber-500" />
                    </div>
                    <div className="mt-2">
                      <p className="text-lg font-extrabold font-mono text-white group-hover:text-amber-400 transition-colors">
                        {game.coinCost.toLocaleString()} RC
                      </p>
                      <p className="text-[10px] text-gray-500 mt-0.5">
                        {userCoins >= game.coinCost 
                          ? 'Available in your gaming wallet' 
                          : `Farming deficit: ${(game.coinCost - userCoins).toLocaleString()} RC required`}
                      </p>
                    </div>
                  </button>

                  {/* Cash Direct Channel */}
                  <button
                    onClick={() => onBuyWithCash(game)}
                    className="p-3.5 bg-slate-900 border border-purple-500/30 hover:border-purple-500 hover:bg-purple-500/5 rounded-xl text-left flex flex-col justify-between transition-all cursor-pointer group hover:shadow-[0_0_15px_rgba(147,51,234,0.15)]"
                  >
                    <div className="flex justify-between items-start w-full">
                      <span className="text-[9px] font-bold font-mono tracking-wider uppercase text-purple-400">Direct Checkout</span>
                      <CreditCard className="w-4 h-4 text-purple-400" />
                    </div>
                    <div className="mt-2">
                      <p className="text-lg font-extrabold font-sans text-white group-hover:text-purple-400 transition-colors">
                        ₹{game.price}
                      </p>
                      <p className="text-[10px] text-gray-500 mt-0.5">Secure Credit Card / UPI Checkout</p>
                    </div>
                  </button>
                </div>

                {/* PIN Activation Segment */}
                <div className="border-t border-slate-800/80 pt-4 mt-1">
                  <form onSubmit={handlePinSubmit} className="space-y-2">
                    <div className="flex justify-between items-center">
                      <label className="text-[10px] text-gray-400 font-mono uppercase tracking-widest flex items-center gap-1">
                        <Sparkles className="w-3 h-3 text-purple-400" /> Have a Master Access PIN?
                      </label>
                      <span className="text-[9px] text-gray-500">Obtain from Admin Rehan</span>
                    </div>
                    <div className="flex gap-2">
                      <input
                        type="text"
                        value={pinInput}
                        onChange={e => setPinInput(e.target.value)}
                        placeholder="ENTER SECURE WEIRD PIN..."
                        className="flex-1 bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-xs text-purple-300 font-mono uppercase placeholder:text-gray-700 focus:outline-none focus:border-purple-500"
                      />
                      <button
                        type="submit"
                        className="px-4 py-2 bg-purple-600/20 hover:bg-purple-600/30 border border-purple-500/30 hover:border-purple-500 text-purple-300 rounded-xl text-xs font-bold transition-all cursor-pointer"
                      >
                        Activate PIN
                      </button>
                    </div>
                    {pinError && (
                      <p className="text-[10px] text-red-400 font-mono">⚠️ {pinError}</p>
                    )}
                    {pinSuccess && (
                      <p className="text-[10px] text-emerald-400 font-mono animate-pulse">✓ {pinSuccess}</p>
                    )}
                  </form>
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
