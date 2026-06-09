/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, Clock, Copy, QrCode, Shield, RefreshCw, X, HelpCircle, ArrowRight } from 'lucide-react';
import { FlightOption } from '../types';

interface PaymentModalProps {
  isOpen: boolean;
  onClose: () => void;
  flight: FlightOption | null;
  paymentMethod: 'BTC' | 'MILES';
  btcPrice: number;
  walletBalanceBtc: number;
  walletBalanceMiles: number;
  onPaymentSuccess: (amountUsed: number, updatedCurrency: 'BTC' | 'MILES') => void;
}

export default function PaymentModal({
  isOpen,
  onClose,
  flight,
  paymentMethod,
  btcPrice,
  walletBalanceBtc,
  walletBalanceMiles,
  onPaymentSuccess
}: PaymentModalProps) {
  const [copied, setCopied] = useState(false);
  const [timeLeft, setTimeLeft] = useState(120); // 2 minutes countdown
  const [paymentStatus, setPaymentStatus] = useState<'PENDING' | 'SIGNING' | 'CONFIRMING' | 'SUCCESS' | 'ERROR'>('PENDING');
  const [errorText, setErrorText] = useState('');

  // Invoice calculations
  if (!flight) return null;
  const btcAmount = flight.basePriceUsd / btcPrice;
  const milesAmount = flight.basePriceUsd * 75;

  const invoiceString = paymentMethod === 'BTC' 
    ? `lnbc${(btcAmount * 100000000).toFixed(0)}n1p3qd...`
    : `aa-contract-call-0x98b8df2...`;

  useEffect(() => {
    if (!isOpen) {
      setPaymentStatus('PENDING');
      setTimeLeft(120);
      return;
    }
    
    // Timer interval
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          setPaymentStatus('ERROR');
          setErrorText('Invoice expired. Please generate a new lightning route.');
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(timer);
  }, [isOpen]);

  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  const handleCopyText = () => {
    navigator.clipboard.writeText(invoiceString);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleConfirmMockPayment = () => {
    if (paymentMethod === 'BTC') {
      if (walletBalanceBtc < btcAmount) {
        setPaymentStatus('ERROR');
        setErrorText('Insufficient dry Bitcoin in connected wallet. Use Manage Wallet faucet first.');
        return;
      }
      setPaymentStatus('SIGNING');
      setTimeout(() => {
        setPaymentStatus('CONFIRMING');
        setTimeout(() => {
          setPaymentStatus('SUCCESS');
          setTimeout(() => {
            onPaymentSuccess(btcAmount, 'BTC');
          }, 1500);
        }, 1500);
      }, 1000);
    } else {
      // Miles mode
      if (walletBalanceMiles < milesAmount) {
        setPaymentStatus('ERROR');
        setErrorText('Insufficient mileage balance. Mint more miles or use the swap tool.');
        return;
      }
      setPaymentStatus('SIGNING');
      setTimeout(() => {
        setPaymentStatus('CONFIRMING');
        setTimeout(() => {
          setPaymentStatus('SUCCESS');
          setTimeout(() => {
            onPaymentSuccess(milesAmount, 'MILES');
          }, 1500);
        }, 1550);
      }, 1000);
    }
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          {/* Backdrop */}
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="absolute inset-0 bg-[#030611]/85 backdrop-blur-md"
          />

          {/* Modal Card */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            className="relative w-full max-w-lg bg-[#0b1228] border border-gray-800 rounded-2xl shadow-2xl p-6 md:p-8 overflow-hidden text-left"
          >
            {/* Upper Glow */}
            <div className={`absolute top-0 left-1/2 transform -translate-x-1/2 w-48 h-1.5 rounded-full ${
              paymentMethod === 'BTC' ? 'bg-[#f2a900]' : 'bg-blue-600'
            }`} />

            {/* Header */}
            <div className="flex items-center justify-between mb-6">
              <div>
                <span className="text-[10px] font-mono tracking-widest text-[#f2a900] uppercase font-bold">
                  {paymentMethod === 'BTC' ? 'LIGHTNING PAYMENT PORTAL' : 'AADVANTAGE® SMART CONTRACT'}
                </span>
                <h3 className="font-display font-medium text-lg text-white mt-1">
                  Confirm Ticket Reservation
                </h3>
              </div>
              <button 
                onClick={onClose}
                className="p-1.5 rounded-lg border border-gray-850 hover:bg-gray-800 text-gray-400 hover:text-white transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {paymentStatus === 'SUCCESS' ? (
              <div className="py-8 flex flex-col items-center justify-center text-center">
                <div className="w-16 h-16 rounded-full bg-emerald-500/10 border border-emerald-500/30 flex items-center justify-center mb-4">
                  <CheckCircle className="w-8 h-8 text-emerald-400 animate-bounce" />
                </div>
                <h4 className="text-lg font-bold text-white mb-2">Payment Settled Instantly!</h4>
                <p className="text-xs text-gray-400 max-w-sm font-mono leading-relaxed mb-6">
                  Ticket has been minted as an on-chain Boarding Pass NFT. Your Seat assignments are locked and confirmed.
                </p>
                <div className="bg-emerald-500/5 border border-emerald-500/20 px-4 py-2.5 rounded-lg font-mono text-[10px] text-emerald-300">
                  BLOCK RESOLVED: TXN SUCCESS
                </div>
              </div>
            ) : paymentStatus === 'SIGNING' || paymentStatus === 'CONFIRMING' ? (
              <div className="py-12 flex flex-col items-center justify-center text-center space-y-4">
                <div className="relative w-16 h-16 flex items-center justify-center">
                  <div className="absolute inset-0 rounded-full border-4 border-t-[#f2a900] border-gray-800 animate-spin" />
                  <div className="w-10 h-10 rounded-full bg-slate-900 border border-gray-800 flex items-center justify-center text-[#f2a900]" />
                </div>
                <div>
                  <h4 className="text-white text-sm font-mono font-bold tracking-widest uppercase">
                    {paymentStatus === 'SIGNING' ? 'SIGNING TRANSACTION' : 'RESOLVING INVOICE STATE'}
                  </h4>
                  <p className="text-xs text-gray-400 font-mono mt-1">
                    {paymentStatus === 'SIGNING' ? 'Decrypting ledger key signatures...' : 'Broadcasting nodes proof...'}
                  </p>
                </div>
              </div>
            ) : paymentStatus === 'ERROR' ? (
              <div className="py-8 flex flex-col items-center justify-center text-center">
                <div className="bg-red-500/10 border border-red-500/30 px-4 py-3 rounded-xl mb-6 max-w-sm">
                  <p className="text-red-400 text-xs font-mono">{errorText}</p>
                </div>
                <button
                  onClick={() => setPaymentStatus('PENDING')}
                  className="bg-neutral-800 hover:bg-neutral-700 text-white font-mono px-6 py-2.5 rounded-lg text-xs tracking-wider uppercase transition-all"
                >
                  Back to Checkout
                </button>
              </div>
            ) : (
              <div className="space-y-6">
                
                {/* Flight Breakdown Panel */}
                <div className="bg-[#050915] border border-gray-850 rounded-xl p-4 font-mono text-xs">
                  <div className="flex justify-between pb-2 border-b border-gray-805/40 text-gray-400">
                    <span>SECTOR ROUTE:</span>
                    <span className="text-white font-bold">{flight.from} → {flight.to}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-gray-805/40 text-gray-400">
                    <span>FLIGHT / CLASS:</span>
                    <span className="text-white">{flight.flightNo} • First Flagship</span>
                  </div>
                  <div className="flex justify-between pt-2 text-gray-300">
                    <span>RESOLVING VALUE:</span>
                    <span className="text-white font-black">
                      {paymentMethod === 'BTC' ? `${btcAmount.toFixed(6)} BTC` : `${milesAmount.toLocaleString()} MILES`}
                    </span>
                  </div>
                </div>

                {/* Specific Checkout Elements based on method selection */}
                {paymentMethod === 'BTC' ? (
                  <div className="space-y-4">
                    {/* Invoice QR Simulation Block */}
                    <div className="flex items-center space-x-5 bg-black/30 border border-gray-850 p-4 rounded-xl">
                      {/* Fake stylized QR code */}
                      <div className="w-24 h-24 bg-white p-2 rounded-lg flex-shrink-0 flex items-center justify-center border border-gray-700">
                        <svg viewBox="0 0 100 100" className="w-20 h-20">
                          {/* Inner grid patterns mock */}
                          <rect x="0" y="0" width="20" height="20" fill="#000" />
                          <rect x="0" y="80" width="20" height="20" fill="#000" />
                          <rect x="80" y="0" width="20" height="20" fill="#000" />
                          {/* Randomized micro segments */}
                          <rect x="30" y="30" width="10" height="15" fill="#000" />
                          <rect x="45" y="10" width="15" height="10" fill="#000" />
                          <rect x="70" y="45" width="10" height="30" fill="#000" />
                          <rect x="10" y="45" width="20" height="10" fill="#000" />
                          <rect x="50" y="70" width="15" height="15" fill="#000" />
                          <rect x="35" y="80" width="10" height="10" fill="#000" />
                        </svg>
                      </div>

                      <div className="flex-1 min-w-0">
                        {/* Countdown */}
                        <div className="flex items-center space-x-2 text-amber-400 mb-2">
                          <Clock className="w-3.5 h-3.5 animate-pulse" />
                          <span className="text-xs font-mono font-bold tracking-wider">
                            INVOICE EXPIRES IN {formatTime(timeLeft)}
                          </span>
                        </div>
                        <p className="text-[11px] font-mono text-gray-400 leading-normal mb-3">
                          Scan with your Phoenix, Wallet of Satoshi, or Leather Wallet.
                        </p>
                      </div>
                    </div>

                    {/* Copiable Invoice String */}
                    <div className="relative">
                      <input 
                        type="text"
                        readOnly
                        value={invoiceString}
                        className="w-full bg-[#050915] border border-gray-850 text-gray-400 rounded-lg py-2 pl-3 pr-10 text-[10px] font-mono focus:outline-none"
                      />
                      <button 
                        onClick={handleCopyText}
                        className="absolute right-2 top-1.5 p-1 rounded hover:bg-gray-800 text-gray-500 hover:text-white transition-colors cursor-pointer"
                        title="Copy Invoice Address"
                      >
                        <Copy className="w-3.5 h-3.5" />
                      </button>
                      {copied && (
                        <span className="absolute -top-6 right-2 text-[9px] font-mono text-[#f2a900]">Copied!</span>
                      )}
                    </div>
                  </div>
                ) : (
                  <div className="space-y-4">
                    {/* Miles checkout smart contract detail */}
                    <div className="bg-blue-950/20 border border-blue-900/30 rounded-xl p-4 flex items-start space-x-3 text-left">
                      <Shield className="w-5 h-5 text-blue-400 mt-0.5 flex-shrink-0" />
                      <div>
                        <h4 className="text-xs font-mono font-bold text-white uppercase tracking-wider">ON-CHAIN AUTHORIZATION</h4>
                        <p className="text-[11px] font-mono text-blue-300 leading-relaxed mt-1">
                          You are authorizing the American Airlines AAdvantage smart contract registry to debit {milesAmount.toLocaleString()} AAM tokens from your connected Web3 address.
                        </p>
                      </div>
                    </div>
                    {/* Gas Estimate */}
                    <div className="flex justify-between items-center bg-black/20 px-4 py-2.5 rounded-lg border border-gray-850 text-[11px] font-mono text-gray-550">
                      <span>CONTRACT GAS COST:</span>
                      <span className="text-emerald-400 font-bold">FREE (AAdvantage Sponsored ID)</span>
                    </div>
                  </div>
                )}

                {/* Primary confirmation action */}
                <button
                  type="button"
                  onClick={handleConfirmMockPayment}
                  className={`w-full flex items-center justify-center space-x-2 py-3.5 rounded-lg text-xs font-mono font-black uppercase tracking-wider transition-all cursor-pointer ${
                    paymentMethod === 'BTC'
                      ? 'bg-[#f2a900] hover:bg-amber-500 text-slate-950 shadow-md shadow-[#f2a900]/10'
                      : 'bg-blue-600 hover:bg-blue-500 text-white'
                  }`}
                >
                  <span>{paymentMethod === 'BTC' ? 'Simulate Real Payment' : 'Sign & Submit Order'}</span>
                  <ArrowRight className="w-4 h-4" />
                </button>
              </div>
            )}
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  );
}
