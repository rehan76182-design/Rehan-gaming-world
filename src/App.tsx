/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useMemo } from 'react';
import { 
  Gamepad2, Coins, Search, Sparkles, Trophy, CheckCircle2, 
  CreditCard, Flame, Info, HelpCircle, ArrowRightLeft, Smile, 
  Volume2, Sliders, Cpu, Monitor, Zap, Star, Shield, ArrowUp, RefreshCw,
  TrendingUp, Download, Play, Gauge, Radio, Server, Activity, User, PlusCircle,
  LogOut, ShieldAlert, KeyRound, MessageSquare, Menu, X, PhoneCall, Headphones,
  UserPlus, LogIn, Home
} from 'lucide-react';

import { motion, AnimatePresence } from 'motion/react';

import { Game, UserState, GamePin, UserAccount } from './types';
import { ALL_GAMES } from './data/games';
import PlayableGame from './components/PlayableGame';
import GameCard from './components/GameCard';
import GameDetailsModal from './components/GameDetailsModal';
import CheckoutModal from './components/CheckoutModal';
import AuthOverlay from './components/AuthOverlay';
import AdminPanel from './components/AdminPanel';

// Initial User Profile State
const DEFAULT_USER_STATE: UserState = {
  coins: 1500, // starting gift coins!
  unlockedGames: [],
  pinUnlocks: {},
  highScores: {},
  playCount: {},
};

