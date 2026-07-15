import React, { useState, useEffect, useRef } from 'react';
import { 
  Trophy, Play, RotateCcw, ArrowUp, ArrowDown, ArrowLeft, ArrowRight, 
  Coins, HelpCircle, AlertCircle, ArrowRightLeft, Smile, Check, Zap, Cpu,
  Gamepad2, RefreshCw
} from 'lucide-react';

interface PlayableGameProps {
  playableId: string;
  gameTitle: string;
  onAddCoins: (amount: number) => void;
  onSaveScore: (gameId: string, score: number) => void;
  currentHighScore: number;
}

export default function PlayableGame({ 
  playableId, 
  gameTitle, 
  onAddCoins, 
  onSaveScore, 
  currentHighScore 
}: PlayableGameProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [score, setScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [earnedCoins, setEarnedCoins] = useState(0);

  // Web Audio synthesizer for gaming sound effects
  const playSound = (type: 'beep' | 'success' | 'fail' | 'hit' | 'score') => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const osc = audioCtx.createOscillator();
      const gain = audioCtx.createGain();
      
      osc.connect(gain);
      gain.connect(audioCtx.destination);
      
      if (type === 'beep') {
        osc.frequency.setValueAtTime(440, audioCtx.currentTime); // A4
        gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.1);
      } else if (type === 'score') {
        osc.frequency.setValueAtTime(587.33, audioCtx.currentTime); // D5
        osc.frequency.setValueAtTime(880, audioCtx.currentTime + 0.08); // A5
        gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.2);
      } else if (type === 'hit') {
        osc.type = 'triangle';
        osc.frequency.setValueAtTime(220, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.1);
        gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.12);
      } else if (type === 'success') {
        osc.frequency.setValueAtTime(523.25, audioCtx.currentTime); // C5
        osc.frequency.setValueAtTime(659.25, audioCtx.currentTime + 0.1); // E5
        osc.frequency.setValueAtTime(783.99, audioCtx.currentTime + 0.2); // G5
        osc.frequency.setValueAtTime(1046.50, audioCtx.currentTime + 0.3); // C6
        gain.gain.setValueAtTime(0.05, audioCtx.currentTime);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.45);
      } else if (type === 'fail') {
        osc.type = 'sawtooth';
        osc.frequency.setValueAtTime(180, audioCtx.currentTime);
        osc.frequency.exponentialRampToValueAtTime(80, audioCtx.currentTime + 0.3);
        gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
        osc.start();
        osc.stop(audioCtx.currentTime + 0.35);
      }
    } catch (e) {
      // Audio context block/unsupported
    }
  };

  const handleGameOver = (finalScore: number, coinReward: number) => {
    setGameOver(true);
    setIsPlaying(false);
    setEarnedCoins(coinReward);
    if (coinReward > 0) {
      onAddCoins(coinReward);
    }
    if (finalScore > currentHighScore) {
      onSaveScore(playableId, finalScore);
    }
  };

  const startNewGame = () => {
    setScore(0);
    setGameOver(false);
    setEarnedCoins(0);
    setIsPlaying(true);
    playSound('success');
  };

  return (
    <div className="bg-slate-900 border border-purple-500/30 rounded-2xl p-6 shadow-[0_0_20px_rgba(147,51,234,0.1)] relative overflow-hidden flex flex-col md:flex-row gap-6 max-w-4xl mx-auto">
      {/* Background ambient light */}
      <div className="absolute -top-16 -right-16 w-36 h-36 bg-purple-600/10 blur-3xl rounded-full pointer-events-none"></div>
      <div className="absolute -bottom-16 -left-16 w-36 h-36 bg-blue-600/10 blur-3xl rounded-full pointer-events-none"></div>

      {/* Game Screen and Panel */}
      <div className="flex-1 flex flex-col items-center">
        <div className="w-full flex justify-between items-center mb-4">
          <div className="flex items-center gap-2">
            <span className="p-1.5 bg-purple-500/15 rounded-lg border border-purple-500/20 text-purple-400">
              <Gamepad2 className="w-5 h-5 animate-pulse" />
            </span>
            <div>
              <h2 className="text-xl font-bold text-white tracking-wide font-sans">{gameTitle}</h2>
              <p className="text-xs text-purple-400/80 font-mono">Playable Retro Engine</p>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="flex flex-col items-end">
              <span className="text-[10px] text-gray-400 uppercase tracking-widest font-mono">Score</span>
              <span className="text-lg font-bold font-mono text-purple-400">{score}</span>
            </div>
            <div className="flex flex-col items-end border-l border-slate-800 pl-4">
              <span className="text-[10px] text-gray-400 uppercase tracking-widest font-mono">High Score</span>
              <span className="text-lg font-bold font-mono text-cyan-400 flex items-center gap-1">
                <Trophy className="w-4 h-4 text-amber-400" />
                {currentHighScore}
              </span>
            </div>
          </div>
        </div>

        {/* Dynamic game component viewport */}
        <div className="relative w-full aspect-[4/3] bg-slate-950 rounded-xl border border-slate-800 shadow-inner flex flex-col items-center justify-center overflow-hidden">
          {!isPlaying && !gameOver && (
            <div className="text-center p-6 flex flex-col items-center max-w-sm">
              <div className="w-16 h-16 rounded-full bg-purple-500/10 border border-purple-500/30 flex items-center justify-center mb-4 animate-bounce">
                <Play className="w-8 h-8 text-purple-400 fill-purple-400 ml-1" />
              </div>
              <h3 className="text-lg font-bold text-white mb-2">Ready to Play?</h3>
              <p className="text-xs text-gray-400 mb-6">
                Play this casual game to earn Rehan Coins! Collect high scores to unlock real premium games.
              </p>
              <button
                onClick={startNewGame}
                className="px-6 py-2.5 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white text-sm font-semibold rounded-xl shadow-[0_0_15px_rgba(147,51,234,0.4)] hover:shadow-[0_0_20px_rgba(147,51,234,0.6)] transform hover:-translate-y-0.5 active:translate-y-0 transition-all font-sans"
              >
                Launch Game
              </button>
            </div>
          )}

          {gameOver && (
            <div className="text-center p-6 flex flex-col items-center max-w-sm">
              <div className="w-16 h-16 rounded-full bg-red-500/10 border border-red-500/30 flex items-center justify-center mb-4 text-red-400 font-bold text-xl">
                💀
              </div>
              <h3 className="text-lg font-bold text-red-400 mb-1">Game Over!</h3>
              <p className="text-xs text-gray-400 mb-4">You scored {score} points</p>
              
              {earnedCoins > 0 ? (
                <div className="bg-amber-500/10 border border-amber-500/30 rounded-xl px-4 py-2.5 flex items-center gap-2 mb-6 animate-pulse">
                  <Coins className="w-5 h-5 text-amber-400 fill-amber-400" />
                  <span className="text-sm text-amber-300 font-bold font-mono">+{earnedCoins} Rehan Coins added!</span>
                </div>
              ) : (
                <p className="text-xs text-gray-500 mb-6">Score higher to earn Rehan Coins next time!</p>
              )}

              <button
                onClick={startNewGame}
                className="px-6 py-2.5 bg-slate-800 hover:bg-slate-700 text-white text-sm font-semibold border border-slate-700 hover:border-slate-600 rounded-xl flex items-center gap-2 transform hover:-translate-y-0.5 transition-all font-sans"
              >
                <RotateCcw className="w-4 h-4" /> Try Again
              </button>
            </div>
          )}

          {isPlaying && playableId === 'snake' && (
            <SnakeGameEngine onGameOver={handleGameOver} setGlobalScore={setScore} playSound={playSound} />
          )}
          {isPlaying && playableId === 'memory' && (
            <MemoryGameEngine onGameOver={handleGameOver} setGlobalScore={setScore} playSound={playSound} />
          )}
          {isPlaying && playableId === 'tictactoe' && (
            <TicTacToeGameEngine onGameOver={handleGameOver} setGlobalScore={setScore} playSound={playSound} />
          )}
          {isPlaying && playableId === 'clicker' && (
            <SpeedClickerGameEngine onGameOver={handleGameOver} setGlobalScore={setScore} playSound={playSound} />
          )}
          {isPlaying && playableId === 'breaker' && (
            <BrickBreakerGameEngine onGameOver={handleGameOver} setGlobalScore={setScore} playSound={playSound} />
          )}
          {isPlaying && playableId === 'mathrush' && (
            <MathRushGameEngine onGameOver={handleGameOver} setGlobalScore={setScore} playSound={playSound} />
          )}
        </div>
      </div>

      {/* Rules and Guide Column */}
      <div className="w-full md:w-60 border-t md:border-t-0 md:border-l border-slate-800 pt-6 md:pt-0 md:pl-6 flex flex-col justify-between font-sans">
        <div>
          <h4 className="text-xs text-purple-400 font-bold tracking-widest uppercase mb-3 flex items-center gap-1 font-mono">
            <HelpCircle className="w-3.5 h-3.5" /> Game Guide
          </h4>
          <GameInstructions id={playableId} />
        </div>

        <div className="mt-6 pt-4 border-t border-slate-800">
          <h4 className="text-xs text-cyan-400 font-bold tracking-widest uppercase mb-2 font-mono">
            💰 Rewards Matrix
          </h4>
          <div className="space-y-1.5 text-[11px] text-gray-400 font-mono">
            <div className="flex justify-between">
              <span>Snake Apple:</span>
              <span className="text-amber-400">+10 Coins</span>
            </div>
            <div className="flex justify-between">
              <span>Card Match:</span>
              <span className="text-amber-400">+15 Coins</span>
            </div>
            <div className="flex justify-between">
              <span>Tic-Tac-Toe Win:</span>
              <span className="text-amber-400">+150 Coins</span>
            </div>
            <div className="flex justify-between">
              <span>Click Targets:</span>
              <span className="text-amber-400">+5 Coins</span>
            </div>
            <div className="flex justify-between">
              <span>Math Answer:</span>
              <span className="text-amber-400">+10 Coins</span>
            </div>
            <div className="flex justify-between">
              <span>Brick Smash:</span>
              <span className="text-amber-400">+5 Coins</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

// --------------------------------------------------------
// INSTRUCTIONS COMPONENT
// --------------------------------------------------------
function GameInstructions({ id }: { id: string }) {
  switch (id) {
    case 'snake':
      return (
        <div className="space-y-2 text-xs text-gray-300">
          <p>🎮 Use <span className="font-bold text-purple-400">Arrow keys</span> or the <span className="font-bold text-purple-400">On-Screen buttons</span> to slide the snake.</p>
          <p>🍎 Each red apple gives you <span className="text-amber-400">10 Coins</span> and grows your snake.</p>
          <p className="text-red-400/80">⚠️ Avoid the boundary walls and eating your own tail!</p>
        </div>
      );
    case 'memory':
      return (
        <div className="space-y-2 text-xs text-gray-300">
          <p>🃏 Click cards to flip them. Match cards with identical gaming icons.</p>
          <p>⏱️ Completing the matrix under 25 flips awards a high score!</p>
          <p>💎 Each matching pair instantly adds <span className="text-amber-400">15 Coins</span> to your wallet.</p>
        </div>
      );
    case 'tictactoe':
      return (
        <div className="space-y-2 text-xs text-gray-300">
          <p>❌ You are <span className="text-cyan-400 font-bold">X</span> (Blue). Tap any empty square on the 3x3 board to claim it.</p>
          <p>🤖 Defeat the automated core bot by scoring 3 marks in a row (vertical, horizontal, diagonal).</p>
          <p>🏆 Win = <span className="text-amber-400 font-bold">150 Coins</span>. Draw = <span className="text-amber-300">50 Coins</span>!</p>
        </div>
      );
    case 'clicker':
      return (
        <div className="space-y-2 text-xs text-gray-300">
          <p>🎯 Glowing pink circles will pop up in random cells.</p>
          <p>⚡ Tap them as quickly as you can before they disappear.</p>
          <p>⏱️ You have exactly 20 seconds. Earn <span className="text-amber-400">+5 Coins</span> for each target hit!</p>
        </div>
      );
    case 'breaker':
      return (
        <div className="space-y-2 text-xs text-gray-300">
          <p>🏓 Slide the paddle left and right using your <span className="font-bold text-purple-400">Mouse pointer</span>, <span className="font-bold text-purple-400">Touch slide</span>, or <span className="font-bold text-purple-400">Arrow Keys</span>.</p>
          <p>🧱 Smash the balls into neon blocks. Do not let the ball drop below the paddle!</p>
          <p>✨ Earn <span className="text-amber-400">+5 Coins</span> for every brick smashed.</p>
        </div>
      );
    case 'mathrush':
      return (
        <div className="space-y-2 text-xs text-gray-300">
          <p>🔢 Random math equations will flash on the display panel.</p>
          <p>⚡ Choose the correct answer from the three alternatives shown.</p>
          <p>⏱️ Each sum has a tight 4-second ticking slider. Every win gives you <span className="text-amber-400">+10 Coins</span>!</p>
        </div>
      );
    default:
      return <p className="text-xs text-gray-400">Launch game to see detailed guidelines.</p>;
  }
}

// --------------------------------------------------------
// 1. RETRO SNAKE GAME ENGINE
// --------------------------------------------------------
interface GameEngineProps {
  onGameOver: (score: number, coins: number) => void;
  setGlobalScore: React.Dispatch<React.SetStateAction<number>>;
  playSound: (type: 'beep' | 'success' | 'fail' | 'hit' | 'score') => void;
}

function SnakeGameEngine({ onGameOver, setGlobalScore, playSound }: GameEngineProps) {
  const [snake, setSnake] = useState<[number, number][]>([[10, 10], [10, 11], [10, 12]]);
  const [food, setFood] = useState<[number, number]>([5, 5]);
  const [dir, setDir] = useState<[number, number]>([0, -1]); // moving UP initially
  const [coinsEarned, setCoinsEarned] = useState(0);
  const snakeRef = useRef(snake);
  const dirRef = useRef(dir);
  
  const GRID_SIZE = 20;

  useEffect(() => {
    snakeRef.current = snake;
  }, [snake]);

  useEffect(() => {
    dirRef.current = dir;
  }, [dir]);

  // Handle keyboard inputs
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      const currentDir = dirRef.current;
      if (e.key === 'ArrowUp' && currentDir[1] !== 1) {
        setDir([0, -1]);
        playSound('beep');
      } else if (e.key === 'ArrowDown' && currentDir[1] !== -1) {
        setDir([0, 1]);
        playSound('beep');
      } else if (e.key === 'ArrowLeft' && currentDir[0] !== 1) {
        setDir([-1, 0]);
        playSound('beep');
      } else if (e.key === 'ArrowRight' && currentDir[0] !== -1) {
        setDir([1, 0]);
        playSound('beep');
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  // Tick interval for snake movement
  useEffect(() => {
    const interval = setInterval(() => {
      const currentSnake = [...snakeRef.current];
      const currentDir = dirRef.current;
      const head = currentSnake[0];
      const newHead: [number, number] = [head[0] + currentDir[0], head[1] + currentDir[1]];

      // Check boundary collisions
      if (
        newHead[0] < 0 || newHead[0] >= GRID_SIZE ||
        newHead[1] < 0 || newHead[1] >= GRID_SIZE
      ) {
        playSound('fail');
        clearInterval(interval);
        onGameOver(currentSnake.length - 3, (currentSnake.length - 3) * 10);
        return;
      }

      // Check self collision
      for (let segment of currentSnake) {
        if (segment[0] === newHead[0] && segment[1] === newHead[1]) {
          playSound('fail');
          clearInterval(interval);
          onGameOver(currentSnake.length - 3, (currentSnake.length - 3) * 10);
          return;
        }
      }

      const newSnake = [newHead, ...currentSnake];

      // Check food eating
      if (newHead[0] === food[0] && newHead[1] === food[1]) {
        playSound('score');
        setGlobalScore(prev => prev + 1);
        setCoinsEarned(prev => prev + 10);
        
        // Generate new food location
        let newFood: [number, number];
        while (true) {
          newFood = [
            Math.floor(Math.random() * GRID_SIZE),
            Math.floor(Math.random() * GRID_SIZE)
          ];
          const onSnake = newSnake.some(s => s[0] === newFood[0] && s[1] === newFood[1]);
          if (!onSnake) break;
        }
        setFood(newFood);
      } else {
        newSnake.pop();
      }

      setSnake(newSnake);
    }, 150);

    return () => clearInterval(interval);
  }, [food]);

  return (
    <div className="w-full h-full flex flex-col items-center justify-between p-4 bg-slate-950">
      {/* Snake grid canvas simulation */}
      <div className="relative w-72 h-72 border-2 border-purple-500/30 rounded-xl bg-slate-900 overflow-hidden grid grid-cols-20 grid-rows-20">
        {/* Render Food */}
        <div 
          className="absolute w-[5%] h-[5%] bg-red-500 rounded-full border border-red-300 shadow-[0_0_8px_rgba(239,68,68,0.8)] animate-pulse"
          style={{ left: `${food[0] * 5}%`, top: `${food[1] * 5}%` }}
        />

        {/* Render Snake */}
        {snake.map((segment, idx) => (
          <div
            key={idx}
            className={`absolute w-[5%] h-[5%] rounded-sm border-[1px] border-slate-950 ${
              idx === 0 
                ? 'bg-purple-400 shadow-[0_0_8px_rgba(168,85,247,1)]' 
                : 'bg-purple-600/80'
            }`}
            style={{ left: `${segment[0] * 5}%`, top: `${segment[1] * 5}%` }}
          />
        ))}
      </div>

      {/* On-screen controllers */}
      <div className="flex flex-col items-center mt-3 gap-1 scale-90">
        <button 
          onClick={() => { if (dirRef.current[1] !== 1) { setDir([0, -1]); playSound('beep'); } }}
          className="p-3 bg-slate-800 active:bg-purple-600 border border-slate-700 active:border-purple-500 text-white rounded-lg transition-all"
        >
          <ArrowUp className="w-5 h-5" />
        </button>
        <div className="flex gap-4">
          <button 
            onClick={() => { if (dirRef.current[0] !== 1) { setDir([-1, 0]); playSound('beep'); } }}
            className="p-3 bg-slate-800 active:bg-purple-600 border border-slate-700 active:border-purple-500 text-white rounded-lg transition-all"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div className="w-12"></div>
          <button 
            onClick={() => { if (dirRef.current[0] !== -1) { setDir([1, 0]); playSound('beep'); } }}
            className="p-3 bg-slate-800 active:bg-purple-600 border border-slate-700 active:border-purple-500 text-white rounded-lg transition-all"
          >
            <ArrowRight className="w-5 h-5" />
          </button>
        </div>
        <button 
          onClick={() => { if (dirRef.current[1] !== -1) { setDir([0, 1]); playSound('beep'); } }}
          className="p-3 bg-slate-800 active:bg-purple-600 border border-slate-700 active:border-purple-500 text-white rounded-lg transition-all"
        >
          <ArrowDown className="w-5 h-5" />
        </button>
      </div>
    </div>
  );
}

// --------------------------------------------------------
// 2. NEON MATCH UP (MEMORY GAME) ENGINE
// --------------------------------------------------------
const CARD_SYMBOLS = ['🎮', '⚡', '🏆', '💎', '👾', '🚀', '🔮', '🛡️'];

interface MemoryCard {
  id: number;
  symbol: string;
  isFlipped: boolean;
  isMatched: boolean;
}

function MemoryGameEngine({ onGameOver, setGlobalScore, playSound }: GameEngineProps) {
  const [cards, setCards] = useState<MemoryCard[]>([]);
  const [selected, setSelected] = useState<number[]>([]);
  const [flips, setFlips] = useState(0);
  const [matches, setMatches] = useState(0);

  // Initialize cards
  useEffect(() => {
    const symbolList = [...CARD_SYMBOLS, ...CARD_SYMBOLS];
    // Shuffle
    const shuffled = symbolList
      .map((symbol, idx) => ({ id: idx, symbol, isFlipped: false, isMatched: false }))
      .sort(() => Math.random() - 0.5);
    setCards(shuffled);
  }, []);

  const handleCardClick = (idx: number) => {
    if (cards[idx].isFlipped || cards[idx].isMatched || selected.length >= 2) return;
    playSound('beep');

    const newCards = [...cards];
    newCards[idx].isFlipped = true;
    setCards(newCards);

    const newSelected = [...selected, idx];
    setSelected(newSelected);

    if (newSelected.length === 2) {
      setFlips(prev => prev + 1);
      const [first, second] = newSelected;
      
      if (cards[first].symbol === cards[second].symbol) {
        // Matched!
        setTimeout(() => {
          playSound('score');
          newCards[first].isMatched = true;
          newCards[second].isMatched = true;
          setCards(newCards);
          setSelected([]);
          const newMatchCount = matches + 1;
          setMatches(newMatchCount);
          setGlobalScore(newMatchCount);

          if (newMatchCount === CARD_SYMBOLS.length) {
            // Victory! Calculate coin reward (e.g. 15 Coins per pair match + bonus for lower flips)
            const baseCoins = CARD_SYMBOLS.length * 15;
            const bonusCoins = Math.max(0, (25 - flips) * 10);
            playSound('success');
            onGameOver(newMatchCount, baseCoins + bonusCoins);
          }
        }, 500);
      } else {
        // Failed match, flip back over
        setTimeout(() => {
          playSound('hit');
          newCards[first].isFlipped = false;
          newCards[second].isFlipped = false;
          setCards(newCards);
          setSelected([]);
        }, 1000);
      }
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-between p-4 bg-slate-950">
      <div className="w-full text-center text-xs text-slate-400 font-mono mb-2">
        Flips: <span className="text-white font-bold">{flips}</span> / Matched Pairs: <span className="text-white font-bold">{matches}/8</span>
      </div>

      <div className="grid grid-cols-4 gap-3 w-72 h-72">
        {cards.map((card, idx) => (
          <button
            key={card.id}
            onClick={() => handleCardClick(idx)}
            className={`w-full aspect-square rounded-xl border flex items-center justify-center text-2xl transition-all duration-300 select-none ${
              card.isFlipped || card.isMatched
                ? 'bg-purple-900/40 border-purple-500 text-white shadow-[0_0_10px_rgba(147,51,234,0.3)] rotate-0'
                : 'bg-slate-800 hover:bg-slate-750 border-slate-700 text-purple-500/20 shadow-sm active:scale-95'
            }`}
          >
            {(card.isFlipped || card.isMatched) ? card.symbol : '❓'}
          </button>
        ))}
      </div>
      <div className="w-12 h-4"></div>
    </div>
  );
}

// --------------------------------------------------------
// 3. COSMIC TIC-TAC-TOE ENGINE
// --------------------------------------------------------
function TicTacToeGameEngine({ onGameOver, setGlobalScore, playSound }: GameEngineProps) {
  const [board, setBoard] = useState<(string | null)[]>(Array(9).fill(null));
  const [isUserTurn, setIsUserTurn] = useState(true);

  // Check board status
  const checkWinner = (grid: (string | null)[]) => {
    const lines = [
      [0, 1, 2], [3, 4, 5], [6, 7, 8], // rows
      [0, 3, 6], [1, 4, 7], [2, 5, 8], // columns
      [0, 4, 8], [2, 4, 6]             // diagonals
    ];
    for (let line of lines) {
      const [a, b, c] = line;
      if (grid[a] && grid[a] === grid[b] && grid[a] === grid[c]) {
        return grid[a];
      }
    }
    if (grid.every(cell => cell !== null)) return 'draw';
    return null;
  };

  const handleCellClick = (idx: number) => {
    if (board[idx] || !isUserTurn) return;
    playSound('beep');

    const newBoard = [...board];
    newBoard[idx] = 'X';
    setBoard(newBoard);

    const winner = checkWinner(newBoard);
    if (winner) {
      endGame(winner);
      return;
    }

    // AI's turn
    setIsUserTurn(false);
  };

  // Run AI Core moves
  useEffect(() => {
    if (isUserTurn) return;

    const timer = setTimeout(() => {
      const emptyCells = board.map((c, i) => c === null ? i : null).filter(c => c !== null) as number[];
      if (emptyCells.length === 0) return;

      // Simple AI logic: Try to win or block, else pick a smart spot
      let move = -1;

      // 1. Can AI win?
      for (let c of emptyCells) {
        const testBoard = [...board];
        testBoard[c] = 'O';
        if (checkWinner(testBoard) === 'O') { move = c; break; }
      }

      // 2. Can player win? Block!
      if (move === -1) {
        for (let c of emptyCells) {
          const testBoard = [...board];
          testBoard[c] = 'X';
          if (checkWinner(testBoard) === 'X') { move = c; break; }
        }
      }

      // 3. Take center if available
      if (move === -1 && board[4] === null) {
        move = 4;
      }

      // 4. Random selection
      if (move === -1) {
        const randomIdx = Math.floor(Math.random() * emptyCells.length);
        move = emptyCells[randomIdx];
      }

      const newBoard = [...board];
      newBoard[move] = 'O';
      setBoard(newBoard);
      playSound('hit');

      const winner = checkWinner(newBoard);
      if (winner) {
        endGame(winner);
      } else {
        setIsUserTurn(true);
      }
    }, 600);

    return () => clearTimeout(timer);
  }, [isUserTurn, board]);

  const endGame = (result: string) => {
    if (result === 'X') {
      playSound('success');
      setGlobalScore(1);
      onGameOver(1, 150); // Win adds 150 Rehan Coins
    } else if (result === 'O') {
      playSound('fail');
      setGlobalScore(0);
      onGameOver(0, 0); // Loss
    } else {
      playSound('score');
      setGlobalScore(0);
      onGameOver(0, 50); // Draw adds 50 Rehan Coins
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-between p-4 bg-slate-950">
      <div className="w-full text-center text-xs text-slate-400 font-mono mb-2">
        Status: {isUserTurn ? (
          <span className="text-cyan-400 font-bold animate-pulse">Your Turn (X)</span>
        ) : (
          <span className="text-pink-400 font-bold">AI Calibrating... (O)</span>
        )}
      </div>

      <div className="grid grid-cols-3 gap-3 w-64 h-64">
        {board.map((cell, idx) => (
          <button
            key={idx}
            onClick={() => handleCellClick(idx)}
            className={`w-full aspect-square rounded-2xl border flex items-center justify-center text-4xl font-bold select-none transition-all ${
              cell === 'X'
                ? 'bg-cyan-500/10 border-cyan-500 text-cyan-400 shadow-[0_0_12px_rgba(6,182,212,0.3)]'
                : cell === 'O'
                ? 'bg-pink-500/10 border-pink-500 text-pink-400 shadow-[0_0_12px_rgba(236,72,153,0.3)]'
                : 'bg-slate-900 hover:bg-slate-800 border-slate-800 active:scale-95'
            }`}
          >
            {cell}
          </button>
        ))}
      </div>
      <div className="h-4"></div>
    </div>
  );
}

// --------------------------------------------------------
// 4. SPEED CLICKER GAME ENGINE
// --------------------------------------------------------
function SpeedClickerGameEngine({ onGameOver, setGlobalScore, playSound }: GameEngineProps) {
  const [clicks, setClicks] = useState(0);
  const [activeCell, setActiveCell] = useState<number | null>(null);
  const [timeLeft, setTimeLeft] = useState(20); // 20 Seconds Game
  const activeCellRef = useRef(activeCell);

  useEffect(() => {
    activeCellRef.current = activeCell;
  }, [activeCell]);

  // Game timer loop
  useEffect(() => {
    // Generate first cell
    setActiveCell(Math.floor(Math.random() * 16));

    const countdown = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 1) {
          clearInterval(countdown);
          playSound('success');
          onGameOver(clicks, clicks * 5); // 5 Coins per click
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(countdown);
  }, [clicks]);

  // Periodic cell-shifter if clicked slowly
  useEffect(() => {
    const generator = setInterval(() => {
      setActiveCell(Math.floor(Math.random() * 16));
    }, 900); // changes cell every 900ms if not clicked

    return () => clearInterval(generator);
  }, []);

  const handleCellClick = (idx: number) => {
    if (idx === activeCell) {
      playSound('score');
      const newScore = clicks + 1;
      setClicks(newScore);
      setGlobalScore(newScore);
      // Immediately relocate
      let nextCell;
      do {
        nextCell = Math.floor(Math.random() * 16);
      } while (nextCell === activeCell);
      setActiveCell(nextCell);
    } else {
      playSound('hit');
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-between p-4 bg-slate-950">
      <div className="w-full text-center text-xs font-mono mb-2 flex justify-between px-4">
        <span className="text-pink-400">Time Left: <span className="font-bold text-white text-sm">{timeLeft}s</span></span>
        <span className="text-purple-400">Target Hits: <span className="font-bold text-white text-sm">{clicks}</span></span>
      </div>

      <div className="grid grid-cols-4 gap-2 w-64 h-64">
        {Array(16).fill(null).map((_, idx) => (
          <button
            key={idx}
            onClick={() => handleCellClick(idx)}
            className={`w-full aspect-square rounded-xl transition-all duration-150 ${
              idx === activeCell
                ? 'bg-gradient-to-tr from-pink-500 to-purple-500 border-2 border-pink-300 scale-105 shadow-[0_0_15px_rgba(236,72,153,0.8)]'
                : 'bg-slate-900 border border-slate-800 hover:bg-slate-850'
            }`}
          >
            {idx === activeCell && (
              <span className="relative flex h-4 w-4 mx-auto">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-white opacity-75"></span>
                <span className="relative inline-flex rounded-full h-4 w-4 bg-pink-100"></span>
              </span>
            )}
          </button>
        ))}
      </div>
      <div className="h-4"></div>
    </div>
  );
}

// --------------------------------------------------------
// 5. BRICK BREAKER NEON GAME ENGINE
// --------------------------------------------------------
function BrickBreakerGameEngine({ onGameOver, setGlobalScore, playSound }: GameEngineProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const animationRef = useRef<number | null>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let score = 0;
    let gameOverLocal = false;

    // Dimensions
    const width = canvas.width;
    const height = canvas.height;

    // Paddle
    const paddleHeight = 10;
    const paddleWidth = 65;
    let paddleX = (width - paddleWidth) / 2;
    let rightPressed = false;
    let leftPressed = false;

    // Ball
    let x = width / 2;
    let y = height - 30;
    let dx = 2.5 + Math.random() * 1.5;
    let dy = -3.5;
    const ballRadius = 6;

    // Bricks configuration
    const brickRowCount = 4;
    const brickColumnCount = 6;
    const brickWidth = 40;
    const brickHeight = 12;
    const brickPadding = 6;
    const brickOffsetTop = 25;
    const brickOffsetLeft = 14;

    const bricks: { x: number; y: number; status: number }[][] = [];
    for (let c = 0; c < brickColumnCount; c++) {
      bricks[c] = [];
      for (let r = 0; r < brickRowCount; r++) {
        bricks[c][r] = { x: 0, y: 0, status: 1 };
      }
    }

    // Handlers
    const keyDownHandler = (e: KeyboardEvent) => {
      if (e.key === 'Right' || e.key === 'ArrowRight') rightPressed = true;
      else if (e.key === 'Left' || e.key === 'ArrowLeft') leftPressed = true;
    };

    const keyUpHandler = (e: KeyboardEvent) => {
      if (e.key === 'Right' || e.key === 'ArrowRight') rightPressed = false;
      else if (e.key === 'Left' || e.key === 'ArrowLeft') leftPressed = false;
    };

    // Paddle slider with mouse pointer
    const mouseMoveHandler = (e: MouseEvent) => {
      const relativeX = e.clientX - canvas.getBoundingClientRect().left;
      if (relativeX > 0 && relativeX < width) {
        paddleX = relativeX - paddleWidth / 2;
      }
    };

    // Touch event supporting mobile screens
    const touchMoveHandler = (e: TouchEvent) => {
      if (e.touches.length === 0) return;
      const relativeX = e.touches[0].clientX - canvas.getBoundingClientRect().left;
      if (relativeX > 0 && relativeX < width) {
        paddleX = relativeX - paddleWidth / 2;
      }
    };

    window.addEventListener('keydown', keyDownHandler);
    window.addEventListener('keyup', keyUpHandler);
    canvas.addEventListener('mousemove', mouseMoveHandler);
    canvas.addEventListener('touchmove', touchMoveHandler);

    // Collision detection
    function collisionDetection() {
      for (let c = 0; c < brickColumnCount; c++) {
        for (let r = 0; r < brickRowCount; r++) {
          const b = bricks[c][r];
          if (b.status === 1) {
            if (x > b.x && x < b.x + brickWidth && y > b.y && y < b.y + brickHeight) {
              dy = -dy;
              b.status = 0;
              score += 1;
              setGlobalScore(score);
              playSound('hit');

              // Win checker
              if (score === brickRowCount * brickColumnCount) {
                gameOverLocal = true;
                playSound('success');
                onGameOver(score, score * 5 + 100); // 100 bonus for full completion!
              }
            }
          }
        }
      }
    }

    // Main Draw loop
    function draw() {
      if (gameOverLocal) return;

      ctx.clearRect(0, 0, width, height);

      // Draw Bricks
      for (let c = 0; c < brickColumnCount; c++) {
        for (let r = 0; r < brickRowCount; r++) {
          if (bricks[c][r].status === 1) {
            const brickX = c * (brickWidth + brickPadding) + brickOffsetLeft;
            const brickY = r * (brickHeight + brickPadding) + brickOffsetTop;
            bricks[c][r].x = brickX;
            bricks[c][r].y = brickY;
            
            // Neon gradient brick styles
            const grad = ctx.createLinearGradient(brickX, brickY, brickX + brickWidth, brickY + brickHeight);
            grad.addColorStop(0, r === 0 ? '#ec4899' : r === 1 ? '#a855f7' : r === 2 ? '#3b82f6' : '#10b981');
            grad.addColorStop(1, r === 0 ? '#db2777' : r === 1 ? '#9333ea' : r === 2 ? '#2563eb' : '#059669');
            
            ctx.fillStyle = grad;
            ctx.beginPath();
            ctx.roundRect(brickX, brickY, brickWidth, brickHeight, 3);
            ctx.fill();
            ctx.closePath();
          }
        }
      }

      // Draw Ball
      ctx.beginPath();
      ctx.arc(x, y, ballRadius, 0, Math.PI * 2);
      ctx.fillStyle = '#22d3ee'; // bright cyan
      ctx.shadowBlur = 10;
      ctx.shadowColor = '#22d3ee';
      ctx.fill();
      ctx.closePath();
      ctx.shadowBlur = 0; // reset shadow

      // Draw Paddle
      ctx.beginPath();
      ctx.roundRect(paddleX, height - paddleHeight - 5, paddleWidth, paddleHeight, 5);
      const paddleGrad = ctx.createLinearGradient(paddleX, height - paddleHeight, paddleX + paddleWidth, height);
      paddleGrad.addColorStop(0, '#a855f7');
      paddleGrad.addColorStop(1, '#6366f1');
      ctx.fillStyle = paddleGrad;
      ctx.fill();
      ctx.closePath();

      collisionDetection();

      // Side wall rebounds
      if (x + dx > width - ballRadius || x + dx < ballRadius) {
        dx = -dx;
        playSound('beep');
      }

      // Ceiling rebound
      if (y + dy < ballRadius) {
        dy = -dy;
        playSound('beep');
      } else if (y + dy > height - ballRadius - 10) {
        // Paddle hit check
        if (x > paddleX && x < paddleX + paddleWidth) {
          // Adjust rebound angle based on where it hit on the paddle
          const hitPos = (x - (paddleX + paddleWidth / 2)) / (paddleWidth / 2);
          dx = hitPos * 4.5;
          dy = -Math.abs(dy); // always up
          playSound('beep');
        } else if (y + dy > height - ballRadius) {
          // Drops out
          gameOverLocal = true;
          playSound('fail');
          onGameOver(score, score * 5); // 5 Coins per brick
          return;
        }
      }

      // Move paddle
      if (rightPressed && paddleX < width - paddleWidth) {
        paddleX += 5;
      } else if (leftPressed && paddleX > 0) {
        paddleX -= 5;
      }

      x += dx;
      y += dy;

      animationRef.current = requestAnimationFrame(draw);
    }

    draw();

    return () => {
      window.removeEventListener('keydown', keyDownHandler);
      window.removeEventListener('keyup', keyUpHandler);
      canvas.removeEventListener('mousemove', mouseMoveHandler);
      canvas.removeEventListener('touchmove', touchMoveHandler);
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, []);

  return (
    <div className="w-full h-full flex flex-col items-center justify-between p-4 bg-slate-950">
      <div className="w-full text-center text-xs text-slate-400 font-mono mb-1">
        💡 Move cursor or slide on canvas to steer paddle.
      </div>
      <canvas 
        ref={canvasRef} 
        width={300} 
        height={240} 
        className="border-2 border-cyan-500/30 rounded-xl bg-slate-900 shadow-md max-w-full cursor-none"
      />
      <div className="h-4"></div>
    </div>
  );
}

// --------------------------------------------------------
// 6. MATH RUSH CHALLENGER ENGINE
// --------------------------------------------------------
interface MathProblem {
  question: string;
  answer: number;
  options: number[];
}

function MathRushGameEngine({ onGameOver, setGlobalScore, playSound }: GameEngineProps) {
  const [problem, setProblem] = useState<MathProblem | null>(null);
  const [timeLeft, setTimeLeft] = useState(4); // 4 seconds per problem!
  const [score, setScore] = useState(0);

  const generateProblem = () => {
    const types = ['+', '-', '*'];
    const type = types[Math.floor(Math.random() * types.length)];
    let num1 = 0, num2 = 0, ans = 0;

    if (type === '+') {
      num1 = Math.floor(Math.random() * 49) + 2; // 2 to 50
      num2 = Math.floor(Math.random() * 49) + 2;
      ans = num1 + num2;
    } else if (type === '-') {
      num1 = Math.floor(Math.random() * 49) + 10; // 10 to 59
      num2 = Math.floor(Math.random() * num1); // ensures positive answers
      ans = num1 - num2;
    } else {
      num1 = Math.floor(Math.random() * 9) + 2; // 2 to 10
      num2 = Math.floor(Math.random() * 9) + 2;
      ans = num1 * num2;
    }

    // Generate incorrect answers
    const option1 = ans + (Math.random() > 0.5 ? 2 : -2);
    const option2 = ans + (Math.random() > 0.5 ? 10 : -10);
    const options = [ans, option1, option2]
      .filter((v, i, a) => a.indexOf(v) === i) // unique
      .sort(() => Math.random() - 0.5);

    // If options length < 3 due to filters, add random
    while (options.length < 3) {
      const offset = Math.floor(Math.random() * 6) + 1;
      const opt = ans + (Math.random() > 0.5 ? offset : -offset);
      if (!options.includes(opt)) options.push(opt);
    }

    setProblem({
      question: `${num1} ${type} ${num2}`,
      answer: ans,
      options: options.sort(() => Math.random() - 0.5),
    });
    setTimeLeft(4);
  };

  useEffect(() => {
    generateProblem();
  }, [score]);

  // Timer tick down
  useEffect(() => {
    const clock = setInterval(() => {
      setTimeLeft(prev => {
        if (prev <= 0.1) {
          clearInterval(clock);
          playSound('fail');
          onGameOver(score, score * 10); // 10 coins per right answer
          return 0;
        }
        return prev - 0.1;
      });
    }, 100);

    return () => clearInterval(clock);
  }, [problem]);

  const handleOptionClick = (val: number) => {
    if (!problem) return;

    if (val === problem.answer) {
      playSound('score');
      const newScore = score + 1;
      setScore(newScore);
      setGlobalScore(newScore);
    } else {
      playSound('fail');
      onGameOver(score, score * 10);
    }
  };

  return (
    <div className="w-full h-full flex flex-col items-center justify-between p-4 bg-slate-950 font-sans">
      <div className="w-full text-center text-xs text-slate-400 font-mono mb-2">
        Correct answers: <span className="text-emerald-400 font-bold">{score}</span>
      </div>

      <div className="w-full flex flex-col items-center gap-6 mt-2">
        {/* Progress Bar Timer */}
        <div className="w-60 h-2.5 bg-slate-850 rounded-full overflow-hidden border border-slate-800">
          <div 
            className="h-full bg-gradient-to-r from-cyan-400 to-purple-500 transition-all duration-100"
            style={{ width: `${(timeLeft / 4) * 100}%` }}
          />
        </div>

        {/* Big formula display */}
        <div className="bg-slate-900 border border-slate-800 py-6 px-10 rounded-2xl shadow-inner tracking-widest text-white text-3xl font-extrabold font-mono animate-pulse">
          {problem?.question} = ?
        </div>

        {/* Buttons */}
        <div className="flex flex-col gap-3 w-52">
          {problem?.options.map((opt, i) => (
            <button
              key={i}
              onClick={() => handleOptionClick(opt)}
              className="py-3 px-6 bg-slate-850 hover:bg-purple-900/40 hover:border-purple-500 border border-slate-700 text-white font-bold rounded-xl text-lg transition-all active:scale-95"
            >
              {opt}
            </button>
          ))}
        </div>
      </div>
      <div className="h-4"></div>
    </div>
  );
}
