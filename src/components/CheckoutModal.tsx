import React, { useState } from 'react';
import { 
  X, CreditCard, Shield, Sparkles, CheckCircle, 
  Loader2, QrCode, Smartphone, Wallet, RefreshCw 
} from 'lucide-react';

interface CheckoutModalProps {
  isOpen: boolean;
  onClose: () => void;
  gameTitle?: string;
  price?: number;
  onPaymentSuccess: () => void;
}

export default function CheckoutModal({ 
  isOpen, 
  onClose, 
  gameTitle, 
  price = 0, 
  onPaymentSuccess 
}: CheckoutModalProps) {
  const [paymentMethod, setPaymentMethod] = useState<'card' | 'upi'>('card');
  const [isProcessing, setIsProcessing] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  
  // Card form states
  const [cardNumber, setCardNumber] = useState('');
  const [cardName, setCardName] = useState('');
  const [expiry, setExpiry] = useState('');
  const [cvv, setCvv] = useState('');

  if (!isOpen) return null;

  const handlePay = (e: React.FormEvent) => {
    e.preventDefault();
    setIsProcessing(true);

    // Simulate bank loading gateway
    setTimeout(() => {
      setIsProcessing(false);
      setIsSuccess(true);
      
      // Simulate success sound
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
      } catch (err) {}

      // Delayed unlock triggering
      setTimeout(() => {
        onPaymentSuccess();
        onClose();
        setIsSuccess(false);
        setCardNumber('');
        setCardName('');
        setExpiry('');
        setCvv('');
      }, 1500);

    }, 2000);
  };

  return (
    <div className="fixed inset-0 z-50 bg-slate-950/85 backdrop-blur-md flex items-center justify-center p-4">
      {/* Container */}
      <div className="bg-slate-900 border border-purple-500/30 rounded-2xl w-full max-w-lg overflow-hidden shadow-[0_0_30px_rgba(147,51,234,0.15)] relative font-sans">
        
        {/* Header */}
        <div className="bg-slate-950/60 border-b border-slate-800 px-6 py-4 flex justify-between items-center">
          <div className="flex items-center gap-2">
            <Shield className="w-5 h-5 text-purple-400 animate-pulse" />
            <span className="text-sm font-semibold tracking-wide text-white">Rehan Secure Gateway</span>
          </div>
          <button 
            disabled={isProcessing}
            onClick={onClose} 
            className="p-1 text-gray-400 hover:text-white hover:bg-slate-800 rounded-lg transition-colors cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content body */}
        <div className="p-6">
          {isSuccess ? (
            <div className="text-center py-10 flex flex-col items-center">
              <div className="w-20 h-20 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center text-emerald-400 mb-6 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
                <CheckCircle className="w-12 h-12" />
              </div>
              <h3 className="text-2xl font-extrabold text-white mb-2">Payment Completed!</h3>
              <p className="text-gray-400 text-sm max-w-xs">
                Your transaction of <span className="text-emerald-400 font-bold">₹{price}</span> was processed securely. Unlocking your premium gaming license...
              </p>
            </div>
          ) : isProcessing ? (
            <div className="text-center py-14 flex flex-col items-center">
              <Loader2 className="w-16 h-16 text-purple-500 animate-spin mb-6" />
              <h3 className="text-lg font-bold text-white mb-1">Verifying Credentials...</h3>
              <p className="text-xs text-gray-400 font-mono">Securing channel & initiating mock transaction</p>
            </div>
          ) : (
            <div>
              {/* Product summary card */}
              <div className="bg-slate-950 border border-slate-800 rounded-xl p-4 mb-6 flex justify-between items-center">
                <div>
                  <span className="text-[10px] text-gray-400 font-mono uppercase tracking-widest">PRODUCT</span>
                  <h4 className="text-white font-bold leading-tight">{gameTitle || 'Wallet Coins Recharge'}</h4>
                  <p className="text-xs text-purple-400/80 font-mono mt-0.5">High Graphics Premium License</p>
                </div>
                <div className="text-right">
                  <span className="text-[10px] text-gray-400 font-mono uppercase tracking-widest">TOTAL</span>
                  <p className="text-xl font-extrabold text-emerald-400">₹{price}</p>
                </div>
              </div>

              {/* Selector tabs */}
              <div className="grid grid-cols-2 gap-2 mb-6">
                <button
                  type="button"
                  onClick={() => setPaymentMethod('card')}
                  className={`py-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-semibold cursor-pointer transition-all ${
                    paymentMethod === 'card'
                      ? 'bg-purple-600/15 border-purple-500 text-white shadow-[0_0_10px_rgba(147,51,234,0.1)]'
                      : 'bg-slate-950 border-slate-800 text-gray-400 hover:border-slate-700'
                  }`}
                >
                  <CreditCard className="w-4 h-4" /> Credit/Debit Card
                </button>
                <button
                  type="button"
                  onClick={() => setPaymentMethod('upi')}
                  className={`py-3 rounded-xl border flex items-center justify-center gap-2 text-xs font-semibold cursor-pointer transition-all ${
                    paymentMethod === 'upi'
                      ? 'bg-purple-600/15 border-purple-500 text-white shadow-[0_0_10px_rgba(147,51,234,0.1)]'
                      : 'bg-slate-950 border-slate-800 text-gray-400 hover:border-slate-700'
                  }`}
                >
                  <Smartphone className="w-4 h-4" /> UPI (QR Code)
                </button>
              </div>

              {/* Method layouts */}
              {paymentMethod === 'card' ? (
                <form onSubmit={handlePay} className="space-y-4">
                  {/* Neon Credit Card Mock */}
                  <div className="w-full h-40 rounded-2xl bg-gradient-to-br from-indigo-900/80 via-purple-900/60 to-slate-900 border border-purple-500/20 p-5 flex flex-col justify-between shadow-lg relative overflow-hidden mb-6">
                    <div className="absolute top-0 right-0 w-32 h-32 bg-purple-500/10 blur-2xl rounded-full"></div>
                    <div className="flex justify-between items-start">
                      <div className="w-10 h-7 rounded bg-amber-500/30 border border-amber-500/40 shadow-inner"></div>
                      <span className="text-xs font-bold italic text-white/80 font-mono tracking-widest">REHAN PAY</span>
                    </div>

                    <div className="font-mono text-lg font-bold text-white tracking-[0.2em] my-3">
                      {cardNumber ? cardNumber.replace(/(.{4})/g, '$1 ').trim() : '•••• •••• •••• ••••'}
                    </div>

                    <div className="flex justify-between items-end">
                      <div>
                        <span className="text-[8px] text-gray-400 uppercase tracking-widest font-mono">Card Holder</span>
                        <p className="text-xs font-bold text-white uppercase font-mono max-w-[180px] truncate">{cardName || 'YOUR FULL NAME'}</p>
                      </div>
                      <div className="text-right">
                        <span className="text-[8px] text-gray-400 uppercase tracking-widest font-mono">Expires</span>
                        <p className="text-xs font-bold text-white font-mono">{expiry || 'MM/YY'}</p>
                      </div>
                    </div>
                  </div>

                  {/* Fields */}
                  <div className="grid grid-cols-2 gap-4">
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5 font-mono">Cardholder Name</label>
                      <input 
                        required
                        type="text" 
                        value={cardName}
                        onChange={e => setCardName(e.target.value)}
                        placeholder="Rehan Qureshi"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-sm focus:border-purple-500 focus:outline-none transition-colors placeholder:text-gray-600 font-mono"
                      />
                    </div>
                    <div className="col-span-2">
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5 font-mono">Card Number</label>
                      <input 
                        required
                        type="text" 
                        maxLength={16}
                        value={cardNumber}
                        onChange={e => setCardNumber(e.target.value.replace(/\D/g, ''))}
                        placeholder="4532 7618 9021 5433"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-sm focus:border-purple-500 focus:outline-none transition-colors placeholder:text-gray-600 font-mono"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5 font-mono">Expiry Date</label>
                      <input 
                        required
                        type="text" 
                        maxLength={5}
                        value={expiry}
                        onChange={e => {
                          let val = e.target.value;
                          if (val.length === 2 && !val.includes('/')) {
                            val += '/';
                          }
                          setExpiry(val);
                        }}
                        placeholder="MM/YY"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-sm focus:border-purple-500 focus:outline-none transition-colors placeholder:text-gray-600 font-mono text-center"
                      />
                    </div>
                    <div>
                      <label className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-1.5 font-mono">CVV Code</label>
                      <input 
                        required
                        type="password" 
                        maxLength={3}
                        value={cvv}
                        onChange={e => setCvv(e.target.value.replace(/\D/g, ''))}
                        placeholder="•••"
                        className="w-full bg-slate-950 border border-slate-800 rounded-xl px-4 py-2.5 text-white text-sm focus:border-purple-500 focus:outline-none transition-colors placeholder:text-gray-600 font-mono text-center"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full py-3.5 mt-4 bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-500 hover:to-blue-500 text-white text-sm font-bold rounded-xl shadow-[0_0_20px_rgba(147,51,234,0.3)] hover:shadow-[0_0_25px_rgba(147,51,234,0.5)] transform hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 cursor-pointer font-sans"
                  >
                    Confirm Secure Payment (₹{price})
                  </button>
                </form>
              ) : (
                <div className="flex flex-col items-center text-center">
                  <div className="bg-white p-3 rounded-2xl shadow-inner mb-4 border-2 border-purple-500/20">
                    {/* Simulated elegant QR code */}
                    <div className="relative p-2 bg-slate-50 border border-slate-200 rounded-xl flex items-center justify-center">
                      <QrCode className="w-36 h-36 text-slate-900" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <div className="w-10 h-10 bg-slate-900 border-2 border-white rounded-xl flex items-center justify-center text-white font-extrabold text-sm tracking-tighter">
                          R
                        </div>
                      </div>
                    </div>
                  </div>

                  <p className="text-xs text-gray-400 max-w-xs mb-6 leading-relaxed">
                    Scan this QR with your BHIM UPI, GPay, PhonePe, Paytm or banking app to initiate mock verification.
                  </p>

                  <button
                    type="button"
                    onClick={handlePay}
                    className="w-full py-3.5 bg-gradient-to-r from-cyan-600 to-purple-600 hover:from-cyan-500 hover:to-purple-500 text-white text-sm font-bold rounded-xl shadow-[0_0_15px_rgba(6,182,212,0.3)] hover:shadow-[0_0_20px_rgba(6,182,212,0.5)] transform hover:-translate-y-0.5 active:translate-y-0 transition-all flex items-center justify-center gap-2 cursor-pointer font-sans"
                  >
                    <Smartphone className="w-4 h-4" /> Simulate Scan & Pay (₹{price})
                  </button>
                </div>
              )}

              {/* Secure terms */}
              <div className="mt-6 flex items-center justify-center gap-2 text-[10px] text-gray-500 font-mono">
                <Shield className="w-3.5 h-3.5 text-purple-500/60" />
                <span>Simulated Sandbox Environment • No Real Money Charged</span>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