export default function App() {
  const LOGO_IMAGE_PATH = "/src/assets/images/rehan_gaming_logo_1783995992938.jpg";

  // App initialization states
  const [appLoading, setAppLoading] = useState(true);
  const [loadingProgress, setLoadingProgress] = useState(0);
  const [loadingText, setLoadingText] = useState('⚡ INITIALIZING REHAN GAMING SYSTEM...');

  // Navigation drawer & modal open states
  const [isNavDrawerOpen, setIsNavDrawerOpen] = useState(false);
  const [isAboutOpen, setIsAboutOpen] = useState(false);
  const [isContactOpen, setIsContactOpen] = useState(false);

  // 7-second timer effect
  useEffect(() => {
    const startTime = Date.now();
    const duration = 7000;
    
    const progressInterval = setInterval(() => {
      const elapsed = Date.now() - startTime;
      const calculatedProgress = Math.min((elapsed / duration) * 100, 100);
      setLoadingProgress(calculatedProgress);
      
      if (calculatedProgress < 20) {
        setLoadingText('⚡ INITIALIZING REHAN GAMING SYSTEM...');
      } else if (calculatedProgress < 45) {
        setLoadingText('🚀 SYNCING WITH HIGH-SPEED CLOUD SERVERS...');
      } else if (calculatedProgress < 70) {
        setLoadingText('🎮 LOADING 150+ ARCADE & ULTRA AAA TITLES...');
      } else if (calculatedProgress < 90) {
        setLoadingText('💎 CONFIGURING REHAN SECURITY SHIELDS...');
      } else {
        setLoadingText('🔥 PREPARING ULTIMATE CLOUD GAMING EXPERIENCE...');
      }

      if (elapsed >= duration) {
        clearInterval(progressInterval);
        setAppLoading(false);
      }
    }, 50);

    return () => clearInterval(progressInterval);
  }, []);

  // Load games (either customized list or default ALL_GAMES)
  const [games, setGames] = useState<Game[]>(() => {
    const saved = localStorage.getItem('rehan_gaming_custom_games');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return ALL_GAMES;
      }
    }
    return ALL_GAMES;
  });

  // Save games to localStorage
  useEffect(() => {
    localStorage.setItem('rehan_gaming_custom_games', JSON.stringify(games));
  }, [games]);

  // Load active PINs
  const [pins, setPins] = useState<GamePin[]>(() => {
    const saved = localStorage.getItem('rehan_gaming_pins');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [];
  });

  // Save pins to localStorage
  useEffect(() => {
    localStorage.setItem('rehan_gaming_pins', JSON.stringify(pins));
  }, [pins]);

  // Active user account session state
  const [currentUser, setCurrentUser] = useState<{ username: string; isAdmin: boolean } | null>(() => {
    const saved = localStorage.getItem('rehan_gaming_current_user');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return null;
      }
    }
    return null;
  });

  // Is Admin panel visible
  const [isAdminPanelOpen, setIsAdminPanelOpen] = useState(false);

  // Sync current user to localStorage
  useEffect(() => {
    if (currentUser) {
      localStorage.setItem('rehan_gaming_current_user', JSON.stringify(currentUser));
    } else {
      localStorage.removeItem('rehan_gaming_current_user');
    }
  }, [currentUser]);

  const [userState, setUserState] = useState<UserState>(() => {
    // If there is a current user session (and it is not admin)
    const savedSession = localStorage.getItem('rehan_gaming_current_user');
    if (savedSession) {
      try {
        const u = JSON.parse(savedSession);
        if (u && !u.isAdmin) {
          const accountsRaw = localStorage.getItem('rehan_gaming_accounts');
          const accounts: UserAccount[] = accountsRaw ? JSON.parse(accountsRaw) : [];
          const userAcc = accounts.find(acc => acc.username.toLowerCase() === u.username.toLowerCase());
          if (userAcc) {
            return {
              coins: userAcc.coins ?? 1500,
              unlockedGames: userAcc.unlockedGames ?? [],
              pinUnlocks: userAcc.pinUnlocks ?? {},
              highScores: userAcc.highScores ?? {},
              playCount: userAcc.playCount ?? {}
            };
          }
        } else if (u && u.isAdmin) {
          return {
            coins: 999999,
            unlockedGames: games.map(g => g.id),
            pinUnlocks: {},
            highScores: {},
            playCount: {}
          };
        }
      } catch (e) {}
    }

    const saved = localStorage.getItem('rehan_gaming_user_state');
    if (saved) {
      try {
        const parsed = JSON.parse(saved);
        return {
          ...DEFAULT_USER_STATE,
          ...parsed,
          pinUnlocks: parsed.pinUnlocks || {}
        };
      } catch (e) {
        return DEFAULT_USER_STATE;
      }
    }
    return DEFAULT_USER_STATE;
  });


  // Active game in play state
  const [activePlayableGame, setActivePlayableGame] = useState<Game | null>(null);
  
  // Benchmark panel states (for AAA high-graphics simulation)
  const [benchmarkResolution, setBenchmarkResolution] = useState<'1080p' | '1440p' | '4K'>('1440p');
  const [rayTracing, setRayTracing] = useState<'Off' | 'Medium' | 'Psycho RTX'>('Medium');
  const [dlssMode, setDlssMode] = useState<'Off' | 'Quality' | 'Performance'>('Quality');
  const [benchmarking, setBenchmarking] = useState(false);
  const [benchmarkProgress, setBenchmarkProgress] = useState(0);
  const [simulatedFps, setSimulatedFps] = useState(60);
  const [gpuLoad, setGpuLoad] = useState(0);
  const [gpuTemp, setGpuTemp] = useState(55);
  const [benchmarkComplete, setBenchmarkComplete] = useState(false);

  // Modal open states
  const [selectedDetailsGame, setSelectedDetailsGame] = useState<Game | null>(null);
  const [selectedCheckoutGame, setSelectedCheckoutGame] = useState<Game | null>(null);
  const [isRechargeModalOpen, setIsRechargeModalOpen] = useState(false);
  const [dailyClaimed, setDailyClaimed] = useState(false);

  // Search & Filters states
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedCategory, setSelectedCategory] = useState<string>('All');
  const [selectedLicense, setSelectedLicense] = useState<'all' | 'free' | 'paid' | 'unlocked'>('all');
  const [sortBy, setSortBy] = useState<'popularity' | 'rating' | 'size'>('popularity');

  // Persistence side-effect & account sync
  useEffect(() => {
    localStorage.setItem('rehan_gaming_user_state', JSON.stringify(userState));
    
    if (currentUser && !currentUser.isAdmin) {
      const accountsRaw = localStorage.getItem('rehan_gaming_accounts');
      if (accountsRaw) {
        try {
          const accounts: UserAccount[] = JSON.parse(accountsRaw);
          const uIdx = accounts.findIndex(acc => acc.username.toLowerCase() === currentUser.username.toLowerCase());
          if (uIdx !== -1) {
            accounts[uIdx] = {
              ...accounts[uIdx],
              coins: userState.coins,
              unlockedGames: userState.unlockedGames,
              pinUnlocks: userState.pinUnlocks || {},
              highScores: userState.highScores,
              playCount: userState.playCount
            };
            localStorage.setItem('rehan_gaming_accounts', JSON.stringify(accounts));
          }
        } catch (e) {}
      }
    }
  }, [userState, currentUser]);

  // Expiration Check for PIN unlocked games (runs every 5 seconds)
  useEffect(() => {
    const interval = setInterval(() => {
      if (!userState.pinUnlocks) return;
      
      let expiredDetected = false;
      const now = Date.now();
      const updatedUnlocks = { ...userState.pinUnlocks };
      
      Object.entries(userState.pinUnlocks).forEach(([gameId, expiresAt]) => {
        const expTime = expiresAt as number;
        if (now >= expTime) {
          delete updatedUnlocks[gameId];
          expiredDetected = true;
        }
      });
      
      if (expiredDetected) {
        setUserState(prev => ({
          ...prev,
          pinUnlocks: updatedUnlocks
        }));
      }
    }, 5000);
    return () => clearInterval(interval);
  }, [userState.pinUnlocks]);

  // PIN generators
  const handleGeneratePin = (gameId: string, durationDays: number) => {
    const game = games.find(g => g.id === gameId);
    if (!game) return;
    
    // Generate weird pin format
    const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
    let rand = '';
    for (let i = 0; i < 6; i++) {
      rand += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    const cleanTitle = game.title.replace(/[^a-zA-Z]/g, '').slice(0, 4).toUpperCase();
    const pinCode = `REHAN-${cleanTitle}-${rand}-${durationDays}D`.toUpperCase();
    
    const newPin: GamePin = {
      pin: pinCode,
      gameId: gameId,
      gameTitle: game.title,
      durationDays: durationDays,
      createdAt: Date.now(),
      isUsed: false
    };
    
    setPins(prev => [newPin, ...prev]);
  };

  const handleActivatePin = (gameId: string, enteredPin: string): { success: boolean; msg: string } => {
    const pinIdx = pins.findIndex(p => p.pin.trim().toUpperCase() === enteredPin.trim().toUpperCase());
    if (pinIdx === -1) {
      return { success: false, msg: 'Invalid Access PIN. Contact Admin Rehan.' };
    }
    const pinObj = pins[pinIdx];
    if (pinObj.gameId !== gameId) {
      return { success: false, msg: 'This PIN is not authorized for this specific game.' };
    }
    if (pinObj.isUsed) {
      return { success: false, msg: 'This PIN has already been used and is inactive.' };
    }
    
    const expirationTimestamp = Date.now() + (pinObj.durationDays * 24 * 60 * 60 * 1000);
    
    const updatedPins = [...pins];
    updatedPins[pinIdx] = {
      ...pinObj,
      isUsed: true,
      usedBy: currentUser?.username || 'User',
      expiresAt: expirationTimestamp
    };
    setPins(updatedPins);
    
    setUserState(prev => {
      const updatedUnlocks = { ...(prev.pinUnlocks || {}) };
      updatedUnlocks[gameId] = expirationTimestamp;
      return {
        ...prev,
        pinUnlocks: updatedUnlocks
      };
    });
    
    return { success: true, msg: `Access Authorized! Game unlocked for ${pinObj.durationDays} days.` };
  };

  // Background carousel variables
  const [carouselIndex, setCarouselIndex] = useState(0);

  const carouselGames = useMemo(() => {
    return games.filter(g => g.graphicsLevel === 'Ultra AAA' || g.graphicsLevel === 'High').slice(0, 5);
  }, [games]);

  useEffect(() => {
    const timer = setInterval(() => {
      if (carouselGames.length > 0) {
        setCarouselIndex(prev => (prev + 1) % carouselGames.length);
      }
    }, 4000);
    return () => clearInterval(timer);
  }, [carouselGames]);

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem('rehan_gaming_current_user');
    setUserState(DEFAULT_USER_STATE);
  };

  const handleLoginSuccess = (username: string, isAdmin: boolean) => {
    setCurrentUser({ username, isAdmin });
    
    if (!isAdmin) {
      const accountsRaw = localStorage.getItem('rehan_gaming_accounts');
      const accounts: UserAccount[] = accountsRaw ? JSON.parse(accountsRaw) : [];
      const userAcc = accounts.find(acc => acc.username.toLowerCase() === username.toLowerCase());
      if (userAcc) {
        setUserState({
          coins: userAcc.coins ?? 1500,
          unlockedGames: userAcc.unlockedGames ?? [],
          pinUnlocks: userAcc.pinUnlocks ?? {},
          highScores: userAcc.highScores ?? {},
          playCount: userAcc.playCount ?? {}
        });
      }
    } else {
      setUserState({
        coins: 999999,
        unlockedGames: games.map(g => g.id),
        pinUnlocks: {},
        highScores: {},
        playCount: {}
      });
    }
  };

  const handleAddGame = (newGame: Game) => {
    setGames(prev => [newGame, ...prev]);
  };

  const handleDeleteGame = (gameId: string) => {
    setGames(prev => prev.filter(g => g.id !== gameId));
  };

  const handleDeletePin = (pinStr: string) => {
    setPins(prev => prev.filter(p => p.pin !== pinStr));
  };

  // Handle high graphics game benchmark progress loop
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (benchmarking) {
      setBenchmarkComplete(false);
      interval = setInterval(() => {
        setBenchmarkProgress(prev => {
          if (prev >= 100) {
            clearInterval(interval);
            setBenchmarking(false);
            setBenchmarkComplete(true);
            // Grant benchmark coins
            handleAddCoins(250);
            return 100;
          }
          
          // Tick down performance metric variations
          const fpsBase = benchmarkResolution === '4K' ? 45 : benchmarkResolution === '1440p' ? 85 : 130;
          const rtxPenalty = rayTracing === 'Psycho RTX' ? 35 : rayTracing === 'Medium' ? 15 : 0;
          const dlssBonus = dlssMode === 'Performance' ? 40 : dlssMode === 'Quality' ? 20 : 0;
          const rawFps = fpsBase - rtxPenalty + dlssBonus;
          setSimulatedFps(Math.round(rawFps + (Math.random() * 8 - 4)));

          const loadBase = benchmarkResolution === '4K' ? 95 : benchmarkResolution === '1440p' ? 75 : 55;
          setGpuLoad(Math.round(Math.min(100, loadBase + (rayTracing === 'Psycho RTX' ? 10 : 0) + (Math.random() * 6 - 3))));
          
          const tempBase = 50 + (rayTracing === 'Psycho RTX' ? 25 : rayTracing === 'Medium' ? 12 : 0);
          setGpuTemp(Math.round(tempBase + (Math.random() * 4 - 2)));

          return prev + 2;
        });
      }, 100);
    }
    return () => clearInterval(interval);
  }, [benchmarking, benchmarkResolution, rayTracing, dlssMode]);

  // Wallet updates
  const handleAddCoins = (amount: number) => {
    setUserState(prev => ({
      ...prev,
      coins: prev.coins + amount
    }));
  };

  const handleSaveScore = (gameId: string, score: number) => {
    setUserState(prev => {
      const currentHigh = prev.highScores[gameId] || 0;
      return {
        ...prev,
        highScores: {
          ...prev.highScores,
          [gameId]: Math.max(currentHigh, score)
        }
      };
    });
  };

  // Coin buying premium game
  const handleUnlockWithCoins = (gameId: string, cost: number) => {
    if (userState.coins >= cost) {
      setUserState(prev => ({
        ...prev,
        coins: prev.coins - cost,
        unlockedGames: [...prev.unlockedGames, gameId]
      }));
      // Alert/Sound effect trigger
      try {
        const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
        const osc = audioCtx.createOscillator();
        const gain = audioCtx.createGain();
        osc.connect(gain);
        gain.connect(audioCtx.destination);
        osc.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
        osc.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.1); // E5
        osc.frequency.setValueAtTime(783.99, audioCtx.currentTime + 0.2); // G5
        osc.frequency.setValueAtTime(1046.50, audioCtx.currentTime + 0.3); // C6
        gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.5);
      } catch (e) {}
    }
  };

  // Direct checkout payment trigger
  const handleBuyWithCash = (game: Game) => {
    setSelectedDetailsGame(null);
    setSelectedCheckoutGame(game);
  };

  // Cash gateway success trigger
  const handlePaymentSuccess = () => {
    if (selectedCheckoutGame) {
      setUserState(prev => ({
        ...prev,
        unlockedGames: [...prev.unlockedGames, selectedCheckoutGame.id]
      }));
    } else {
      // Wallet Coins recharge success
      handleAddCoins(6000); // recharged 6000 Coins
    }
  };

  // Daily reward claim clicker
  const handleClaimDailyReward = () => {
    if (!dailyClaimed) {
      handleAddCoins(200);
      setDailyClaimed(true);
      // reset reward tomorrow
    }
  };

  // Game Launcher trigger
  const handleLaunchGame = (game: Game) => {
    setActivePlayableGame(game);
    // Increment play count
    setUserState(prev => ({
      ...prev,
      playCount: {
        ...prev.playCount,
        [game.id]: (prev.playCount[game.id] || 0) + 1
      }
    }));
    // Reset benchmark panel states for new high graphics launches
    setBenchmarkProgress(0);
    setBenchmarkComplete(false);
    setBenchmarking(false);
  };

  // Filtering criteria memoization
  const filteredGamesList = useMemo(() => {
    return games.filter(game => {
      // 1. Search Query
      const matchQuery = game.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          game.description.toLowerCase().includes(searchQuery.toLowerCase());
      
      // 2. Categories
      const matchCategory = selectedCategory === 'All' || game.category === selectedCategory;

      // 3. License Tag
      let matchLicense = true;
      const isCurrentlyUnlocked = userState.unlockedGames.includes(game.id) || 
                                   (userState.pinUnlocks && userState.pinUnlocks[game.id] && userState.pinUnlocks[game.id] > Date.now());

      if (selectedLicense === 'free') {
        matchLicense = game.isFree;
      } else if (selectedLicense === 'paid') {
        matchLicense = !game.isFree;
      } else if (selectedLicense === 'unlocked') {
        matchLicense = isCurrentlyUnlocked;
      }

      return matchQuery && matchCategory && matchLicense;
    }).sort((a, b) => {
      // 4. Sort By
      if (sortBy === 'rating') {
        return b.rating - a.rating;
      }
      if (sortBy === 'size') {
        const sizeA = parseFloat(a.size);
        const sizeB = parseFloat(b.size);
        // GB takes priority over MB
        const isGbA = a.size.includes('GB');
        const isGbB = b.size.includes('GB');
        if (isGbA && !isGbB) return -1;
        if (!isGbA && isGbB) return 1;
        return sizeB - sizeA;
      }
      // default: popularity (parsed downloads multiplier)
      const dlA = parseFloat(a.downloads);
      const dlB = parseFloat(b.downloads);
      return dlB - dlA;
    });
  }, [games, searchQuery, selectedCategory, selectedLicense, sortBy, userState.unlockedGames, userState.pinUnlocks]);

  // Statistics counters
  const totalGamesCount = games.length;
  const freeGamesCount = games.filter(g => g.isFree).length;
  const paidGamesCount = games.filter(g => !g.isFree).length;
  const unlockedPremiumCount = userState.unlockedGames.length + Object.keys(userState.pinUnlocks || {}).length;

  if (appLoading) {
    return (
      <div className="fixed inset-0 z-50 bg-slate-950 flex flex-col justify-center items-center p-6 selection:bg-purple-600/30 selection:text-white antialiased font-sans">
        {/* Animated grid/glowing background */}
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_80%_80%_at_50%_-20%,rgba(147,51,234,0.15),rgba(255,255,255,0))] pointer-events-none"></div>
        <div className="absolute inset-0 bg-[linear-gradient(rgba(18,24,38,0.05)_1px,transparent_1px),linear-gradient(90deg,rgba(18,24,38,0.05)_1px,transparent_1px)] bg-[size:30px_30px] pointer-events-none"></div>

        <div className="flex flex-col items-center max-w-md w-full relative z-10 text-center">
          {/* Moving & rotating Logo */}
          <motion.div
            animate={{ 
              y: [0, -12, 0],
              rotateY: [0, 360],
              scale: [1, 1.05, 1]
            }}
            transition={{ 
              y: { duration: 3, repeat: Infinity, ease: "easeInOut" },
              rotateY: { duration: 7, repeat: Infinity, ease: "linear" },
              scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
            }}
            className="w-44 h-44 md:w-52 md:h-52 rounded-full overflow-hidden shadow-[0_0_50px_rgba(168,85,247,0.45)] border-4 border-purple-500/30 mb-8 bg-slate-900"
          >
            <img 
              src={LOGO_IMAGE_PATH} 
              alt="Rehan Gaming World Logo" 
              className="w-full h-full object-cover scale-110"
              referrerPolicy="no-referrer"
            />
          </motion.div>

          {/* Title with glow */}
          <motion.h1 
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-2xl md:text-3xl font-black tracking-wider text-transparent bg-clip-text bg-gradient-to-r from-purple-400 via-pink-400 to-pink-300 uppercase mb-2 font-sans"
          >
            REHAN GAMING WORLD
          </motion.h1>
          <p className="text-[10px] md:text-[11px] font-mono tracking-[0.25em] text-purple-400 font-bold uppercase mb-8">
            The Ultimate Cloud Arcade & AAA Platform
          </p>

          {/* Progress bar container */}
          <div className="w-full bg-slate-900 border border-slate-800 rounded-full h-2.5 p-0.5 overflow-hidden mb-4">
            <motion.div 
              className="bg-gradient-to-r from-purple-600 via-pink-600 to-cyan-500 h-full rounded-full"
              style={{ width: `${loadingProgress}%` }}
              layoutId="loading-bar"
            />
          </div>

          {/* Loading status message */}
          <div className="h-6 flex items-center justify-center">
            <span className="text-[10px] md:text-xs font-mono tracking-widest text-gray-400 font-semibold animate-pulse uppercase">
              {loadingText}
            </span>
          </div>
          
          <span className="text-[10px] font-mono text-purple-500/60 mt-4">
            {Math.round(loadingProgress)}% Loaded
          </span>
        </div>
      </div>
    );
  }

  if (!currentUser) {
    return <AuthOverlay onLoginSuccess={handleLoginSuccess} />;
  }

  return (
    <div className="relative min-h-screen bg-slate-950 text-gray-100 flex flex-col justify-between selection:bg-purple-600/30 selection:text-white font-sans antialiased pb-12 overflow-x-hidden">
      
      {/* Animated Background Carousel Backdrop */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden z-0 h-[650px]">
        {carouselGames.map((g, idx) => (
          <div
            key={g.id}
            className="absolute inset-0 transition-opacity duration-1000 ease-in-out"
            style={{ opacity: idx === carouselIndex ? 0.12 : 0 }}
          >
            <img
              src={g.image}
              alt=""
              className="w-full h-full object-cover filter blur-lg scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-b from-slate-950/25 via-slate-950/80 to-slate-950"></div>
          </div>
        ))}
      </div>

      {/* --------------------------------------------------------
          1. NAVIGATION HEADER
          -------------------------------------------------------- */}
      <header className="relative z-30 bg-slate-950/80 backdrop-blur-xl border-b border-slate-900 px-4 md:px-8 py-4 flex items-center justify-between gap-4 flex-wrap">
        {/* Brand Identity */}
        <div className="flex items-center gap-3">
          {/* Hamburger Menu 3 Lines */}
          <button 
            onClick={() => setIsNavDrawerOpen(true)}
            className="p-2 bg-slate-900 hover:bg-slate-850 border border-slate-800 hover:border-purple-500 text-purple-400 hover:text-purple-300 rounded-xl cursor-pointer transition-all flex items-center justify-center shadow-lg"
            title="Open Menu"
            id="hamburger_menu_btn"
          >
            <Menu className="w-5 h-5" />
          </button>

          {/* Logo Brand Image */}
          <div className="w-10 h-10 rounded-xl overflow-hidden border border-purple-500/30 flex items-center justify-center shadow-[0_0_15px_rgba(168,85,247,0.3)] animate-pulse bg-slate-900">
            <img 
              src={LOGO_IMAGE_PATH} 
              alt="Logo" 
              className="w-full h-full object-cover scale-110"
              referrerPolicy="no-referrer"
            />
          </div>

          <div>
            <h1 className="text-lg md:text-xl font-extrabold text-white tracking-wider flex items-center gap-1.5 uppercase font-sans">
              Rehan <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500 font-black">Gaming World</span>
            </h1>
            <p className="text-[10px] text-gray-400 font-mono tracking-widest hidden sm:block uppercase">रेहान गेमिंग वर्ल्ड • 150+ GAME HUB</p>
          </div>
        </div>

        {/* User wallet panel & profile */}
        <div className="flex items-center gap-2 sm:gap-4 flex-wrap justify-end">
          
          {/* Welcome User Panel */}
          <div className="flex items-center gap-2 bg-slate-900/80 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-gray-300">
            <User className="w-4 h-4 text-purple-400" />
            <span className="font-semibold hidden sm:inline">Hello,</span>
            <span className="text-white font-black">{currentUser.username}</span>
          </div>

          {/* Admin Command Center Trigger */}
          {currentUser.isAdmin && (
            <button
              onClick={() => setIsAdminPanelOpen(true)}
              className="px-3 py-1.5 bg-red-950/40 border border-red-500/30 hover:border-red-500 text-red-300 rounded-xl text-xs font-bold font-mono cursor-pointer transition-all animate-pulse flex items-center gap-1.5"
            >
              <ShieldAlert className="w-3.5 h-3.5" /> COMMAND PANEL
            </button>
          )}
          
          {/* Daily reward bonus claims */}
          {!currentUser.isAdmin && (
            <button
              onClick={handleClaimDailyReward}
              disabled={dailyClaimed}
              className={`hidden sm:flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-semibold border font-mono cursor-pointer transition-all ${
                dailyClaimed 
                  ? 'bg-slate-900 border-slate-800 text-gray-500 cursor-not-allowed' 
                  : 'bg-purple-900/10 border-purple-500/20 text-purple-300 hover:bg-purple-900/35 hover:border-purple-500/50 hover:text-white hover:shadow-[0_0_10px_rgba(168,85,247,0.15)]'
              }`}
            >
              <Sparkles className="w-3.5 h-3.5" /> 
              {dailyClaimed ? 'Claimed Daily Bonus' : 'Claim +200 RC'}
            </button>
          )}

          {/* Coins balance */}
          <div className="flex items-center gap-2 bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 shadow-sm">
            <div className="bg-amber-500/15 p-1 rounded-lg border border-amber-500/20 text-amber-500">
              <Coins className="w-4 h-4 fill-amber-500" />
            </div>
            <div>
              <p className="text-[9px] text-gray-500 font-mono uppercase tracking-widest leading-none">Coins Balance</p>
              <p className="text-xs md:text-sm font-bold font-mono text-amber-400 leading-tight mt-0.5">{userState.coins.toLocaleString()} <span className="text-[10px] text-amber-500/80">RC</span></p>
            </div>
          </div>

          {/* Add cash recharge */}
          {!currentUser.isAdmin && (
            <button
              onClick={() => {
                setSelectedCheckoutGame(null);
                setIsRechargeModalOpen(true);
              }}
              className="p-2 md:px-3 md:py-2 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white rounded-xl shadow-[0_0_10px_rgba(147,51,234,0.3)] hover:shadow-[0_0_15px_rgba(147,51,234,0.5)] transform active:translate-y-0.5 transition-all text-xs font-semibold flex items-center gap-1.5 cursor-pointer font-sans"
            >
              <PlusCircle className="w-4 h-4" />
              <span className="hidden md:inline">Buy Coins</span>
            </button>
          )}

          {/* Log out action */}
          <button
            onClick={handleLogout}
            className="p-2 bg-slate-900 hover:bg-slate-800 border border-slate-800 hover:border-red-500/40 text-gray-400 hover:text-red-400 rounded-xl transition-all cursor-pointer"
            title="Log Out of Hub"
          >
            <LogOut className="w-4 h-4" />
          </button>
        </div>
      </header>

      {/* --------------------------------------------------------
          2. GENERAL STATS & BRAND DISPLAY
          -------------------------------------------------------- */}
      <section className="px-4 md:px-8 mt-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 bg-slate-900/40 border border-slate-900 p-4 rounded-3xl backdrop-blur">
          <div className="p-4 border-r border-slate-800/80 flex items-center gap-3">
            <span className="p-2 bg-purple-500/10 border border-purple-500/20 rounded-xl text-purple-400">
              <Gamepad2 className="w-5 h-5" />
            </span>
            <div>
              <p className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">Total Games</p>
              <p className="text-xl font-extrabold text-white leading-tight font-sans mt-0.5">{totalGamesCount}</p>
            </div>
          </div>

          <div className="p-4 border-none md:border-r border-slate-800/80 flex items-center gap-3">
            <span className="p-2 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400">
              <CheckCircle2 className="w-5 h-5" />
            </span>
            <div>
              <p className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">Free (Casual)</p>
              <p className="text-xl font-extrabold text-white leading-tight font-sans mt-0.5">{freeGamesCount}</p>
            </div>
          </div>

          <div className="p-4 border-r border-slate-800/80 flex items-center gap-3">
            <span className="p-2 bg-rose-500/10 border border-rose-500/20 rounded-xl text-rose-400">
              <Sparkles className="w-5 h-5" />
            </span>
            <div>
              <p className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">Paid (AAA High Graphics)</p>
              <p className="text-xl font-extrabold text-white leading-tight font-sans mt-0.5">{paidGamesCount}</p>
            </div>
          </div>

          <div className="p-4 flex items-center gap-3">
            <span className="p-2 bg-cyan-500/10 border border-cyan-500/20 rounded-xl text-cyan-400">
              <Trophy className="w-5 h-5" />
            </span>
            <div>
              <p className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">Unlocked Premium</p>
              <p className="text-xl font-extrabold text-white leading-tight font-sans mt-0.5">{unlockedPremiumCount}</p>
            </div>
          </div>
        </div>
      </section>

      {/* --------------------------------------------------------
          3. ACTIVE GAME PLAY BENCH / VIEWPORT
          -------------------------------------------------------- */}
      <main className="px-4 md:px-8 mt-6">
        {activePlayableGame ? (
          <div className="mb-8 space-y-4">
            <div className="flex justify-between items-center bg-slate-900 px-6 py-3 border border-slate-800 rounded-xl">
              <span className="text-xs text-gray-400 font-mono">
                Now Running: <span className="text-white font-bold">{activePlayableGame.title}</span>
              </span>
              <button 
                onClick={() => setActivePlayableGame(null)}
                className="px-3 py-1.5 bg-red-600/10 hover:bg-red-600/20 border border-red-500/20 text-red-400 rounded-lg text-xs font-semibold cursor-pointer transition-all"
              >
                Close Gameplay
              </button>
            </div>

            {/* If it's a Free Playable Arcade Game */}
            {activePlayableGame.playableId ? (
              <PlayableGame 
                playableId={activePlayableGame.playableId} 
                gameTitle={activePlayableGame.title}
                onAddCoins={handleAddCoins}
                onSaveScore={handleSaveScore}
                currentHighScore={userState.highScores[activePlayableGame.playableId] || 0}
              />
            ) : (
              /* If it's a High Graphics Premium Game (Benchmark bench) */
              <div className="bg-slate-900 border border-cyan-500/20 rounded-2xl p-6 shadow-[0_0_20px_rgba(6,182,212,0.1)] relative overflow-hidden flex flex-col md:flex-row gap-6 max-w-4xl mx-auto">
                {/* Background lighting */}
                <div className="absolute -top-16 -right-16 w-36 h-36 bg-cyan-600/10 blur-3xl rounded-full pointer-events-none"></div>

                <div className="flex-1 flex flex-col">
                  <div className="flex justify-between items-center mb-4 pb-3 border-b border-slate-800">
                    <div>
                      <h2 className="text-xl font-bold text-white tracking-wide flex items-center gap-2">
                        <Gauge className="w-5 h-5 text-cyan-400 animate-pulse" /> AAA Graphics Bench
                      </h2>
                      <p className="text-[10px] text-cyan-400/80 font-mono uppercase tracking-widest">Ray Tracing Hardware Simulator</p>
                    </div>
                    <div className="text-right">
                      <span className="text-[9px] text-gray-400 uppercase font-mono">Simulated GPU load</span>
                      <p className="text-lg font-bold font-mono text-cyan-400">{gpuLoad}%</p>
                    </div>
                  </div>

                  {/* Benchmark monitor screen */}
                  <div className="w-full aspect-[4/3] bg-slate-950 border border-slate-850 rounded-xl relative overflow-hidden flex flex-col items-center justify-center p-6">
                    {/* Background game poster */}
                    <img 
                      src={activePlayableGame.image} 
                      alt="" 
                      className="absolute inset-0 w-full h-full object-cover opacity-20 pointer-events-none filter blur-[1px]"
                      referrerPolicy="no-referrer"
                    />

                    {!benchmarking && !benchmarkComplete && (
                      <div className="text-center max-w-xs z-10">
                        <div className="w-16 h-16 rounded-full bg-cyan-500/10 border border-cyan-500/30 flex items-center justify-center mx-auto mb-4 text-cyan-400">
                          <Activity className="w-8 h-8 animate-pulse" />
                        </div>
                        <h4 className="text-white font-bold text-base mb-1">Pre-launch calibration</h4>
                        <p className="text-xs text-gray-400 mb-6">Configure hardware settings and trigger simulated hardware diagnostics to test game performance on this virtual machine.</p>
                        <button
                          onClick={() => {
                            setBenchmarking(true);
                            setBenchmarkProgress(0);
                          }}
                          className="px-6 py-2.5 bg-gradient-to-r from-cyan-600 to-blue-600 hover:from-cyan-500 hover:to-blue-500 text-white text-xs font-bold rounded-xl shadow-[0_0_15px_rgba(6,182,212,0.4)] transition-all cursor-pointer"
                        >
                          Trigger Benchmark Run
                        </button>
                      </div>
                    )}

                    {benchmarking && (
                      <div className="w-full max-w-sm text-center space-y-6 z-10">
                        <div className="relative w-28 h-28 mx-auto flex items-center justify-center">
                          {/* Radial indicator */}
                          <div className="absolute inset-0 rounded-full border-4 border-slate-800"></div>
                          <div className="absolute inset-0 rounded-full border-4 border-cyan-400 border-t-transparent animate-spin"></div>
                          <div className="text-center">
                            <span className="text-3xl font-extrabold font-mono text-white leading-none">{simulatedFps}</span>
                            <p className="text-[9px] text-cyan-400 font-mono tracking-widest uppercase">FPS</p>
                          </div>
                        </div>

                        <div>
                          <p className="text-xs text-gray-400 font-mono">Analyzing Ray-Traced Light Reflections...</p>
                          {/* Progress bar */}
                          <div className="w-full h-2 bg-slate-850 border border-slate-800 rounded-full overflow-hidden mt-2">
                            <div className="h-full bg-cyan-400 transition-all duration-100" style={{ width: `${benchmarkProgress}%` }}></div>
                          </div>
                        </div>

                        {/* Hardware live metrics */}
                        <div className="grid grid-cols-2 gap-4 text-left font-mono">
                          <div className="bg-slate-900/80 border border-slate-850 p-2.5 rounded-xl">
                            <span className="text-[8px] text-gray-500 uppercase tracking-widest leading-none">GPU Core Temp</span>
                            <p className="text-sm font-bold text-rose-400 mt-0.5">{gpuTemp}°C</p>
                          </div>
                          <div className="bg-slate-900/80 border border-slate-850 p-2.5 rounded-xl">
                            <span className="text-[8px] text-gray-500 uppercase tracking-widest leading-none">PCIe Memory load</span>
                            <p className="text-sm font-bold text-amber-400 mt-0.5">{(parseFloat(activePlayableGame.size) * 0.12).toFixed(1)} GB</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {benchmarkComplete && (
                      <div className="text-center max-w-xs z-10">
                        <div className="w-14 h-14 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center text-emerald-400 mx-auto mb-4 shadow-[0_0_15px_rgba(16,185,129,0.2)]">
                          <CheckCircle2 className="w-7 h-7" />
                        </div>
                        <h4 className="text-white font-bold text-base mb-1">Optimized configuration set!</h4>
                        <p className="text-xs text-gray-400 mb-2">Virtual graphics core finished testing. Average performance metrics are healthy.</p>
                        
                        <div className="bg-amber-500/10 border border-amber-500/20 px-3 py-1.5 rounded-xl flex items-center gap-1.5 justify-center mb-6 max-w-max mx-auto animate-pulse">
                          <Coins className="w-4 h-4 text-amber-500 fill-amber-500" />
                          <span className="text-xs text-amber-300 font-bold font-mono">+250 Rehan Coins Added!</span>
                        </div>

                        <button
                          onClick={() => {
                            setBenchmarkProgress(0);
                            setBenchmarkComplete(false);
                            setBenchmarking(false);
                          }}
                          className="px-5 py-2 bg-slate-850 hover:bg-slate-800 text-white text-xs border border-slate-700 hover:border-slate-600 rounded-xl transition-all cursor-pointer"
                        >
                          Rerun Diagnostic
                        </button>
                      </div>
                    )}
                  </div>
                </div>

                {/* Benchmark Configuration Console */}
                <div className="w-full md:w-64 border-t md:border-t-0 md:border-l border-slate-800 pt-6 md:pt-0 md:pl-6 flex flex-col justify-between font-sans">
                  <div className="space-y-5">
                    <h4 className="text-xs text-cyan-400 font-bold tracking-widest uppercase flex items-center gap-1 font-mono">
                      <Sliders className="w-3.5 h-3.5" /> Hardware setup
                    </h4>

                    {/* Resolution toggle */}
                    <div className="space-y-2">
                      <span className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">Resolution</span>
                      <div className="grid grid-cols-3 gap-1 bg-slate-950 p-1 border border-slate-800 rounded-xl text-center">
                        {(['1080p', '1440p', '4K'] as const).map(res => (
                          <button
                            key={res}
                            disabled={benchmarking}
                            onClick={() => setBenchmarkResolution(res)}
                            className={`py-1.5 rounded-lg text-[10px] font-bold font-mono cursor-pointer transition-all ${
                              benchmarkResolution === res 
                                ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' 
                                : 'text-gray-500 hover:text-white'
                            }`}
                          >
                            {res}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* Ray tracing toggle */}
                    <div className="space-y-2">
                      <span className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">Ray Tracing</span>
                      <div className="grid grid-cols-3 gap-1 bg-slate-950 p-1 border border-slate-800 rounded-xl text-center">
                        {(['Off', 'Medium', 'Psycho RTX'] as const).map(rt => (
                          <button
                            key={rt}
                            disabled={benchmarking}
                            onClick={() => setRayTracing(rt)}
                            className={`py-1.5 rounded-lg text-[9px] font-bold font-mono cursor-pointer transition-all ${
                              rayTracing === rt 
                                ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' 
                                : 'text-gray-500 hover:text-white'
                            }`}
                          >
                            {rt}
                          </button>
                        ))}
                      </div>
                    </div>

                    {/* DLSS Super Resolution */}
                    <div className="space-y-2">
                      <span className="text-[10px] text-gray-400 font-mono uppercase tracking-wider">DLSS Mode</span>
                      <div className="grid grid-cols-3 gap-1 bg-slate-950 p-1 border border-slate-800 rounded-xl text-center">
                        {(['Off', 'Quality', 'Performance'] as const).map(dl => (
                          <button
                            key={dl}
                            disabled={benchmarking}
                            onClick={() => setDlssMode(dl)}
                            className={`py-1.5 rounded-lg text-[10px] font-bold font-mono cursor-pointer transition-all ${
                              dlssMode === dl 
                                ? 'bg-cyan-500/10 text-cyan-400 border border-cyan-500/20' 
                                : 'text-gray-500 hover:text-white'
                            }`}
                          >
                            {dl}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>

                  <div className="mt-6 pt-4 border-t border-slate-800 space-y-2 text-[10px] text-gray-400 font-mono">
                    <div className="flex justify-between">
                      <span>DirectX Core:</span>
                      <span className="text-white">v12.2</span>
                    </div>
                    <div className="flex justify-between">
                      <span>VRAM Allocation:</span>
                      <span className="text-white">{(benchmarkResolution === '4K' ? 12 : 8)} GB DDR6</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Avg Diagnostic:</span>
                      <span className="text-cyan-400 font-bold">Passed</span>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        ) : null}
      </main>

      {/* --------------------------------------------------------
          4. GAMES CATALOG GRID (THE CORE 150 GAMES DISPLAY)
          -------------------------------------------------------- */}
      <section className="px-4 md:px-8 mt-6">
        <div className="flex flex-col gap-6">
          
          {/* Section banner heading */}
          <div className="flex justify-between items-end border-b border-slate-900 pb-3 flex-wrap gap-4">
            <div>
              <h3 className="text-lg font-extrabold text-white tracking-wide uppercase font-sans">
                Explore Games Library <span className="text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">({filteredGamesList.length} / 150+)</span>
              </h3>
              <p className="text-xs text-gray-400 font-sans">Select any catalog item to view specifications, hardware requirements, and play parameters.</p>
            </div>

            {/* Sorter Selector */}
            <div className="flex items-center gap-2">
              <span className="text-xs text-gray-500 font-mono">Sort By:</span>
              <select
                value={sortBy}
                onChange={e => setSortBy(e.target.value as any)}
                className="bg-slate-900 border border-slate-800 rounded-xl px-3 py-1.5 text-xs text-white font-medium focus:border-purple-500 focus:outline-none"
              >
                <option value="popularity">Popularity (DLs)</option>
                <option value="rating">High Ratings</option>
                <option value="size">Disk Size</option>
              </select>
            </div>
          </div>

          {/* Filtering rail container */}
          <div className="flex flex-col gap-4">
            
            {/* Search Bar and licensing tabs */}
            <div className="flex flex-col md:flex-row gap-3">
              <div className="relative flex-1">
                <Search className="w-4 h-4 text-gray-500 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="text"
                  placeholder="Search among 150+ titles... (e.g. Cyberpunk, Retro Snake, God of War)"
                  value={searchQuery}
                  onChange={e => setSearchQuery(e.target.value)}
                  className="w-full bg-slate-900 border border-slate-800 hover:border-slate-700 focus:border-purple-500/80 rounded-2xl pl-11 pr-4 py-3 text-sm text-white focus:outline-none transition-colors placeholder:text-gray-600 font-sans"
                />
              </div>

              {/* License filters buttons */}
              <div className="flex bg-slate-950 p-1 border border-slate-900 rounded-2xl text-center self-start md:self-auto">
                <button
                  onClick={() => setSelectedLicense('all')}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                    selectedLicense === 'all' 
                      ? 'bg-purple-600 text-white shadow-md' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  All 150+
                </button>
                <button
                  onClick={() => setSelectedLicense('free')}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                    selectedLicense === 'free' 
                      ? 'bg-purple-600 text-white shadow-md' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  25 Free
                </button>
                <button
                  onClick={() => setSelectedLicense('paid')}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                    selectedLicense === 'paid' 
                      ? 'bg-purple-600 text-white shadow-md' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  125 Premium Paid
                </button>
                <button
                  onClick={() => setSelectedLicense('unlocked')}
                  className={`px-4 py-2 rounded-xl text-xs font-semibold cursor-pointer transition-all ${
                    selectedLicense === 'unlocked' 
                      ? 'bg-purple-600 text-white shadow-md' 
                      : 'text-gray-400 hover:text-white'
                  }`}
                >
                  My Unlocked ({unlockedPremiumCount})
                </button>
              </div>
            </div>

            {/* Category selection scroll bar */}
            <div className="flex gap-1.5 overflow-x-auto pb-2 scrollbar-none">
              {['All', 'Arcade', 'Puzzle', 'Action', 'RPG', 'Racing', 'Sports', 'Shooter', 'Simulation', 'Adventure', 'Strategy'].map(cat => (
                <button
                  key={cat}
                  onClick={() => setSelectedCategory(cat)}
                  className={`px-4 py-1.5 rounded-full border text-xs font-bold font-sans transition-all cursor-pointer flex-shrink-0 ${
                    selectedCategory === cat
                      ? 'bg-purple-600/10 border-purple-500 text-purple-300'
                      : 'bg-slate-900/50 border-slate-850 hover:border-slate-700 text-gray-400 hover:text-white'
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Catalog grid */}
          {filteredGamesList.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {filteredGamesList.map(game => (
                <GameCard
                  key={game.id}
                  game={game}
                  isUnlocked={userState.unlockedGames.includes(game.id)}
                  onViewDetails={setSelectedDetailsGame}
                  onLaunchGame={handleLaunchGame}
                  pinExpiresAt={userState.pinUnlocks ? userState.pinUnlocks[game.id] : undefined}
                />
              ))}
            </div>
          ) : (
            <div className="text-center py-16 bg-slate-900/10 border border-dashed border-slate-800 rounded-3xl p-6">
              <span className="text-4xl">🔍</span>
              <h4 className="text-white font-bold text-base mt-4">No Matching Games Found</h4>
              <p className="text-xs text-gray-500 mt-1 max-w-xs mx-auto leading-relaxed">
                We couldn't locate any games meeting your active query. Try toggling your category filters or switching your license tags!
              </p>
            </div>
          )}
        </div>
      </section>

      {/* --------------------------------------------------------
          5. MODALS VIEWPORTS
          -------------------------------------------------------- */}
      {/* Game specifications panel */}
      <GameDetailsModal
        isOpen={selectedDetailsGame !== null}
        onClose={() => setSelectedDetailsGame(null)}
        game={selectedDetailsGame}
        isUnlocked={selectedDetailsGame ? userState.unlockedGames.includes(selectedDetailsGame.id) : false}
        userCoins={userState.coins}
        onUnlockWithCoins={(id, cost) => {
          handleUnlockWithCoins(id, cost);
          setSelectedDetailsGame(null);
        }}
        onBuyWithCash={handleBuyWithCash}
        onLaunchGame={handleLaunchGame}
        pinExpiresAt={selectedDetailsGame && userState.pinUnlocks ? userState.pinUnlocks[selectedDetailsGame.id] : undefined}
        onActivatePin={handleActivatePin}
      />

      {/* Payment checkout modal (direct cash license unlock) */}
      <CheckoutModal
        isOpen={selectedCheckoutGame !== null}
        onClose={() => setSelectedCheckoutGame(null)}
        gameTitle={selectedCheckoutGame?.title}
        price={selectedCheckoutGame?.price}
        onPaymentSuccess={handlePaymentSuccess}
      />

      {/* Wallet coins recharge modal */}
      <CheckoutModal
        isOpen={isRechargeModalOpen}
        onClose={() => setIsRechargeModalOpen(false)}
        gameTitle="6,000 Wallet Coins Pack"
        price={499}
        onPaymentSuccess={handlePaymentSuccess}
      />

      {/* --------------------------------------------------------
          6. FLOATING CUSTOMER SUPPORT (WHATSAPP WIDGET)
          -------------------------------------------------------- */}
      <a
        href="https://wa.me/923095794863?text=Hello%20Rehan%20Gaming%20World%2C%20I%20want%20to%20purchase%20a%20game%20PIN."
        target="_blank"
        rel="noopener noreferrer"
        className="fixed bottom-6 right-6 z-40 bg-emerald-500 hover:bg-emerald-400 text-white p-4 rounded-full shadow-[0_0_20px_rgba(16,185,129,0.5)] hover:shadow-[0_0_25px_rgba(16,185,129,0.7)] hover:-translate-y-1 active:translate-y-0 transition-all duration-300 flex items-center justify-center group"
        id="whatsapp_floating_support"
      >
        <MessageSquare className="w-6 h-6 fill-white" />
        <span className="max-w-0 overflow-hidden group-hover:max-w-xs group-hover:ml-3 transition-all duration-300 ease-out font-sans font-bold text-sm whitespace-nowrap">
          WhatsApp Support (Rehan)
        </span>
      </a>

      {/* Admin Command Panel Modal */}
      {isAdminPanelOpen && (
        <AdminPanel
          isOpen={isAdminPanelOpen}
          onClose={() => setIsAdminPanelOpen(false)}
          games={games}
          pins={pins}
          onAddGame={handleAddGame}
          onDeleteGame={handleDeleteGame}
          onGeneratePin={handleGeneratePin}
          onDeletePin={handleDeletePin}
        />
      )}

      {/* --------------------------------------------------------
          7. HAMBURGER SLIDING DRAWER MENU
          -------------------------------------------------------- */}
      <AnimatePresence>
        {isNavDrawerOpen && (
          <>
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsNavDrawerOpen(false)}
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 cursor-pointer"
            />

            {/* Sidebar Container */}
            <motion.div
              initial={{ x: '-100%' }}
              animate={{ x: 0 }}
              exit={{ x: '-100%' }}
              transition={{ type: 'spring', damping: 25, stiffness: 200 }}
              className="fixed left-0 top-0 bottom-0 w-72 sm:w-80 bg-slate-900 border-r border-slate-800 z-50 flex flex-col justify-between shadow-[0_0_30px_rgba(0,0,0,0.5)]"
            >
              {/* Drawer Header */}
              <div className="p-6 border-b border-slate-800 bg-slate-950/20">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-9 h-9 rounded-xl overflow-hidden border border-purple-500/30 flex items-center justify-center bg-slate-950">
                      <img 
                        src={LOGO_IMAGE_PATH} 
                        alt="Rehan Gaming Logo" 
                        className="w-full h-full object-cover scale-110"
                        referrerPolicy="no-referrer"
                      />
                    </div>
                    <div>
                      <h2 className="text-sm font-black tracking-wider text-white uppercase font-sans">
                        REHAN GAMING
                      </h2>
                      <span className="text-[9px] font-mono tracking-widest text-purple-400 font-bold block uppercase">
                        150+ Games Hub
                      </span>
                    </div>
                  </div>
                  <button
                    onClick={() => setIsNavDrawerOpen(false)}
                    className="p-1.5 hover:bg-slate-800 border border-transparent hover:border-slate-700 text-gray-400 hover:text-white rounded-lg cursor-pointer transition-colors"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Drawer Links Body */}
              <div className="flex-1 overflow-y-auto py-6 px-4 space-y-2">
                {/* Home */}
                <button
                  onClick={() => {
                    setIsNavDrawerOpen(false);
                    setSearchQuery('');
                    setSelectedCategory('All');
                    setSelectedLicense('all');
                  }}
                  className="w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-left font-bold text-xs font-sans text-gray-300 hover:text-white hover:bg-purple-900/10 border border-transparent hover:border-purple-500/20 transition-all cursor-pointer"
                >
                  <Home className="w-4 h-4 text-purple-400" />
                  <span>Home Page</span>
                </button>

                {/* About */}
                <button
                  onClick={() => {
                    setIsNavDrawerOpen(false);
                    setIsAboutOpen(true);
                  }}
                  className="w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-left font-bold text-xs font-sans text-gray-300 hover:text-white hover:bg-purple-900/10 border border-transparent hover:border-purple-500/20 transition-all cursor-pointer"
                >
                  <Info className="w-4 h-4 text-purple-400" />
                  <span>About Platform</span>
                </button>

                {/* Contact Us */}
                <button
                  onClick={() => {
                    setIsNavDrawerOpen(false);
                    setIsContactOpen(true);
                  }}
                  className="w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-left font-bold text-xs font-sans text-gray-300 hover:text-white hover:bg-purple-900/10 border border-transparent hover:border-purple-500/20 transition-all cursor-pointer"
                >
                  <PhoneCall className="w-4 h-4 text-purple-400" />
                  <span>Contact Us</span>
                </button>

                {/* Customer Service */}
                <a
                  href="https://wa.me/923095794863?text=Hello%20Rehan%20Gaming%20World%2C%20I%20want%20to%20purchase%20a%20game%20PIN."
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setIsNavDrawerOpen(false)}
                  className="w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-left font-bold text-xs font-sans text-gray-300 hover:text-white hover:bg-purple-900/10 border border-transparent hover:border-purple-500/20 transition-all cursor-pointer"
                >
                  <Headphones className="w-4 h-4 text-purple-400" />
                  <span>Customer Service</span>
                </a>

                <div className="h-px bg-slate-800/80 my-4" />

                {/* Signup & Login Buttons (directly logs out and loads Auth screen tab) */}
                <div className="space-y-2 pt-2">
                  <p className="text-[10px] font-mono text-gray-500 px-4 uppercase font-bold tracking-widest">
                    Account Operations
                  </p>
                  
                  {/* Active Account indicator */}
                  <div className="mx-4 mb-2 p-2.5 bg-slate-950 border border-slate-850 rounded-xl">
                    <p className="text-[9px] text-gray-500 uppercase font-mono font-bold">Active User</p>
                    <p className="text-xs text-white font-black">{currentUser.username}</p>
                    {currentUser.isAdmin && (
                      <span className="inline-block mt-1 px-1.5 py-0.5 bg-red-950/40 border border-red-500/20 text-red-400 font-mono text-[9px] font-bold rounded">
                        ADMINISTRATOR
                      </span>
                    )}
                  </div>

                  <button
                    onClick={() => {
                      setIsNavDrawerOpen(false);
                      handleLogout();
                    }}
                    className="w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-left font-bold text-xs font-sans text-red-400 hover:text-red-300 hover:bg-red-950/20 border border-transparent hover:border-red-500/20 transition-all cursor-pointer"
                  >
                    <LogOut className="w-4 h-4" />
                    <span>Log Out of Hub</span>
                  </button>

                  <button
                    onClick={() => {
                      setIsNavDrawerOpen(false);
                      handleLogout();
                    }}
                    className="w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-left font-bold text-xs font-sans text-purple-300 hover:text-purple-200 hover:bg-purple-900/10 border border-transparent hover:border-purple-500/20 transition-all cursor-pointer"
                  >
                    <UserPlus className="w-4 h-4" />
                    <span>Register New Account</span>
                  </button>

                  <button
                    onClick={() => {
                      setIsNavDrawerOpen(false);
                      handleLogout();
                    }}
                    className="w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-left font-bold text-xs font-sans text-purple-300 hover:text-purple-200 hover:bg-purple-900/10 border border-transparent hover:border-purple-500/20 transition-all cursor-pointer"
                  >
                    <LogIn className="w-4 h-4" />
                    <span>Login with Another</span>
                  </button>
                </div>
              </div>

              {/* Drawer Footer */}
              <div className="p-6 border-t border-slate-800 bg-slate-950/40 text-center space-y-2">
                <p className="text-[10px] text-gray-500 font-mono">
                  Curated & Built by Rehan
                </p>
                <a 
                  href="https://wa.me/923095794863"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block text-xs font-bold text-emerald-400 hover:text-emerald-300 font-mono"
                >
                  WhatsApp: +92 309 5794863
                </a>
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      {/* --------------------------------------------------------
          8. ABOUT PLATFORM MODAL
          -------------------------------------------------------- */}
      <AnimatePresence>
        {isAboutOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsAboutOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm cursor-pointer"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-lg bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 overflow-hidden shadow-[0_0_50px_rgba(147,51,234,0.15)] max-h-[85vh] overflow-y-auto"
            >
              {/* Ornate corner elements */}
              <div className="absolute -top-16 -right-16 w-32 h-32 bg-purple-600/10 blur-3xl rounded-full"></div>
              <div className="absolute -bottom-16 -left-16 w-32 h-32 bg-cyan-600/10 blur-3xl rounded-full"></div>

              {/* Close Button */}
              <button
                onClick={() => setIsAboutOpen(false)}
                className="absolute right-4 top-4 p-1.5 hover:bg-slate-800 border border-transparent hover:border-slate-700 text-gray-400 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>

              {/* Brand Logo and Title */}
              <div className="flex flex-col items-center text-center mb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden border border-purple-500/40 shadow-lg mb-3 bg-slate-950">
                  <img 
                    src={LOGO_IMAGE_PATH} 
                    alt="Logo" 
                    className="w-full h-full object-cover scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-xl font-black text-white tracking-wide uppercase">
                  About Rehan Gaming World
                </h3>
                <span className="text-[10px] text-purple-400 font-mono tracking-widest uppercase">The Next-Gen Cloud Platform</span>
              </div>

              {/* Content text */}
              <div className="space-y-4 text-xs text-gray-300 leading-relaxed font-sans">
                <p>
                  Welcome to <strong className="text-purple-400 font-black text-transparent bg-clip-text bg-gradient-to-r from-purple-400 to-pink-500">Rehan Gaming World</strong>, your premier destination for high-quality, high-speed, instant-play cloud gaming. Curated and built with passion by <strong className="text-white">Admin Rehan</strong>, this hub represents the peak of arcade and premium simulation.
                </p>
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="p-3 bg-slate-950/60 border border-slate-850 rounded-xl">
                    <span className="text-purple-400 font-bold font-mono text-[10px] tracking-wider block uppercase mb-1">🎮 Catalog Size</span>
                    <strong className="text-white text-base">150+ Premium Titles</strong>
                  </div>
                  <div className="p-3 bg-slate-950/60 border border-slate-850 rounded-xl">
                    <span className="text-purple-400 font-bold font-mono text-[10px] tracking-wider block uppercase mb-1">⚡ Platform Engine</span>
                    <strong className="text-white text-base">No Install Cloud Play</strong>
                  </div>
                  <div className="p-3 bg-slate-950/60 border border-slate-850 rounded-xl">
                    <span className="text-purple-400 font-bold font-mono text-[10px] tracking-wider block uppercase mb-1">💎 Pricing Model</span>
                    <strong className="text-white text-base">Free + Custom Access PINs</strong>
                  </div>
                  <div className="p-3 bg-slate-950/60 border border-slate-850 rounded-xl">
                    <span className="text-purple-400 font-bold font-mono text-[10px] tracking-wider block uppercase mb-1">🚀 Benchmarks</span>
                    <strong className="text-white text-base">Up to Ultra AAA 4K</strong>
                  </div>
                </div>

                <p className="pt-2">
                  We feature 25 absolutely free arcade games for instant casual playing and 125 ultra-premium AAA titles that can be unlocked either via Rehan Coins (RC) or custom 100% verified duration access PINs. Direct customer assistance is available on WhatsApp 24/7 to help you recharge your coin wallet, unlock custom privileges, or clear benchmark tests.
                </p>

                <p className="text-[10px] text-gray-500 italic font-mono pt-4 border-t border-slate-850/80 text-center">
                  Version 4.2.0 • Licensed securely. Created with pride by Rehan.
                </p>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* --------------------------------------------------------
          9. CONTACT US MODAL
          -------------------------------------------------------- */}
      <AnimatePresence>
        {isContactOpen && (
          <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setIsContactOpen(false)}
              className="absolute inset-0 bg-black/70 backdrop-blur-sm cursor-pointer"
            />

            {/* Modal Body */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative w-full max-w-md bg-slate-900 border border-slate-800 rounded-3xl p-6 sm:p-8 overflow-hidden shadow-[0_0_50px_rgba(168,85,247,0.15)]"
            >
              {/* Ornate corner elements */}
              <div className="absolute -top-16 -right-16 w-32 h-32 bg-purple-600/10 blur-3xl rounded-full"></div>
              <div className="absolute -bottom-16 -left-16 w-32 h-32 bg-cyan-600/10 blur-3xl rounded-full"></div>

              {/* Close Button */}
              <button
                onClick={() => setIsContactOpen(false)}
                className="absolute right-4 top-4 p-1.5 hover:bg-slate-800 border border-transparent hover:border-slate-700 text-gray-400 hover:text-white rounded-lg transition-colors cursor-pointer"
              >
                <X className="w-4.5 h-4.5" />
              </button>

              {/* Header */}
              <div className="flex flex-col items-center text-center mb-6">
                <div className="w-16 h-16 rounded-full overflow-hidden border border-purple-500/40 shadow-lg mb-3 bg-slate-950">
                  <img 
                    src={LOGO_IMAGE_PATH} 
                    alt="Logo" 
                    className="w-full h-full object-cover scale-110"
                    referrerPolicy="no-referrer"
                  />
                </div>
                <h3 className="text-xl font-black text-white tracking-wide uppercase">
                  Contact Admin Rehan
                </h3>
                <span className="text-[10px] text-purple-400 font-mono tracking-widest uppercase">Direct Communication Channels</span>
              </div>

              {/* Contact Details List */}
              <div className="space-y-4 text-xs font-sans">
                <p className="text-gray-300 text-center leading-relaxed">
                  Have questions about coin packs, premium game access PIN activation, or custom platform setup? Contact Admin Rehan directly through any of our channels:
                </p>

                <div className="space-y-2.5">
                  {/* WhatsApp */}
                  <a
                    href="https://wa.me/923095794863?text=Hello%20Rehan%20Gaming%20World%2C%20I%20want%20to%20get%20in%20touch%20with%20you."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-4 p-3 bg-emerald-950/20 hover:bg-emerald-950/40 border border-emerald-500/10 hover:border-emerald-500/30 rounded-xl transition-all text-gray-200 hover:text-white cursor-pointer"
                  >
                    <div className="w-8 h-8 rounded-lg bg-emerald-500 flex items-center justify-center text-white font-extrabold text-sm">
                      WA
                    </div>
                    <div>
                      <strong className="block text-[11px] text-emerald-400 font-mono uppercase font-black">WhatsApp Chat (Fastest response)</strong>
                      <span className="text-xs">+92 309 5794863</span>
                    </div>
                  </a>

                  {/* Email */}
                  <a
                    href="mailto:rehan76182@gmail.com"
                    className="flex items-center gap-4 p-3 bg-purple-950/20 hover:bg-purple-950/40 border border-purple-500/10 hover:border-purple-500/30 rounded-xl transition-all text-gray-200 hover:text-white cursor-pointer"
                  >
                    <div className="w-8 h-8 rounded-lg bg-purple-600 flex items-center justify-center text-white font-bold text-xs font-mono">
                      @
                    </div>
                    <div>
                      <strong className="block text-[11px] text-purple-400 font-mono uppercase font-black">Official Email Support</strong>
                      <span className="text-xs">rehan76182@gmail.com</span>
                    </div>
                  </a>

                  {/* Operational Time */}
                  <div className="flex items-center gap-4 p-3 bg-slate-950 border border-slate-850 rounded-xl text-gray-400">
                    <div className="w-8 h-8 rounded-lg bg-slate-800 flex items-center justify-center text-gray-300 font-bold text-xs font-mono">
                      24h
                    </div>
                    <div>
                      <strong className="block text-[11px] text-gray-500 font-mono uppercase font-black">Operating Hours</strong>
                      <span className="text-xs">24/7 Lifetime Global Availability</span>
                    </div>
                  </div>
                </div>

                <div className="pt-4 border-t border-slate-850 text-center">
                  <button
                    onClick={() => setIsContactOpen(false)}
                    className="px-6 py-2 bg-slate-950 hover:bg-slate-800 border border-slate-800 hover:border-slate-700 text-gray-300 hover:text-white font-bold rounded-xl transition-all text-xs cursor-pointer"
                  >
                    Close Window
                  </button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

    </div>
  );
}
