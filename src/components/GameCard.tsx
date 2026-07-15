import React from 'react';
import { Star, Download, Coins, ShieldAlert, KeyRound, PlayCircle } from 'lucide-react';
import { Game } from '../types';

interface GameCardProps {
  key?: string | number;
  game: Game;
  isUnlocked: boolean;
  onViewDetails: (game: Game) => void;
  onLaunchGame: (game: Game) => void;
  pinExpiresAt?: number;
}

export default function GameCard({ 
  game, 
  isUnlocked, 
  onViewDetails, 
  onLaunchGame,
  pinExpiresAt
}: GameCardProps) {
  
  const isPinUnlocked = pinExpiresAt ? pinExpiresAt > Date.now() : false;
  const isCurrentlyUnlocked = isUnlocked || isPinUnlocked;

  const getGraphicsLabelColor = (level: Game['graphicsLevel']) => {
    switch (level) {
      case 'Ultra AAA': return 'text-rose-400 bg-rose-500/10 border-rose-500/20';
      case 'High': return 'text-purple-400 bg-purple-500/10 border-purple-500/20';
      case 'Medium': return 'text-blue-400 bg-blue-500/10 border-blue-500/20';
      default: return 'text-emerald-400 bg-emerald-500/10 border-emerald-500/20';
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
    
    if (days > 0) return `${days}d ${hours}h`;
    if (hours > 0) return `${hours}h ${mins}m`;
    return `${mins}m left`;
  };

  return (
    <div 
      onClick={() => onViewDetails(game)}
      className={`group bg-slate-900 border rounded-2xl overflow-hidden transition-all duration-300 transform hover:-translate-y-1 flex flex-col justify-between h-[340px] cursor-pointer select-none relative font-sans ${
        isPinUnlocked 
          ? 'border-amber-500/50 hover:border-amber-400 shadow-[0_0_15px_rgba(245,158,11,0.15)] hover:shadow-[0_0_25px_rgba(245,158,11,0.25)]' 
          : isUnlocked
            ? 'border-emerald-600/40 hover:border-emerald-500 hover:shadow-[0_0_20px_rgba(16,185,129,0.15)]'
            : 'border-slate-800/80 hover:border-purple-500/40 hover:shadow-[0_0_20px_rgba(147,51,234,0.15)]'
      }`}
    >
      {/* Top Banner section */}
      <div className="relative h-40 w-full bg-slate-950 overflow-hidden">
        {/* Glowing badge inside image */}
        <div className="absolute top-3 left-3 z-10 flex gap-1.5">
          <span className="px-2 py-0.5 rounded text-[9px] font-bold tracking-wider font-mono bg-slate-950/80 backdrop-blur text-white border border-slate-800">
            {game.category}
          </span>
          <span className={`px-2 py-0.5 rounded text-[9px] font-bold tracking-wider font-mono border ${getGraphicsLabelColor(game.graphicsLevel)}`}>
            {game.graphicsLevel}
          </span>
        </div>

        {/* Price/Free tag in top right */}
        <div className="absolute top-3 right-3 z-10">
          {game.isFree ? (
            <span className="px-2 py-0.5 rounded-md text-[9px] font-extrabold tracking-widest font-mono uppercase bg-emerald-500/90 text-white shadow-md">
              FREE
            </span>
          ) : isPinUnlocked ? (
            <span className="px-2 py-0.5 rounded-md text-[9px] font-extrabold tracking-widest font-mono uppercase bg-amber-500 text-slate-950 border border-amber-300 shadow-md animate-pulse">
              PIN • {getPinTimeRemaining()}
            </span>
          ) : isUnlocked ? (
            <span className="px-2 py-0.5 rounded-md text-[9px] font-extrabold tracking-widest font-mono uppercase bg-cyan-600/90 text-white border border-cyan-400/20 shadow-md">
              UNLOCKED
            </span>
          ) : (
            <span className="px-2 py-0.5 rounded-md text-[9px] font-extrabold tracking-wider font-mono bg-purple-600/90 text-white shadow-md flex items-center gap-1">
              ₹{game.price}
            </span>
          )}
        </div>

        {/* Thumbnail Background image */}
        <img 
          src={game.image} 
          alt={game.title} 
          className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
          referrerPolicy="no-referrer"
          loading="lazy"
        />
        
        {/* Soft black shadow over banner */}
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900 via-transparent to-transparent"></div>
      </div>

      {/* Info Body */}
      <div className="p-4 flex-1 flex flex-col justify-between">
        <div className="space-y-1">
          <div className="flex justify-between items-start gap-2">
            <h4 className={`text-sm font-bold text-white transition-colors line-clamp-1 ${isPinUnlocked ? 'group-hover:text-amber-400' : 'group-hover:text-purple-400'}`}>
              {game.title}
            </h4>
            <div className="flex items-center gap-0.5 text-xs text-amber-400 font-mono flex-shrink-0">
              <Star className="w-3 h-3 fill-amber-400" />
              <span>{game.rating}</span>
            </div>
          </div>
          <p className="text-[11px] text-gray-400 line-clamp-2 leading-relaxed">
            {game.description}
          </p>
        </div>

        {/* Size, Downloads, and actions */}
        <div className="pt-3 border-t border-slate-800/60 mt-2">
          <div className="flex items-center justify-between text-[10px] text-gray-500 font-mono mb-2.5">
            <span>Size: {game.size}</span>
            <span>DL: {game.downloads}</span>
          </div>

          {/* Quick trigger CTA button */}
          {game.isFree ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onLaunchGame(game);
              }}
              className="w-full py-2 rounded-xl text-[11px] font-bold tracking-wide uppercase bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <PlayCircle className="w-3.5 h-3.5" /> Play Instant Game
            </button>
          ) : isPinUnlocked ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onLaunchGame(game);
              }}
              className="w-full py-2 rounded-xl text-[11px] font-bold tracking-wide uppercase bg-gradient-to-r from-amber-600 to-yellow-500 hover:from-amber-500 hover:to-yellow-450 text-white flex items-center justify-center gap-1.5 transition-all cursor-pointer shadow-[0_0_10px_rgba(245,158,11,0.2)]"
            >
              <PlayCircle className="w-3.5 h-3.5" /> Launch PIN Access
            </button>
          ) : isUnlocked ? (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onLaunchGame(game);
              }}
              className="w-full py-2 rounded-xl text-[11px] font-bold tracking-wide uppercase bg-emerald-600 hover:bg-emerald-500 text-white flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <PlayCircle className="w-3.5 h-3.5" /> Launch Game
            </button>
          ) : (
            <button
              onClick={(e) => {
                e.stopPropagation();
                onViewDetails(game);
              }}
              className="w-full py-2 rounded-xl text-[11px] font-bold tracking-wide uppercase bg-slate-800 hover:bg-slate-750 text-purple-400 hover:text-purple-300 border border-slate-700/60 hover:border-purple-500/30 flex items-center justify-center gap-1.5 transition-all cursor-pointer"
            >
              <KeyRound className="w-3.5 h-3.5" /> Unlock Premium
            </button>
          )}
        </div>
      </div>
    </div>
  );
}
