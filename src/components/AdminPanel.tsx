import React, { useState } from 'react';
import { 
  X, Trash2, Plus, Key, Calendar, Clock, Lock, Unlock, 
  Gamepad2, Check, Copy, PlusCircle, Search, Sliders, 
  Database, Upload, ShieldAlert, Sparkles, Coins, HelpCircle
} from 'lucide-react';
import { Game, GamePin } from '../types';

interface AdminPanelProps {
  isOpen: boolean;
  onClose: () => void;
  games: Game[];
  onAddGame: (game: Game) => void;
  onDeleteGame: (gameId: string) => void;
  pins: GamePin[];
  onGeneratePin: (gameId: string, durationDays: number) => void;
  onDeletePin: (pin: string) => void;
}

export default function AdminPanel({
  isOpen,
  onClose,
  games,
  onAddGame,
  onDeleteGame,
  pins,
  onGeneratePin,
  onDeletePin
}: AdminPanelProps) {
  const [activeTab, setActiveTab] = useState<'games' | 'pins'>('games');
  const [searchTerm, setSearchTerm] = useState('');
  
  // Game Creation Form State
  const [isAddingGame, setIsAddingGame] = useState(false);
  const [newGame, setNewGame] = useState<Partial<Game>>({
    title: '',
    category: 'Action',
    description: '',
    isFree: false,
    price: 499,
    coinCost: 5000,
    rating: 4.5,
    graphicsLevel: 'High',
    image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80',
    size: '45 GB',
    downloads: '150K+',
    features: ['RTX Enabled', 'Dynamic Physics', 'Multilingual Audio'],
    requirements: {
      os: 'Windows 11 (64-bit)',
      processor: 'Intel Core i5-11400 / AMD Ryzen 5 3600',
      memory: '16 GB RAM',
      graphics: 'NVIDIA RTX 3060 / AMD RX 6600 XT'
    }
  });
  
  // PIN Generation State
  const [selectedGameId, setSelectedGameId] = useState('');
  const [pinDuration, setPinDuration] = useState<number>(7);
  const [generatedPinText, setGeneratedPinText] = useState('');
  const [copiedPin, setCopiedPin] = useState<string | null>(null);

  if (!isOpen) return null;

  const paidGames = games.filter(g => !g.isFree);

  const handleCreateGame = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newGame.title || !newGame.description) return;
    
    const gameId = `p-custom-${Date.now()}`;
    const fullGame: Game = {
      ...(newGame as Game),
      id: gameId,
      features: typeof newGame.features === 'string' 
        ? (newGame.features as string).split(',').map(f => f.trim()) 
        : newGame.features || []
    };
    
    onAddGame(fullGame);
    setIsAddingGame(false);
    // Reset
    setNewGame({
      title: '',
      category: 'Action',
      description: '',
      isFree: false,
      price: 499,
      coinCost: 5000,
      rating: 4.5,
      graphicsLevel: 'High',
      image: 'https://images.unsplash.com/photo-1542751371-adc38448a05e?auto=format&fit=crop&w=600&q=80',
      size: '45 GB',
      downloads: '150K+',
      features: ['RTX Enabled', 'Dynamic Physics', 'Multilingual Audio'],
      requirements: {
        os: 'Windows 11 (64-bit)',
        processor: 'Intel Core i5-11400 / AMD Ryzen 5 3600',
        memory: '16 GB RAM',
        graphics: 'NVIDIA RTX 3060 / AMD RX 6600 XT'
      }
    });
  };

  const handleGeneratePinSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedGameId) return;
    onGeneratePin(selectedGameId, pinDuration);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text);
    setCopiedPin(text);
    setTimeout(() => setCopiedPin(null), 2000);
  };

  const filteredGames = games.filter(g => 
    g.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
    g.category.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/90 backdrop-blur-md flex items-center justify-center p-4">
      {/* Modal Container */}
      <div className="bg-slate-900 border border-purple-500/30 rounded-2xl w-full max-w-4xl h-[85vh] overflow-hidden shadow-[0_0_50px_rgba(168,85,247,0.25)] flex flex-col relative font-sans text-gray-200">
        
        {/* Top Header */}
        <div className="bg-slate-950 px-6 py-4 border-b border-slate-800 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-purple-600/20 border border-purple-500/30 rounded-xl text-purple-400">
              <ShieldAlert className="w-5 h-5 animate-pulse" />
            </div>
            <div>
              <h2 className="text-lg font-extrabold text-white uppercase tracking-wider">Rehan Command Center</h2>
              <p className="text-[10px] text-gray-400 font-mono">AUTHORIZED ADMIN PANEL • EXCLUSIVE CONTROL</p>
            </div>
          </div>
          <button 
            onClick={onClose}
            className="p-1.5 text-gray-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab Selection */}
        <div className="flex border-b border-slate-800 bg-slate-950/40 px-6 gap-6">
          <button
            onClick={() => setActiveTab('games')}
            className={`py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'games' 
                ? 'border-purple-500 text-white' 
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            <Gamepad2 className="w-4 h-4" /> Games Management ({games.length})
          </button>
          <button
            onClick={() => setActiveTab('pins')}
            className={`py-3 text-xs font-bold uppercase tracking-wider border-b-2 transition-all cursor-pointer flex items-center gap-2 ${
              activeTab === 'pins' 
                ? 'border-purple-500 text-white' 
                : 'border-transparent text-gray-400 hover:text-white'
            }`}
          >
            <Key className="w-4 h-4" /> Secure Game PINs ({pins.length})
          </button>
        </div>

        {/* Core Content */}
        <div className="flex-1 overflow-y-auto p-6 space-y-6">
          
          {/* TAB 1: GAMES MANAGEMENT */}
          {activeTab === 'games' && (
            <div className="space-y-6">
              {!isAddingGame ? (
                <>
                  {/* Action row */}
                  <div className="flex flex-col sm:flex-row gap-4 justify-between items-center bg-slate-950/40 p-4 border border-slate-850 rounded-2xl">
                    <div className="relative w-full sm:w-72">
                      <Search className="w-4 h-4 text-gray-500 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        placeholder="Search game titles..."
                        value={searchTerm}
                        onChange={e => setSearchTerm(e.target.value)}
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-10 pr-4 py-2 text-xs text-white placeholder:text-gray-600 focus:border-purple-500 focus:outline-none"
                      />
                    </div>
                    <button
                      onClick={() => setIsAddingGame(true)}
                      className="w-full sm:w-auto px-4 py-2 bg-purple-600 hover:bg-purple-500 text-white rounded-xl text-xs font-bold flex items-center justify-center gap-2 transition-all shadow-md active:translate-y-0.5 cursor-pointer"
                    >
                      <Plus className="w-4 h-4" /> Upload New Game
                    </button>
                  </div>

                  {/* Games table */}
                  <div className="border border-slate-800/80 rounded-2xl overflow-hidden bg-slate-950/20">
                    <table className="w-full text-left text-xs font-sans">
                      <thead className="bg-slate-950/85 border-b border-slate-800 text-gray-400 font-mono uppercase tracking-wider text-[10px]">
                        <tr>
                          <th className="p-4">Game</th>
                          <th className="p-4">Category</th>
                          <th className="p-4">Pricing Type</th>
                          <th className="p-4">Graphics</th>
                          <th className="p-4 text-right">Actions</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-850 text-gray-300">
                        {filteredGames.map(game => (
                          <tr key={game.id} className="hover:bg-slate-800/30 transition-all">
                            <td className="p-4 flex items-center gap-3">
                              <img 
                                src={game.image} 
                                alt="" 
                                className="w-10 h-10 rounded-lg object-cover border border-slate-800"
                                referrerPolicy="no-referrer"
                              />
                              <div>
                                <p className="font-bold text-white text-sm">{game.title}</p>
                                <p className="text-[10px] text-gray-500 font-mono">{game.size} • {game.id}</p>
                              </div>
                            </td>
                            <td className="p-4">
                              <span className="px-2 py-0.5 bg-slate-800 text-gray-300 rounded-md font-mono text-[10px]">
                                {game.category}
                              </span>
                            </td>
                            <td className="p-4">
                              {game.isFree ? (
                                <span className="px-2 py-0.5 bg-emerald-500/15 text-emerald-400 border border-emerald-500/20 rounded-md font-mono text-[10px] font-bold">
                                  FREE
                                </span>
                              ) : (
                                <span className="px-2 py-0.5 bg-purple-500/15 text-purple-400 border border-purple-500/20 rounded-md font-mono text-[10px]">
                                  ₹{game.price} ({game.coinCost} RC)
                                </span>
                              )}
                            </td>
                            <td className="p-4">
                              <span className="text-[11px] text-gray-400">{game.graphicsLevel}</span>
                            </td>
                            <td className="p-4 text-right">
                              <button
                                onClick={() => onDeleteGame(game.id)}
                                className="p-2 bg-red-950/40 hover:bg-red-900/60 border border-red-500/20 hover:border-red-500 text-red-400 rounded-lg transition-all cursor-pointer"
                                title="Delete game from platform"
                              >
                                <Trash2 className="w-4 h-4" />
                              </button>
                            </td>
                          </tr>
                        ))}
                        {filteredGames.length === 0 && (
                          <tr>
                            <td colSpan={5} className="text-center py-10 text-gray-500 font-mono">
                              No games found matching search.
                            </td>
                          </tr>
                        )}
                      </tbody>
                    </table>
                  </div>
                </>
              ) : (
                /* GAME UPLOAD FORM */
                <form onSubmit={handleCreateGame} className="space-y-6 bg-slate-950/40 p-6 border border-slate-850 rounded-2xl max-w-2xl mx-auto">
                  <div className="flex justify-between items-center border-b border-slate-800 pb-3">
                    <h3 className="text-white font-bold text-base flex items-center gap-2">
                      <Upload className="w-5 h-5 text-purple-400" /> Upload Game Details
                    </h3>
                    <button
                      type="button"
                      onClick={() => setIsAddingGame(false)}
                      className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-white rounded-lg text-xs font-semibold cursor-pointer"
                    >
                      Cancel
                    </button>
                  </div>

                  <div className="grid grid-cols-2 gap-4 text-xs">
                    <div className="col-span-2">
                      <label className="block text-gray-400 font-mono mb-1">Game Title</label>
                      <input
                        required
                        type="text"
                        value={newGame.title}
                        onChange={e => setNewGame(prev => ({ ...prev, title: e.target.value }))}
                        placeholder="e.g. Tekken 8 Reborn"
                        className="w-full bg-slate-900 border border-slate-850 rounded-xl px-4 py-2.5 text-white focus:border-purple-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-400 font-mono mb-1">Category</label>
                      <select
                        value={newGame.category}
                        onChange={e => setNewGame(prev => ({ ...prev, category: e.target.value as any }))}
                        className="w-full bg-slate-900 border border-slate-850 rounded-xl px-4 py-2.5 text-white focus:border-purple-500 focus:outline-none"
                      >
                        {['Arcade', 'Puzzle', 'Action', 'RPG', 'Racing', 'Sports', 'Shooter', 'Simulation', 'Adventure', 'Strategy'].map(cat => (
                          <option key={cat} value={cat}>{cat}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-gray-400 font-mono mb-1">Graphics Level</label>
                      <select
                        value={newGame.graphicsLevel}
                        onChange={e => setNewGame(prev => ({ ...prev, graphicsLevel: e.target.value as any }))}
                        className="w-full bg-slate-900 border border-slate-850 rounded-xl px-4 py-2.5 text-white focus:border-purple-500 focus:outline-none"
                      >
                        {['Low', 'Medium', 'High', 'Ultra AAA'].map(g => (
                          <option key={g} value={g}>{g} Graphics</option>
                        ))}
                      </select>
                    </div>

                    <div className="col-span-2">
                      <label className="block text-gray-400 font-mono mb-1">Description / Storyline</label>
                      <textarea
                        required
                        rows={3}
                        value={newGame.description}
                        onChange={e => setNewGame(prev => ({ ...prev, description: e.target.value }))}
                        placeholder="Explain the gameplay, storyline and mission objectives..."
                        className="w-full bg-slate-900 border border-slate-850 rounded-xl px-4 py-2.5 text-white focus:border-purple-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-400 font-mono mb-1">Disk Size</label>
                      <input
                        required
                        type="text"
                        value={newGame.size}
                        onChange={e => setNewGame(prev => ({ ...prev, size: e.target.value }))}
                        placeholder="e.g. 85 GB"
                        className="w-full bg-slate-900 border border-slate-850 rounded-xl px-4 py-2.5 text-white focus:border-purple-500 focus:outline-none"
                      />
                    </div>

                    <div>
                      <label className="block text-gray-400 font-mono mb-1">Mock Downloads</label>
                      <input
                        required
                        type="text"
                        value={newGame.downloads}
                        onChange={e => setNewGame(prev => ({ ...prev, downloads: e.target.value }))}
                        placeholder="e.g. 500K+"
                        className="w-full bg-slate-900 border border-slate-850 rounded-xl px-4 py-2.5 text-white focus:border-purple-500 focus:outline-none"
                      />
                    </div>

                    <div className="col-span-2 border-t border-slate-800 pt-4 mt-2">
                      <label className="flex items-center gap-2 text-white font-bold cursor-pointer select-none">
                        <input
                          type="checkbox"
                          checked={newGame.isFree}
                          onChange={e => setNewGame(prev => ({ ...prev, isFree: e.target.checked }))}
                          className="w-4 h-4 rounded text-purple-600 focus:ring-purple-500 focus:ring-offset-slate-950 bg-slate-900 border-slate-850"
                        />
                        This is a Free-to-Play Arcade Game
                      </label>
                    </div>

                    {!newGame.isFree && (
                      <>
                        <div>
                          <label className="block text-gray-400 font-mono mb-1">Direct Cost (₹)</label>
                          <input
                            type="number"
                            value={newGame.price}
                            onChange={e => setNewGame(prev => ({ ...prev, price: parseInt(e.target.value) || 0 }))}
                            className="w-full bg-slate-900 border border-slate-850 rounded-xl px-4 py-2.5 text-white focus:border-purple-500 focus:outline-none"
                          />
                        </div>

                        <div>
                          <label className="block text-gray-400 font-mono mb-1">Rehan Coins Cost (RC)</label>
                          <input
                            type="number"
                            value={newGame.coinCost}
                            onChange={e => setNewGame(prev => ({ ...prev, coinCost: parseInt(e.target.value) || 0 }))}
                            className="w-full bg-slate-900 border border-slate-850 rounded-xl px-4 py-2.5 text-white focus:border-purple-500 focus:outline-none"
                          />
                        </div>
                      </>
                    )}

                    <div className="col-span-2">
                      <label className="block text-gray-400 font-mono mb-1">Poster Image URL</label>
                      <input
                        type="text"
                        value={newGame.image}
                        onChange={e => setNewGame(prev => ({ ...prev, image: e.target.value }))}
                        className="w-full bg-slate-900 border border-slate-850 rounded-xl px-4 py-2.5 text-white focus:border-purple-500 focus:outline-none"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white font-bold rounded-xl shadow-md transition-all cursor-pointer"
                  >
                    Confirm Upload & Deploy
                  </button>
                </form>
              )}
            </div>
          )}

          {/* TAB 2: SECURE PIN GENERATION */}
          {activeTab === 'pins' && (
            <div className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                
                {/* Generator Column */}
                <div className="md:col-span-1 bg-slate-950/40 border border-slate-850 p-5 rounded-2xl flex flex-col justify-between h-[360px] text-xs">
                  <form onSubmit={handleGeneratePinSubmit} className="space-y-4">
                    <h3 className="text-white font-extrabold text-sm uppercase tracking-wide flex items-center gap-1.5 border-b border-slate-800 pb-2">
                      <Sparkles className="text-purple-400 w-4 h-4" /> Pin Generator
                    </h3>

                    <div>
                      <label className="block text-gray-400 font-mono mb-1">Select Target Game</label>
                      <select
                        required
                        value={selectedGameId}
                        onChange={e => setSelectedGameId(e.target.value)}
                        className="w-full bg-slate-900 border border-slate-850 rounded-xl px-3 py-2 text-white focus:outline-none"
                      >
                        <option value="">-- Choose Premium Game --</option>
                        {paidGames.map(g => (
                          <option key={g.id} value={g.id}>{g.title}</option>
                        ))}
                      </select>
                    </div>

                    <div>
                      <label className="block text-gray-400 font-mono mb-1">Select Active Duration</label>
                      <select
                        value={pinDuration}
                        onChange={e => setPinDuration(parseInt(e.target.value))}
                        className="w-full bg-slate-900 border border-slate-850 rounded-xl px-3 py-2 text-white focus:outline-none"
                      >
                        <option value={1}>1 Day (Trial Lock)</option>
                        <option value={3}>3 Days (Weekend Pass)</option>
                        <option value={7}>7 Days (Weekly License)</option>
                        <option value={30}>30 Days (Monthly Access)</option>
                        <option value={365}>365 Days (Full Yearly License)</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      disabled={!selectedGameId}
                      className={`w-full py-2.5 rounded-xl font-bold uppercase text-[10px] tracking-wider transition-all cursor-pointer ${
                        selectedGameId 
                          ? 'bg-gradient-to-r from-purple-600 to-pink-600 text-white hover:opacity-90 shadow-md active:translate-y-0.5'
                          : 'bg-slate-800 text-gray-500 cursor-not-allowed border border-slate-850'
                      }`}
                    >
                      Generate Weird PIN
                    </button>
                  </form>

                  <div className="bg-slate-950 p-3 rounded-xl border border-slate-850 flex items-center justify-between text-[11px]">
                    <span className="font-mono text-gray-400">Share PIN with user on purchase.</span>
                  </div>
                </div>

                {/* PIN list column */}
                <div className="md:col-span-2 border border-slate-800/80 rounded-2xl overflow-hidden bg-slate-950/20 max-h-[360px] overflow-y-auto text-xs">
                  <table className="w-full text-left">
                    <thead className="bg-slate-950/80 sticky top-0 border-b border-slate-800 text-gray-400 font-mono uppercase tracking-wider text-[9px]">
                      <tr>
                        <th className="p-3">Weird PIN Code</th>
                        <th className="p-3">Target Game</th>
                        <th className="p-3">Duration</th>
                        <th className="p-3">Status</th>
                        <th className="p-3 text-right">Action</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-slate-850 text-gray-300 font-mono text-[11px]">
                      {pins.map(pin => (
                        <tr key={pin.pin} className="hover:bg-slate-800/30 transition-all">
                          <td className="p-3 font-bold text-purple-400 flex items-center gap-1.5">
                            <span>{pin.pin}</span>
                            <button 
                              onClick={() => copyToClipboard(pin.pin)}
                              className="text-gray-500 hover:text-white"
                              title="Copy PIN"
                            >
                              {copiedPin === pin.pin ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
                            </button>
                          </td>
                          <td className="p-3 max-w-[150px] truncate" title={pin.gameTitle}>
                            {pin.gameTitle}
                          </td>
                          <td className="p-3 text-cyan-400">{pin.durationDays} Days</td>
                          <td className="p-3">
                            {pin.isUsed ? (
                              <span className="px-1.5 py-0.5 bg-red-950/40 text-red-400 border border-red-500/10 rounded text-[9px]">
                                USED ({pin.usedBy})
                              </span>
                            ) : (
                              <span className="px-1.5 py-0.5 bg-emerald-950/40 text-emerald-400 border border-emerald-500/10 rounded text-[9px] animate-pulse">
                                ACTIVE
                              </span>
                            )}
                          </td>
                          <td className="p-3 text-right">
                            <button
                              onClick={() => onDeletePin(pin.pin)}
                              className="text-gray-500 hover:text-red-400 p-1"
                              title="Revoke PIN"
                            >
                              <X className="w-4 h-4" />
                            </button>
                          </td>
                        </tr>
                      ))}
                      {pins.length === 0 && (
                        <tr>
                          <td colSpan={5} className="text-center py-12 text-gray-500 font-mono text-xs">
                            No active PINs generated. Select a game above to create a custom access key.
                          </td>
                        </tr>
                      )}
                    </tbody>
                  </table>
                </div>
              </div>

              {/* Security info disclaimer */}
              <div className="bg-purple-950/10 border border-purple-500/15 p-4 rounded-xl flex gap-3 text-xs text-gray-400 leading-relaxed font-sans">
                <ShieldAlert className="w-5 h-5 text-purple-400 mt-0.5 flex-shrink-0" />
                <div>
                  <span className="text-white font-bold">Secure Access System Guidelines:</span>
                  <p className="mt-0.5">
                    Game PINs are extremely random security keys. When a user buys a license of a paid high-graphics game for a specific number of days, generate a PIN here and give it to them. The moment they activate it in their profile or launcher, the game timer starts ticking. When it finishes, the game automatically locks and reverts themes.
                  </p>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
